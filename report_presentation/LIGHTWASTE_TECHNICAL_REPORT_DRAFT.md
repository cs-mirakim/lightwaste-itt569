# LightWaste — IoT Lighting Management System (ITT569)

**Kursus:** ITT569 — Internet of Things  
**Tema:** *Robotics and Automation*  
**Ahli Kumpulan:**
| Nama Penuh | No. Pelajar (UiTM) | Peranan |
| --- | --- | --- |
| Muhammad Amir Hakim bin Noorzah | 2025159215 | Ketua / DevOps & Pengurusan |
| Muhammad Daniel Farhan bin Ahmad Yunus | 2025119525 | Hardware Engineering |
| Muhammad Amir Azib bin Masri | 2025101653 | Dokumentasi & QA |
| Eqhlas Fiddeen bin Eddie Fuad | 2025137227 | Software Engineering |

---

## Chapter 1: Introduction

### 1.0 Project Background
Penggunaan tenaga elektrik di institusi pendidikan sering meningkat apabila lampu bilik kuliah dibiarkan menyala walaupun ruang tersebut kosong atau telah menerima pencahayaan semula jadi yang mencukupi. Selari dengan tema **Robotics and Automation**, pendekatan *Internet of Things* (IoT) membolehkan pemantauan persekitaran secara automatik melalui sensor cahaya (LDR), pengawalan berpusat melalui mikro-pengawal berbilang nod (*multi-node*), serta penyimpanan rekod operasi masa nyata di awan.

Projek **LightWaste** dibangunkan sebagai sistem pengurusan pencahayaan IoT berpusat yang mengintegrasikan **4 nod bilik (4× Maker UNO)**, **1 gateway Wi-Fi (NodeMCU V2 ESP8266)**, **Firebase Realtime Database**, dan **papan pemuka web tersuai Next.js 15** bagi menangani pembaziran elektrik bilik kuliah secara sistematik.

### 1.1 Problem Statement
1. Lampu bilik kuliah kerap dibiarkan menyala apabila tiada pengguna di dalam bilik atau ketika cahaya semula jadi sudah terang, menyebabkan pembaziran tenaga elektrik.
2. Pengguna (pensyarah dan pelajar) tidak mempunyai panduan penggunaan (*Rules of Usage*) atau maklum balas visual yang jelas ketika mengawal lampu mengikut zon.
3. Penyelia/pentadbir tidak mempunyai sistem berpusat untuk memantau status keseluruhan bilik, melihat log aktiviti masa nyata, dan mematikan lampu yang tertinggal (*Master Override*) tanpa berjalan dari bilik ke bilik.

### 1.2 Objective
1. Membangunkan prototaip IoT berpusat untuk memantau bacaan sensor LDR dan mengawal **16 zon pencahayaan merentasi 4 bilik** (`room-1` hingga `room-4`) secara masa nyata (*real-time*).
2. Menyediakan dua antaramuka web tersuai yang berasingan — **User Portal (`/user`)** lengkap dengan *Rules of Usage* dan **Admin Dashboard (`/admin`)** dengan analitik penggunaan kuasa serta *Master Override*.
3. Mengintegrasikan **automasi pengesanan cahaya (LDR)** dan **log aktiviti awan (`/logs`)** pada Firebase Realtime Database bagi memenuhi tema *Robotics and Automation* serta keperluan kebolehkesanan (*logging*).

### 1.3 Significant
- **Pensyarah & Pelajar:** Memudahkan kawalan lampu mengikut zon yang diperlukan sahaja serta meningkatkan kesedaran penjimatan tenaga melalui *Rules of Usage* dan amaran kecerahan LDR.
- **Penyelia / Pengurusan Kampus:** Membolehkan pemantauan berpusat, audit log aktiviti pengguna/admin secara masa nyata, anggaran beban kuasa (Watt), dan penutupan lampu secara pukal (*Master Override*).
- **Kelestarian Tenaga:** Menyokong pengurangan pembaziran elektrik kampus melalui automasi pengesanan pencahayaan semula jadi.

---

## Chapter 2: IoT System Justification

### 2.0 System Definition and Boundary
**Keupayaan Sistem:**
- Mengawal 4 buah bilik (`Bilik 1` hingga `Bilik 4`), setiap satunya mempunyai 4 zon LED berasingan (Zone A, Zone B, Zone C, Zone D — jumlah **16 zon**).
- Membaca tahap pencahayaan bilik menggunakan sensor **LDR** (`0–1023` ADC 10-bit) pada setiap Maker UNO dan menghantar telemetri ke Firebase RTDB setiap `1000 ms`.
- Mengaktifkan amaran automasi LDR (pada UI `/admin`, `/user`, serta log bersiri firmware) apabila bacaan melebihi ambang `LDR_BRIGHT_THRESHOLD = 500` ketika lampu masih bernyala, bersama bendera kod `ENABLE_LDR_AUTO_OFF` untuk penutupan automatik penuh.
- Merekod setiap arahan suis (`TOGGLE_ON/OFF`, `ROOM_ALL_ON/OFF`, `MASTER_ON/OFF`) ke dalam nod `/logs` Firebase RTDB secara masa nyata.

**Batasan Skop:**
- Menggunakan beban simulasi LED bervoltan rendah (5V DC) bagi menggantikan lampu kalimantang/LED AC sebenar (36W hanya digunakan sebagai anggaran simulasi perisian).
- Tidak menambah modul perkakasan luar selain senarai PRD (tiada relay AC, tiada sensor PIR fizikal).
- Bergantung kepada sambungan Wi-Fi stabil bagi gateway NodeMCU V2 (ESP8266) untuk menyegerakkan data dengan Firebase RTDB.

### 2.1 System Requirements and Specification

#### Jadual 2.1: Spesifikasi Perkakasan (Hardware)
| Komponen | Kuantiti | Peranan / Spesifikasi |
| --- | --- | --- |
| Maker UNO | 4 unit | End node bilik (`I2C Slave`: `0x01`, `0x02`, `0x03`, `0x04`); `D8–D11` mengawal 4 zon LED, `A0` membaca LDR |
| NodeMCU V2 (ESP8266) | 1 unit | Gateway Wi-Fi & `I2C Master` (`D2/GPIO4` = SDA, `D1/GPIO5` = SCL, `100kHz`) |
| Sensor LDR + Perintang 10kΩ | 4 set | Pembahagi voltan untuk bacaan pencahayaan sekitar (0–1023) |
| LED + Perintang had arus | 16 unit | Simulasi 4 zon pencahayaan bagi setiap bilik (4 × 4 = 16 zon) |
| Breadboard & Kabel Jumper | Secukupnya | Penyambungan litar selari I2C dan `GND` sepunya |

#### Jadual 2.2: Spesifikasi Perisian (Software)
| Lapisan | Teknologi / Versi |
| --- | --- |
| Frontend Web | Next.js `15.5.28` (App Router, Turbopack, *static export* `./out`), React `19.1.0`, TypeScript `^5` |
| Penggayaan UI | Tailwind CSS `^4`, `shadcn/ui`, `lucide-react`, `@base-ui/react` |
| Pangkalan Data Awan | Firebase Realtime Database (`firebase ^13.4.0`) + `database.rules.json` |
| Hosting / Deployment | Cloudflare Pages (`wrangler.jsonc`) |
| Pengurus Pakej | `pnpm` (`pnpm@12.26.0`) |
| Firmware | Arduino C++ (`Wire.h`, `ESP8266WiFi.h`, `ESP8266HTTPClient.h`, `ArduinoJson`) |

### 2.2 Similarities of the Current or Existing System

#### Jadual 2.3: Perbandingan LightWaste dengan Sistem Sedia Ada
| Ciri / Komponen | Suis Dinding Manual | Lampu Pintar Komersial (Wi-Fi Bulb) | LightWaste (Projek ITT569) |
| --- | --- | --- | --- |
| Kawalan berbilang zon | Terhad kepada pendawaian fizikal | Individu per mentol (kos tinggi) | 16 zon / 4 bilik melalui 1 gateway |
| Kawalan berpusat & *Master Override* | Tiada | Terhad dalam aplikasi vendor | Ada (`/admin` — padam bilik/semua serentak) |
| Panduan penggunaan (*Rules of Usage*) | Tiada | Tiada | Dipaparkan terus dalam `/user` |
| Pemantauan sensor LDR | Tiada | Tidak standard | Ada pada setiap bilik (`A0` + amaran ambang `500`) |
| Rekod log aktiviti (*Data Logging*) | Tiada | Terkunci dalam ekosistem vendor | Firebase RTDB `/logs` masa nyata (terbuka) |
| Kos prototaip / kustomisasi | Rendah (tetapi tiada automasi) | Tinggi untuk skala kampus | Kos rendah menggunakan Maker UNO + ESP8266 |

---

## Chapter 3: System Design

### 3.0 Introduction to the Detailed Design
Sistem LightWaste menggabungkan topologi **Master-Slave I2C** pada lapisan perkakasan dan seni bina **Cloud-Synced Static Web App** pada lapisan perisian. Semua 4 Maker UNO berkongsi bas I2C yang sama (`SDA`, `SCL`) dan **wajib berkongsi `GND` sepunya** bersama NodeMCU V2 bagi memastikan integriti isyarat.

### 3.1 Control System Process Diagram

```mermaid
flowchart TD
    A["Pengguna (/user) atau Penyelia (/admin)"] -->|"Tekan suis zon / Master Override"| B["Next.js 15 Web Dashboard (Cloudflare Pages)"]
    B -->|"update /rooms & push /logs"| C["Firebase Realtime Database"]
    C -->|"GET /rooms.json setiap 1000 ms"| D["NodeMCU V2 (ESP8266) — I2C Master"]
    D -->|"I2C Write 4 bait [ZoneA..D] @ 100kHz"| E["4x Maker UNO — I2C Slave (0x01–0x04)"]
    E -->|"Kawal digitalWrite D8–D11"| F["16x LED (4 Zon × 4 Bilik)"]
    G["4x Sensor LDR (Pin A0)"] -->|"analogRead() setiap 100 ms"| E
    E -->|"evaluateLdrAutomation() > 500?"| H["Amaran Bersiri / Auto-Off Flag"]
    E -->|"I2C Read 6 bait [ZoneA..D, LDR_H, LDR_L]"| D
    D -->|"PATCH /rooms/room-X.json {ldrValue}"| C
    C -->|"onValue real-time listener"| B
```

*Rajah 3.1: Carta alir kawalan sistem dan penyegerakan data dua hala LightWaste.*

### 3.2 Circuit Design Diagram
`[SISIP GAMBAR: Rajah litar skematik / Fritzing / foto breadboard berlabel lengkap]`

#### Jadual 3.1: Pemetaan Pin Sambungan Perkakasan
| NodeMCU V2 (ESP8266) | Bas / Fungsi | Maker UNO (`0x01`–`0x04`) | Nota |
| --- | --- | --- | --- |
| `D2` (`GPIO4`) | I2C `SDA` | `A4` (`SDA`) semua 4 unit | Sambungan selari |
| `D1` (`GPIO5`) | I2C `SCL` | `A5` (`SCL`) semua 4 unit | Sambungan selari, `100kHz` |
| `GND` | Rujukan voltan | `GND` semua 4 unit | **Wajib** kongsi `GND` sepunya |
| — | Output LED Zone A–D | `D8`, `D9`, `D10`, `D11` | Bersama perintang had arus |
| — | Input Sensor LDR | `A0` | Pembahagi voltan + perintang 10kΩ |

### 3.3 IoT Components Requirement for System

#### 3.3.1 Sensor
- **LDR (*Light Dependent Resistor*)** disambung sebagai pembahagi voltan dengan perintang 10kΩ ke pin analog `A0` pada setiap Maker UNO.
- Menghasilkan nilai `ldrValue` julat `0–1023`. Ambang **`LDR_BRIGHT_THRESHOLD = 500`** digunakan untuk membezakan keadaan **Redup/Gelap (`≤ 500`)** dan **Terang (`> 500`)**.

#### 3.3.2 Server (Cloud Database & Hosting)
- **Firebase Realtime Database** menyimpan dua nod utama (`firmware/firebase-seed.json`):
  - `/rooms/room-1` … `/rooms/room-4`: `id`, `name`, `makerUnoId`, `ldrValue`, `isOccupied`, `lastUpdated`, dan array `lights` (4 zon).
  - `/logs`: rekod masa nyata mengandungi `timestamp`, `timeLabel`, `actor` (`USER` / `ADMIN` / `SYSTEM`), `roomId`, `roomName`, `action`, dan `details`.
- **Peraturan Keselamatan (`database.rules.json`):** Menguatkuasakan `.validate` pada jenis data, julat `makerUnoId` (1–4), `ldrValue` (0–1023), nilai `status` hanya `'ON'` atau `'OFF'`, had panjang rentetan, dan indeks `timestamp` pada `/logs`.
- **Cloudflare Pages:** Mengehos binaan statik Next.js 15 dari direktori `./out` melalui `wrangler.jsonc`.

#### 3.3.3 Application
- **`/user` (User Portal):** Paparan 2×2 pemilihan bilik → kad **Peraturan Penggunaan (*Rules of Usage*)** + bacaan LDR langsung + amaran kecerahan → butang togol 4 zon lampu.
- **`/admin` (Admin Dashboard):** Susun atur *Bento Grid* untuk 4 bilik, jalur analitik (jumlah bilik, lampu aktif, anggaran kuasa `activeLights × 36 W`, status sambungan Firebase), **Amaran Automasi LDR**, butang *Master Override* (bilik & semua bilik), dan **Log Aktiviti Masa Nyata** dari Firebase `/logs`.

### 3.4 Programming or Coding & Development Process

#### Ringkasan Logik Kod Penting
1. **Maker UNO (`firmware/bilik1/bilik1.ino` – `bilik4.ino`):**
   - Menggunakan **Interrupt Service Routine (ISR)** `receiveEvent()` (menerima 4 bait status zon) dan `requestEvent()` (menghantar 6 bait termasuk `ldrValue` 16-bit yang dipecah kepada *high/low byte*).
   - Pembacaan sensor LDR menggunakan `millis()` (*non-blocking* setiap `100 ms`) supaya tindak balas I2C tidak tersekat.
   - Fungsi `evaluateLdrAutomation()` menyemak ambang `LDR_BRIGHT_THRESHOLD = 500` apabila lampu aktif, menyokong mod amaran dan bendera `ENABLE_LDR_AUTO_OFF`.
2. **Gateway ESP8266 (`firmware/esp8266_gateway/esp8266_gateway.ino`):**
   - Mengawal bas I2C pada `100kHz` (`Wire.setClock(100000)`) untuk kestabilan kabel *jumper*.
   - Setiap `1000 ms`, melakukan HTTP `GET /rooms.json` (parsing dengan `ArduinoJson`), menghantar arahan zon ke 4 alamat I2C, membaca semula nilai LDR, dan menjalankan `PATCH /rooms/room-X.json`.
3. **Aplikasi Web (`src/lib/use-rooms.ts`):**
   - Menggunakan `onValue()` untuk `/rooms` dan `query(ref(db, "logs"), limitToLast(25))` untuk `/logs`.
   - Mengesahkan status (`"ON" | "OFF"`) dan merekod setiap perubahan pengguna/admin menggunakan `push(ref(db, "logs"), entry)`.

#### Langkah Demi Langkah Pembangunan (*Development Process*)
1. **Inisialisasi Projek:** Sediakan Next.js 15 + Tailwind CSS 4 + TypeScript menggunakan `pnpm` dan bina laluan `/user` & `/admin`.
2. **Konfigurasi Firebase RTDB:** Cipta projek Firebase, import `firmware/firebase-seed.json`, dan terapkan peraturan keselamatan `database.rules.json`. Tetapkan pemboleh ubah persekitaran dalam `.env.local` (mengikut `.env.example`).
3. **Pemasangan Perkakasan:** Pasang NodeMCU V2 dan 4× Maker UNO di breadboard, sambung bas I2C selari (`D2→A4`, `D1→A5`), pastikan `GND` sepunya, serta pasang 4 LED (`D8–D11`) dan LDR + perintang 10kΩ (`A0`) bagi setiap bilik.
4. **Muat Naik Firmware:** Salin `secrets.example.h` kepada `secrets.h` dengan maklumat Wi-Fi & URL Firebase; muat naik `bilik1.ino`–`bilik4.ino` ke Maker UNO masing-masing dan `esp8266_gateway.ino` ke NodeMCU V2.
5. **Ujian & Pengesahan:** Jalankan `pnpm run lint` dan `pnpm run build`, kemudian uji penyegerakan dua hala UI ↔ Firebase ↔ LED serta bacaan LDR.
6. **Deployment Cloudflare Pages:** Sambungkan repositori GitHub ke Cloudflare Pages dengan konfigurasi `wrangler.jsonc` (`assets.directory = "./out"`) dan pemboleh ubah persekitaran Firebase.

---

## Chapter 4: Testing and Finding

### 4.0 Test Execution
Ujian dijalankan secara berperingkat melibatkan dua kategori utama: **Ujian Perisian** (antaramuka web, Firebase RTDB, log aktiviti, dan keselamatan) serta **Ujian Perkakasan** (litar breadboard, komunikasi I2C, bacaan LDR, dan tindak balas 16 zon LED).

### 4.1 Software Testing
| ID Ujian | Kes Ujian | Jangkaan Output | Status Sebenar |
| --- | --- | --- | --- |
| SW-01 | Akses `/user`, pilih `Bilik 1` | Papar *Rules of Usage*, bacaan LDR & 4 suis zon | `[LULUS / CATAT]` |
| SW-02 | Togol suis zon di `/user` | Status bertukar di Firebase `/rooms` & log baharu (`USER`) muncul di `/admin` | `[LULUS / CATAT]` |
| SW-03 | Tekan *Master Override* (`Padam Semua`) di `/admin` | Semua 16 zon menjadi `OFF`, anggaran kuasa `0 W`, log `MASTER_OFF` direkod | `[LULUS / CATAT]` |
| SW-04 | Simulasi `ldrValue > 500` semasa lampu `ON` | Amaran automasi LDR dipaparkan pada `/user` dan `/admin` | `[LULUS / CATAT]` |
| SW-05 | Binaan produksi (`pnpm run build`) | Eksport statik `./out` berjaya tanpa ralat TypeScript/ESLint | `[LULUS / CATAT]` |

### 4.2 Hardware Testing
| ID Ujian | Kes Ujian | Jangkaan Output | Status Sebenar |
| --- | --- | --- | --- |
| HW-01 | Uji semua 16 LED (`D8–D11` × 4 Maker UNO) | Setiap zon LED menyala/padam tepat mengikut alamat `0x01`–`0x04` | `[LULUS / CATAT]` |
| HW-02 | Tutup & suluh sensor LDR (`A0`) | Nilai `ldrValue` berubah (gelap ≤ 500, terang > 500) & dikemas kini di Firebase | `[LULUS / CATAT]` |
| HW-03 | Ujian kestabilan I2C 5 minit berterusan | Tiada ralat `Wire.endTransmission()` berulang atau *crash* | `[LULUS / CATAT]` |
| HW-04 | Ukur latensi tekan suis UI → LED fizikal | Masa tindak balas ~1–2 saat selari dengan `SYNC_INTERVAL_MS = 1000` | `[REKOD: ___ ms]` |

### 4.3 Result Analysis
- `[SISIP GAMBAR 4.1: Foto prototaip fizikal 4× Maker UNO, NodeMCU V2 & 16 LED menyala di breadboard]`
- `[SISIP GAMBAR 4.2: Screenshot halaman /user memaparkan Rules of Usage & kawalan bilik]`
- `[SISIP GAMBAR 4.3: Screenshot halaman /admin memaparkan Bento Grid, amaran LDR & /logs masa nyata]`
- `[SISIP GAMBAR 4.4: Screenshot konsol Firebase RTDB memaparkan nod /rooms dan /logs]`
- **Justifikasi Output:** `[Isi analisis berdasarkan bacaan sebenar LDR, latensi yang diukur, dan perbandingan anggaran kuasa Watt apabila 16 zon aktif (576 W) berbanding selepas Master Override (0 W).]`

---

## Chapter 5: Discussion and Conclusion

### 5.1 Issues Encountered & Solutions
1. **Kestabilan komunikasi I2C pelbagai nod di breadboard:** Wayar *jumper* panjang mudah terdedah kepada gangguan isyarat. Diselesaikan dengan menetapkan kelajuan bas kepada `100kHz` (`Wire.setClock(100000)`) dan memastikan semua papan berkongsi `GND` sepunya.
2. **Ketidakselarasan fungsi serial antara ESP8266 dan AVR Maker UNO:** Maker UNO (ATmega328P) tidak menyokong `Serial.printf()`, maka semua log amaran pada `bilik1.ino`–`bilik4.ino` menggunakan `Serial.print()` / `Serial.println()` standard.
3. **Keseimbangan antara automasi LDR dan kawalan demo:** Jika penutupan automatik diaktifkan secara paksa ketika lampu bilik terang, demonstrasi suis manual boleh terganggu. Diselesaikan dengan menyediakan amaran visual masa nyata serta bendera `ENABLE_LDR_AUTO_OFF` yang boleh diaktifkan untuk mod produksi.

### 5.2 Limitations
- LED bervoltan rendah digunakan sebagai simulasi beban lampu AC bilik kuliah sebenar.
- Gateway ESP8266 menggunakan `client->setInsecure()` bagi memudahkan prototaip; persekitaran produksi perlu menggunakan `setTrustAnchors()` dan token pengesahan Firebase Auth.
- Sistem bergantung kepada ketersediaan Wi-Fi untuk penyegerakan awan masa nyata.

### 5.3 Future Recommendations
1. Menggantikan LED simulasi dengan modul *relay* berasingan (dan perlindungan elektrik bertauliah) bagi mengawal beban lampu AC sebenar.
2. Menambah pengesanan kehadiran fizikal (sensor PIR) supaya `isOccupied` dikemas kini secara automatik bersama bacaan LDR.
3. Mengaktifkan pengesahan pengguna (Firebase Authentication) dengan akses berasaskan peranan (RBAC) antara `USER` dan `ADMIN`, serta mengaktifkan TLS penuh (`setTrustAnchors()`) pada ESP8266.

### 5.4 Conclusion
Projek **LightWaste** berjaya membuktikan seni bina IoT *multi-node* yang mengintegrasikan 4× Maker UNO, 1× NodeMCU V2 (ESP8266), Firebase Realtime Database, dan papan pemuka web Next.js 15 yang dihoskan di Cloudflare Pages. Dengan adanya kawalan 16 zon lampu, *Rules of Usage*, amaran automasi LDR, *Master Override*, dan log aktiviti masa nyata (`/logs`), sistem ini menyediakan penyelesaian praktikal terhadap pembaziran elektrik bilik kuliah selari dengan tema *Robotics and Automation*.

---

## Lean Canvas (9 Blok) — LightWaste

| Blok | Butiran Spesifik LightWaste (Kampus UiTM / Bilik Kuliah) |
| --- | --- |
| **1. Problem** | 1. Lampu bilik kuliah dibiarkan menyala walaupun kelas tamat atau cahaya semula jadi terang.<br>2. Pensyarah/pelajar tiada panduan penggunaan mengikut zon.<br>3. Penyelia bangunan tiada sistem berpusat untuk memantau dan mematikan lampu merentasi banyak bilik. |
| **2. Customer Segments** | **Pengguna Utama:** Pelajar dan pensyarah bilik kuliah/makmal kampus.<br>**Pembeli / Penyelia:** Pengurusan fasiliti & pentadbir bangunan universiti (cth. UiTM). |
| **3. Unique Value Proposition** | Sistem IoT kos rendah yang mengawal **16 zon lampu (4 bilik) melalui 1 gateway**, dilengkapi **amaran kecerahan LDR**, **Rules of Usage**, **Master Override**, dan **log audit masa nyata** di awan tanpa aplikasi vendor berbayar. |
| **4. Solution** | 1. Papan pemuka web tersuai (`/user` & `/admin`) menggunakan Next.js 15 + Cloudflare Pages.<br>2. Pemantauan sensor LDR (`A0`) dan kawalan 4 zon LED setiap bilik melalui 4× Maker UNO & 1× ESP8266.<br>3. Penyegerakan dan perekodan aktiviti masa nyata melalui Firebase RTDB (`/rooms` & `/logs`). |
| **5. Channels** | Pembentangan & demo video YouTube (ITT569), pautan web Cloudflare Pages (tanpa perlu pasang aplikasi), dan cadangan projek rintis kepada pengurusan fasiliti kampus. |
| **6. Revenue Streams** | Model penjimatan kos operasi (pengurangan bil elektrik kampus) serta potensi langganan penyelenggaraan tahunan / pakej pemasangan berskala makmal. |
| **7. Cost Structure** | Kos perkakasan asas (4× Maker UNO, 1× NodeMCU V2, sensor LDR, perintang, LED, breadboard) dan kos operasi awan hampir sifar (pelan percuma Firebase RTDB & Cloudflare Pages untuk prototaip). |
| **8. Key Metrics** | Peratus pengurangan masa lampu dibiarkan menyala ketika bilik terang (`ldrValue > 500`), anggaran penjimatan tenaga (Watt/kWh), latensi penyegerakan UI→LED (~1–2s), dan kestabilan operasi nod I2C. |
| **9. Unfair Advantage** | Gabungan antaramuka dwi-peranan (`/user` + `/admin`), log masa nyata terbuka, dan seni bina *Master-Slave I2C* yang membolehkan penambahan bilik baharu hanya dengan menambah nod Maker UNO tanpa menambah modul Wi-Fi baharu. |

---

## References
1. Next.js Documentation — App Router & Static Exports: https://nextjs.org/docs
2. Firebase Realtime Database Documentation & Security Rules: https://firebase.google.com/docs/database
3. Espressif / ESP8266 Arduino Core & HTTPClient Documentation: https://arduino-esp8266.readthedocs.io
4. Arduino Wire (I2C) Library Reference: https://www.arduino.cc/reference/en/language/functions/communication/wire/
5. Cloudflare Pages & Wrangler Documentation: https://developers.cloudflare.com/pages/

---

## Appendix
- **Appendix A — Peraturan Penggunaan (*Rules of Usage*)**:
  1. Hidupkan hanya zon lampu yang benar-benar diperlukan.
  2. Manfaatkan cahaya semula jadi jika sensor LDR menunjukkan bilik terang (`> 500`).
  3. Padamkan semua zon lampu sebelum meninggalkan bilik kuliah.
- **Appendix B — Skema JSON Firebase RTDB:** Rujuk [firebase-seed.json](../firmware/firebase-seed.json)
- **Appendix C — Peraturan Keselamatan Firebase RTDB:** Rujuk [database.rules.json](../database.rules.json)
- **Appendix D — Kod Sumber Firmware & Web:** Rujuk [bilik1.ino](../firmware/bilik1/bilik1.ino)–`bilik4.ino`, [esp8266_gateway.ino](../firmware/esp8266_gateway/esp8266_gateway.ino), dan [use-rooms.ts](../src/lib/use-rooms.ts).
- **Appendix E — Data Ujian Mentah & Rekod YouTube:** `[Sisip tangkapan skrin views, likes & komen YouTube serta rekod ujian mentah]`
