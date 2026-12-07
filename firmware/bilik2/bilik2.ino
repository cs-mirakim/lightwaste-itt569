/*
 * LightWaste IoT (ITT569) - Maker UNO End Node: Bilik 2 (Bilik Kuliah 2)
 * I2C Slave Address: 0x02
 *
 * Sambungan:
 * - A4 (SDA) -> NodeMCU D2 (GPIO4)
 * - A5 (SCL) -> NodeMCU D1 (GPIO5)
 * - GND      -> NodeMCU GND (WAJIB kongsi ground!)
 * - D8       -> LED Zone A (Barisan Hadapan Kiri)
 * - D9       -> LED Zone B (Barisan Hadapan Kanan)
 * - D10      -> LED Zone C (Barisan Tengah)
 * - D11      -> LED Zone D (Barisan Belakang)
 * - A0       -> Sensor LDR (Pembahagi voltan dengan perintang 10k ohm)
 */

#include <Wire.h>

const uint8_t I2C_ADDR = 0x02;
const uint8_t PIN_LED_ZONE_A = 8;
const uint8_t PIN_LED_ZONE_B = 9;
const uint8_t PIN_LED_ZONE_C = 10;
const uint8_t PIN_LED_ZONE_D = 11;
const uint8_t PIN_LDR = A0;

volatile uint8_t zoneStates[4] = { 0, 0, 0, 0 }; // 0 = OFF, 1 = ON
volatile uint16_t ldrValue = 0;

void receiveEvent(int numBytes) {
  if (numBytes >= 4) {
    for (uint8_t i = 0; i < 4; i++) {
      zoneStates[i] = Wire.read() ? 1 : 0;
    }
  }
  while (Wire.available()) {
    Wire.read();
  }
}

void requestEvent() {
  uint8_t payload[6] = {
    zoneStates[0],
    zoneStates[1],
    zoneStates[2],
    zoneStates[3],
    (uint8_t)(ldrValue >> 8),
    (uint8_t)(ldrValue & 0xFF)
  };
  Wire.write(payload, 6);
}

void setup() {
  const uint8_t pins[4] = { PIN_LED_ZONE_A, PIN_LED_ZONE_B, PIN_LED_ZONE_C, PIN_LED_ZONE_D };
  for (uint8_t i = 0; i < 4; i++) {
    pinMode(pins[i], OUTPUT);
    digitalWrite(pins[i], LOW);
  }

  Serial.begin(9600);
  Wire.begin(I2C_ADDR);
  Wire.onReceive(receiveEvent);
  Wire.onRequest(requestEvent);

  Serial.println(F("[Bilik 2] Maker UNO (4 lampu) sedia di I2C 0x02"));
}

void loop() {
  digitalWrite(PIN_LED_ZONE_A, zoneStates[0] ? HIGH : LOW);
  digitalWrite(PIN_LED_ZONE_B, zoneStates[1] ? HIGH : LOW);
  digitalWrite(PIN_LED_ZONE_C, zoneStates[2] ? HIGH : LOW);
  digitalWrite(PIN_LED_ZONE_D, zoneStates[3] ? HIGH : LOW);
  ldrValue = analogRead(PIN_LDR);
  delay(100);
}
