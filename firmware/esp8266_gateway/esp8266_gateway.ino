/*
 * LightWaste IoT (ITT569) - NodeMCU V2 (ESP8266) Gateway
 * Peranan: I2C Master + Wi-Fi + Firebase Realtime Database Sync
 *
 * Pustaka Diperlukan (Library Manager Arduino IDE):
 * - ArduinoJson (oleh Benoit Blanchon, v6 atau v7)
 * - ESP8266WiFi & ESP8266HTTPClient (termasuk dalam pakej board ESP8266)
 *
 * Sambungan Breadboard Sebenar (NodeMCU di B9-B23 & I9-I23, USB di kiri/baris 9):
 * - Lubang luar sebelah B ialah lajur A (A9-A23), sebelah I ialah lajur J (J9-J23).
 * - A21 (D2 / SDA) -> sambung ke A2, kemudian B2..E2 ke A4 setiap Maker UNO
 * - A22 (D1 / SCL) -> sambung ke A4, kemudian B4..E4 ke A5 setiap Maker UNO
 * - A10 / A17 (GND) -> sambung ke rail '-' biru bawah, kemudian GND semua Maker UNO ke rail '-' yang sama
 */

#include <Wire.h>
#include <ESP8266WiFi.h>
#include <ESP8266HTTPClient.h>
#include <WiFiClientSecureBearSSL.h>
#include <ArduinoJson.h>
#include "secrets.h" // Salin secrets.example.h kepada secrets.h jika belum ada

const uint8_t ROOM_COUNT = 4;
const uint8_t ROOM_I2C_ADDRS[ROOM_COUNT] = { 0x01, 0x02, 0x03, 0x04 };
const char* ROOM_KEYS[ROOM_COUNT] = { "room-1", "room-2", "room-3", "room-4" };
const uint16_t LDR_BRIGHT_THRESHOLD = 500; // Selari dengan tetapan papan pemuka web

unsigned long lastSyncMs = 0;
const unsigned long SYNC_INTERVAL_MS = 1000;

// Bina URL REST API Firebase RTDB bersama token auth (jika dikonfigurasi dalam secrets.h)
String buildFirebaseUrl(const char* path) {
  String url = String(FIREBASE_DATABASE_URL) + String(path);
  if (strlen(FIREBASE_AUTH_TOKEN) > 0) {
    url += "?auth=" + String(FIREBASE_AUTH_TOKEN);
  }
  return url;
}

// Hantar 4 bait arahan zon [ZoneA, ZoneB, ZoneC, ZoneD] melalui bas I2C ke Maker UNO
void sendRoomCommandI2C(uint8_t addr, const uint8_t zones[4]) {
  Wire.beginTransmission(addr);
  for (uint8_t z = 0; z < 4; z++) {
    Wire.write(zones[z] ? 1 : 0);
  }
  uint8_t err = Wire.endTransmission();
  if (err != 0) {
    Serial.printf("[I2C] Ralat hantar ke 0x%02X (kod %d)\n", addr, err);
  }
}

// Minta 6 bait telemetri [ZoneA..D, LDR_H, LDR_L] daripada Maker UNO melalui bas I2C
bool readRoomTelemetryI2C(uint8_t addr, uint16_t& ldrOut) {
  uint8_t received = Wire.requestFrom(addr, (uint8_t)6);
  if (received < 6) {
    return false;
  }
  for (uint8_t z = 0; z < 4; z++) {
    Wire.read(); // zoneStates[0..3]
  }
  uint8_t highByte = Wire.read();
  uint8_t lowByte = Wire.read();
  ldrOut = ((uint16_t)highByte << 8) | lowByte;
  return true;
}

void syncWithFirebase() {
  if (WiFi.status() != WL_CONNECTED) return;

  std::unique_ptr<BearSSL::WiFiClientSecure> client(new BearSSL::WiFiClientSecure);
  client->setInsecure(); // Untuk prototaip demo; guna setTrustAnchors() untuk produksi

  HTTPClient http;
  if (!http.begin(*client, buildFirebaseUrl("/rooms.json"))) {
    return;
  }

  int httpCode = http.GET();
  if (httpCode == HTTP_CODE_OK) {
    String payload = http.getString();
    JsonDocument doc;
    DeserializationError error = deserializeJson(doc, payload);

    if (!error) {
      for (uint8_t i = 0; i < ROOM_COUNT; i++) {
        JsonObject room = doc[ROOM_KEYS[i]];
        if (room.isNull()) continue;

        uint8_t zones[4] = { 0, 0, 0, 0 };
        for (uint8_t z = 0; z < 4; z++) {
          const char* status = room["lights"][z]["status"] | "OFF";
          zones[z] = (strcmp(status, "ON") == 0) ? 1 : 0;
        }

        sendRoomCommandI2C(ROOM_I2C_ADDRS[i], zones);
      }
    } else {
      Serial.print(F("[JSON] Ralat parse: "));
      Serial.println(error.c_str());
    }
  } else {
    Serial.printf("[HTTP] GET /rooms.json gagal: %d\n", httpCode);
  }
  http.end();

  // Baca nilai LDR dari setiap Maker UNO dan kemaskini ke Firebase
  for (uint8_t i = 0; i < ROOM_COUNT; i++) {
    uint16_t ldrVal = 0;
    if (readRoomTelemetryI2C(ROOM_I2C_ADDRS[i], ldrVal)) {
      if (ldrVal > LDR_BRIGHT_THRESHOLD) {
        Serial.printf("[LDR] %s dalam keadaan terang (ADC=%u)\n", ROOM_KEYS[i], ldrVal);
      }
      HTTPClient patchHttp;
      String roomPath = String("/rooms/") + ROOM_KEYS[i] + ".json";
      if (patchHttp.begin(*client, buildFirebaseUrl(roomPath.c_str()))) {
        patchHttp.addHeader("Content-Type", "application/json");
        String body = String("{\"ldrValue\":") + String(ldrVal) + "}";
        patchHttp.PATCH(body);
        patchHttp.end();
      }
    }
  }
}

void setup() {
  Serial.begin(115200);
  Wire.begin(D2, D1); // SDA = D2 (GPIO4 / J11), SCL = D1 (GPIO5 / J10)
  Wire.setClock(100000); // 100kHz untuk kestabilan kabel jumper di breadboard

  WiFi.mode(WIFI_STA);
  WiFi.begin(WIFI_SSID, WIFI_PASSWORD);
  Serial.print(F("[Wi-Fi] Menyambung"));
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print('.');
  }
  Serial.printf("\n[Wi-Fi] Bersambung! IP: %s\n", WiFi.localIP().toString().c_str());
}

void loop() {
  unsigned long now = millis();
  if (now - lastSyncMs >= SYNC_INTERVAL_MS) {
    lastSyncMs = now;
    syncWithFirebase();
  }
}
