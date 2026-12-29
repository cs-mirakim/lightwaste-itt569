# Skrip Video Demo YouTube — LightWaste (ITT569)

**Sasaran Durasi:** **2:40 – 2:55 minit** (WAJIB < 3:00 minit untuk skor 4/4)  
**Tema:** *Robotics and Automation*  
**Format Visual:** Resolusi 1080p, audio jelas, guna *split-screen* antara UI web dengan litar breadboard fizikal dan Firebase RTDB.

---

## Papan Cerita & Skrip Mengikut Masa

### `[0:00 – 0:25]` Segmen 1: Intro & Pernyataan Masalah
- **Visual:** Logo/tajuk *LightWaste — IoT Lighting Management System (ITT569)* + nama & ID 4 ahli kumpulan. Paparkan klip ringkas/ilustrasi lampu bilik kuliah dibiarkan menyala walaupun kosong.
- **Voiceover (VO):**
  > "Assalamualaikum dan salam sejahtera. Kami dari kumpulan projek **LightWaste** untuk kursus ITT569 bertemakan *Robotics and Automation*. Pernah tak anda perasan lampu bilik kuliah masih menyala walaupun tiada pelajar di dalam, atau ketika cahaya matahari sudah cukup terang? Ini menyebabkan pembaziran elektrik kerana tiada panduan zon lampu dan tiada kawalan berpusat untuk penyelia."

### `[0:25 – 0:45]` Segmen 2: Objektif & Arkitektur Sistem
- **Visual:** Animasi ringkas aliran data di skrin:  
  `Next.js Web UI (/user & /admin) ↔ Firebase RTDB ↔ NodeMCU V2 (ESP8266) ↔ I2C 100kHz ↔ 4× Maker UNO (16 LED + 4 LDR)`.
- **VO:**
  > "Objektif kami ialah membina sistem IoT berpusat untuk memantau dan mengawal **4 bilik kuliah dengan 16 zon lampu secara masa nyata**. Seni bina sistem menghubungkan papan pemuka web tersuai Next.js 15 ke Firebase Realtime Database. Satu gateway NodeMCU V2 menyegerakkan arahan dan bacaan sensor LDR melalui bas I2C ke empat Maker UNO — alamat `0x01` hingga `0x04`."

### `[0:45 – 1:40]` Segmen 3: Demo POV User (`/user`) — *Split-Screen*
- **Visual:** Kiri: rakaman skrin `/user` (telefon/desktop). Kanan: kamera fokus pada breadboard Maker UNO #1–#4 dengan label **Zone A–D**.
- **Tindakan semasa rakaman:**
  1. Buka halaman `/user`, pilih **Bilik 1**.
  2. Tunjuk kad **Peraturan Penggunaan (*Rules of Usage*)** & lencana **bacaan LDR**.
  3. Tekan suis **Zone A** & **Zone B** ke `ON`, kemudian `OFF` — pastikan LED fizikal menyala/padam tanpa *lag* atau *crash*.
- **VO:**
  > "Ini paparan **User Portal** untuk pensyarah dan pelajar. Apabila memilih Bilik 1, pengguna terus melihat **Rules of Usage** serta bacaan sensor LDR bilik tersebut. Lihat apabila saya tekan suis Zone A dan Zone B pada skrin — isyarat dihantar ke Firebase, dibaca oleh ESP8266, dan LED fizikal di breadboard terus menyala serta padam secara masa nyata dengan stabil."

### `[1:40 – 2:25]` Segmen 4: Demo POV Admin (`/admin`), Automasi LDR & Data Logging
- **Visual:** *Split-screen* antara `/admin`, breadboard, dan tab Firebase RTDB (`/rooms` & `/logs`).
- **Tindakan semasa rakaman:**
  1. Tunjuk jalur analitik: **4 Bilik**, **Lampu Aktif**, **Anggaran Kuasa (Watt)**, dan status **Firebase RTDB: Bersambung**.
  2. Suluh lampu telefon pada **sensor LDR** sehingga nilai melebihi `500` semasa LED masih menyala → tunjuk **Amaran Automasi LDR** muncul di UI.
  3. Tekan butang **Padam Semua (*Master Override*)** → tunjuk semua LED fizikal padam serentak & kuasa turun ke `0 W`.
  4. Tunjuk panel **Log Aktiviti Masa Nyata** (`/logs`) yang merekod tindakan `USER` dan `ADMIN`.
- **VO:**
  > "Bagi penyelia, **Admin Dashboard** memaparkan keseluruhan 4 bilik dalam susun atur Bento Grid, termasuk anggaran penggunaan kuasa dalam Watt. Apabila cahaya bilik menjadi terang melebihi ambang LDR 500 ketika lampu masih aktif, sistem memaparkan **amaran automasi pembaziran**. Penyelia boleh menekan **Master Override — Padam Semua** untuk mematikan semua 16 zon serentak. Setiap arahan pengguna dan admin turut direkod secara masa nyata dalam **Firebase `/logs`** sebagai bukti *data logging*."

### `[2:25 – 2:50]` Segmen 5: Kesimpulan & Penutup
- **Visual:** Klip penuh prototaip berjalan stabil + pautan laman web LightWaste (Cloudflare Pages) & teks ajakan komen/like.
- **VO:**
  > "Dengan gabungan kawalan pelbagai zon, pengesanan cahaya LDR, *Master Override*, dan log awan masa nyata, LightWaste menawarkan penyelesaian praktikal untuk mengurangkan pembaziran elektrik kampus. Terima kasih kerana menonton — jangan lupa *like* dan tinggalkan soalan atau maklum balas di ruangan komen!"

---

## Senarai Semak YouTube & Metrik Rubrik (Peer Evaluation)
- [ ] Durasi akhir antara **2:40 – 2:55** (elakkan >3:00 atau <2:00).
- [ ] Audio jelas, suara yakin, tidak kedengaran membaca skrip kaku.
- [ ] Guna *split-screen* UI + perkakasan fizikal + label zon LED + Firebase live.
- [ ] Muat naik **awal** supaya sempat mengumpul *engagement*:
  - **Views:** Sasaran **> 1,000 views** (10/10 *Score Board*; >800 = Excellent 4/4).
  - **Likes:** Sasaran **> 500 likes** (10/10 *Score Board*; ≥400 = Excellent 4/4).
  - **Comments:** Sasaran **≥ 10 komen bermakna** (soalan teknikal / maklum balas membina).
