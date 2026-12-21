# Development Plan & Delegation

## Amir Hakim (Ketua / DevOps & Pengurusan)
- [x] TASK-1: Initialize Next.js 15 project with `pnpm` and setup `/user` and `/admin` folder structures.
- [ ] TASK-2: Setup Cloudflare Pages auto-deployment (`wrangler.jsonc` ready for `./out`) and document deployment steps for Chapter 3.4.
- [x] TASK-3: Configure Firebase RTDB security rules (`database.rules.json`) and establish the multi-light + `/logs` JSON schema (`firmware/firebase-seed.json`).

## Eqhlas (Software Engineering)
- [x] TASK-4: Build `/user` UI (Room selection, Rules of Usage + LDR notice, and individual light switches) using shadcn/ui.
- [x] TASK-5: Build `/admin` UI (Analytics dashboard, LDR waste alerts, real-time `/logs` activity log, and master override switches).
- [x] TASK-6: Integrate Firebase SDK (`/rooms` & `/logs`) to both UIs and apply `hamizi-sec` security audit.
- [ ] TASK-6B: Collect software testing evidence & screenshots (`/user`, `/admin`, Firebase `/rooms` & `/logs`) for Chapter 4.1 & 4.3.

## Paan (Hardware Engineering)
- [ ] TASK-7: Assemble breadboard circuits connecting 4 Maker UNOs (`0x01`–`0x04`) to NodeMCU V2 (`D2/D1`), ensuring each Maker UNO has 4 zone LEDs (`D8`–`D11`) and 1 LDR (`A0` + 10kΩ divider).
- [x] TASK-8: Write commented Arduino C++ firmware (`firmware/bilik1..4`) to receive multi-zone commands via I2C ISR, read LDR non-blocking (`millis()`), evaluate bright-light alert (`ENABLE_LDR_AUTO_OFF` flag), and control LEDs.
- [x] TASK-9: Write commented ESP8266 gateway firmware (`firmware/esp8266_gateway`) to sync 4-room multi-zone commands and LDR telemetry with Firebase RTDB every `1000 ms`.
- [ ] TASK-9B: Upload firmware to physical boards, capture neat wiring photos, and record Chapter 4.2 hardware/LDR/I2C test results.

## Amir Azib (Dokumentasi & QA)
- [x] TASK-10: Draft complete Technical Report structure (Chapter 1–5, Lean Canvas 9 blocks, References, and Appendix) in `report_presentation/LIGHTWASTE_TECHNICAL_REPORT_DRAFT.md`.
- [x] TASK-11: Prepare the 9-block Lean Canvas and document the "Rules of Usage" (displayed in `/user` UI and Appendix).
- [x] TASK-11B: Draft YouTube video presentation & demo script (<3 min, target 2:45) in `report_presentation/VIDEO_SCRIPT_YOUTUBE.md`.
- [ ] TASK-12: Compile real photos/screenshots/test tables from Paan, Eqhlas & Amir Hakim into the final PDF report, run hardware stability QA, record/edit & upload YouTube video early to achieve >800/1,000 views, ≥400/500 likes, and ≥10 meaningful comments.
