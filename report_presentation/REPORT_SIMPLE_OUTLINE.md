# Rangka Ringkas Laporan ITT569 — LightWaste (~10 Muka Surat)

> **Cara guna (supaya Turnitin SI & AI kekal rendah):**  
> Isi setiap tempat `[Tulis ...]` dengan **2–3 ayat pendek gaya bahasa sendiri** berdasarkan kerja sebenar kumpulan. Jangan salin perenggan panjang. Banyakkan **gambar, rajah, dan jadual**.

---

## Muka Surat 1 — Muka Depan
- Logo UiTM & Kod Kursus: **ITT569**
- Tajuk: **LightWaste — IoT Lighting Management System**
- Tema: *Robotics and Automation*
- Ahli Kumpulan:
  - Muhammad Amir Hakim bin Noorzah (`2025159215`)
  - Muhammad Daniel Farhan bin Ahmad Yunus (`2025119525`)
  - Muhammad Amir Azib bin Masri (`2025101653`)
  - Eqhlas Fiddeen bin Eddie Fuad (`2025137227`)

---

## Muka Surat 2 — Chapter 1: Introduction *(± setengah hingga 1 muka surat)*
- **1.0 Project Background:** `[Tulis 3 ayat: kenapa lampu bilik kuliah dibiarkan menyala, dan bagaimana IoT/automasi (LightWaste) selesaikannya]`
- **1.1 Problem Statement:** *(3 bullet pendek)*
  1. Lampu dibiarkan menyala bila bilik kosong / cahaya terang.
  2. Pengguna tiada panduan (*Rules of Usage*).
  3. Penyelia tiada kawalan berpusat untuk banyak bilik.
- **1.2 Objective:** *(3 bullet pendek)*
  1. Pantau & kawal 4 bilik (16 zon lampu) secara *real-time*.
  2. Bina web `/user` (*Rules of Usage*) & `/admin` (*Master Override* + log `/logs`).
  3. Integrasi sensor LDR untuk pengesanan cahaya & amaran pembaziran.
- **1.3 Significant:** *(3 bullet: manfaat kepada pelajar/pensyarah, penyelia, penjimatan tenaga kampus)*

---

## Muka Surat 3 — Chapter 2: IoT System Justification
- **2.0 System Definition and Boundary:** `[Tulis 2–3 ayat: apa yang sistem kawal (room-1..4, 16 zon LED, LDR, /logs, Master Override) & had skop (simulasi LED 5V, tiada relay AC, perlukan Wi-Fi)]`
- **2.1 System Requirements and Specification:**

| Jenis | Komponen / Perisian |
| --- | --- |
| Hardware | 4× Maker UNO (`0x01`–`0x04`), 1× NodeMCU V2 (ESP8266), 4× LDR + 10kΩ, 16× LED, breadboard |
| Frontend | Next.js 15, React 19, TypeScript, Tailwind CSS 4, `shadcn/ui` |
| Backend / Host | Firebase RTDB (`database.rules.json`), Cloudflare Pages (`wrangler.jsonc`), `pnpm` |
| Firmware | Arduino C++ (`Wire.h`, `ESP8266WiFi`, `ESP8266HTTPClient`, `ArduinoJson`) |

- **2.2 Similarities of the Current / Existing System:**

| Ciri | Suis Manual | Mentol Wi-Fi Komersial | LightWaste |
| --- | --- | --- | --- |
| Kawalan 16 zon / 4 bilik | Terhad | Mahal (per mentol) | 1 gateway sahaja |
| *Master Override* & Log | Tiada | Terhad (vendor) | Ada (`/admin` & `/logs`) |
| *Rules of Usage* & LDR | Tiada | Tiada | Ada dalam sistem |

---

## Muka Surat 4–5 — Chapter 3: System Design
- **3.0 Introduction:** `[Tulis 2 ayat: NodeMCU V2 sebagai I2C Master, 4× Maker UNO sebagai Slave dengan GND sepunya]`
- **3.1 Control System Process Diagram:** `[Lukis / tampal carta alir: UI → Firebase → ESP8266 → Maker UNO (LED/LDR) → Firebase]`
- **3.2 Circuit Design Diagram:** `[Tampal gambar litar Fritzing / foto breadboard berlabel]`

| NodeMCU V2 | Maker UNO (`0x01`–`0x04`) | Fungsi |
| --- | --- | --- |
| `D2` (`GPIO4`) | `A4` | I2C `SDA` |
| `D1` (`GPIO5`) | `A5` | I2C `SCL` (`100kHz`) |
| `GND` | `GND` | Rujukan sepunya (wajib) |
| — | `D8–D11` | 4× LED (Zone A–D) |
| — | `A0` | LDR + perintang 10kΩ |

- **3.3 IoT Components Requirement:**
  - **3.3.1 Sensor:** `[1–2 ayat pasal LDR A0, julat 0–1023, ambang 500]`
  - **3.3.2 Server:** `[1–2 ayat pasal Firebase RTDB /rooms & /logs, database.rules.json, Cloudflare Pages]`
  - **3.3.3 Application:** `[1–2 ayat pasal /user (Rules of Usage + togol) & /admin (Bento Grid, Watt, amaran LDR, Master Override)]`
- **3.4 Programming & Development Steps:**
  - *(6 langkah 1 baris)*: Setup Next.js (`pnpm`) → Setup Firebase & rules → Pasang breadboard → Flash `.ino` → Uji → Deploy Cloudflare.
  - `[Tampal 1 screenshot pendek kod bilik1.ino (evaluateLdrAutomation) & 1 screenshot esp8266_gateway.ino / use-rooms.ts]`

---

## Muka Surat 6–7 — Chapter 4: Testing and Finding
- **4.0 Test Execution:** `[Tulis 2 ayat: ujian perisian (UI/Firebase/log) & ujian perkakasan (16 LED/LDR/I2C)]`
- **4.1 Software Testing:**

| Ujian | Hasil Sebenar (`Lulus/Gagal`) |
| --- | --- |
| `/user`: pilih bilik & nampak *Rules of Usage* | `[Isi]` |
| Togol lampu `/user` → log `USER` masuk `/admin` | `[Isi]` |
| *Master Override* → semua `OFF`, `0 W`, log `ADMIN` | `[Isi]` |
| `ldrValue > 500` + lampu `ON` → amaran muncul | `[Isi]` |

- **4.2 Hardware Testing:**

| Ujian | Hasil Sebenar (`Lulus/Gagal` + nilai) |
| --- | --- |
| 16 LED (`D8–D11` × 4 bilik) | `[Isi]` |
| Suluh / tutup LDR (`A0`) → nilai berubah | `[Gelap: ___ / Terang: ___]` |
| Ujian I2C 5 minit tanpa *crash* | `[Isi]` |
| Masa tindak balas UI → LED | `[___ saat]` |

- **4.3 Result Analysis:**
  - `[Tampal 4 gambar: (1) Breadboard fizikal, (2) /user, (3) /admin + /logs, (4) Konsol Firebase]`
  - `[Tulis 2–3 ayat ulasan output sebenar & perbandingan 576 W vs 0 W]`

---

## Muka Surat 8 — Chapter 5: Discussion and Conclusion
- **Issues & Solutions:** *(2–3 bullet: cth. kestabilan I2C → `100kHz` & `GND` sepunya; `Serial.printf` → `Serial.print()` untuk Maker UNO; flag `ENABLE_LDR_AUTO_OFF` untuk demo)*
- **Limitations:** *(2 bullet: guna LED bukan beban AC, perlu Wi-Fi stabil, `setInsecure()` untuk prototaip)*
- **Recommendations:** *(2 bullet: tambah relay AC, sensor PIR untuk `isOccupied`, Firebase Auth)*
- **Conclusion:** `[Tulis 2–3 ayat rumusan projek berjaya capai objektif]`

---

## Muka Surat 9 — Lean Canvas (9 Blok) *(1 halaman)*
| **1. Problem** | **4. Solution** | **3. UVP** | **9. Unfair Advantage** | **2. Customer Segments** |
| --- | --- | --- | --- | --- |
| Lampu dibiarkan menyala, tiada panduan, tiada kawalan berpusat | Web `/user` & `/admin`, 4× Maker UNO + ESP8266 + LDR, Firebase `/logs` | 16 zon/4 bilik dengan 1 gateway, amaran LDR & log terbuka | Dwi-portal + I2C mudah tambah bilik baharu | Pelajar/pensyarah & pengurusan fasiliti kampus |
| **8. Key Metrics** | | **5. Channels** | | |
| Anggaran Watt jimat, bilik terang berlampu, latensi (~1–2s) | | Video YouTube, Cloudflare Pages, cadangan ke fasiliti kampus | | |
| **7. Cost Structure** | | | **6. Revenue Streams** | |
| 4× Maker UNO, NodeMCU V2, LDR, LED (Firebase & Cloudflare percuma) | | | Penjimatan bil elektrik kampus & pakej selenggara | |

---

## Muka Surat 10 — References & Appendix
- **References:** Senarai 5 pautan rasmi (Next.js, Firebase, ESP8266, Arduino Wire, Cloudflare Pages).
- **Appendix:**
  - *Rules of Usage* (3 baris yang sama seperti `/user`).
  - Pautan GitHub repo (`https://github.com/cs-mirakim/lightwaste-itt569`).
  - `[Tampal screenshot YouTube Views / Likes / Comments]`
