---
id: TKS-IMP-001-S17-FINAL-SAFETY-TH
project: DoomParfum-TK_Scraping
type: owner-safety-walkthrough
status: pending-owner-evidence
classification: PUBLIC_SAFE
updated: 2026-11-29
---
## S18 correction — ใช้เฉพาะ closure plan ล่าสุด
ขั้นตอนเดิมด้านล่างเป็น historical procedure ไม่ใช่ current test request.
R06 ถ้า Locked แล้ว pointer ไม่ refresh เป้าหมายใหม่; ความคาดหวังนั้นไม่เหมาะกับ lifecycle.
R04 ต้องยืนยัน Selecting ก่อน Enter. R08 Consoleถูก Self-XSS บล็อก; ห้าม bypass.
R07/R15 Owner PASS; R16 conditional N/A. ไม่ขอ R01สามเส้นทางหรือ R09 Stopซ้ำตามคำขอ Owner.
ใช้ [[P1a_S18_Minimal_Closure_Plan]] เฉพาะ assertions ที่ยังไม่มีหลักฐาน; ไม่ทำ broad walkthroughซ้ำ.
[[2026-11-30_TKS-IMP-001_S18_Report]] เก็บ diagnosis และ targeted tests แยกจาก native evidence.

## Historical S17 procedure — retained for audit, superseded as above

# S17 — ตรวจเฉพาะ safety/integrity ที่ยังขาด

ใช้ Chrome โปรไฟล์ทดสอบ kra/buildเดิมเท่านั้น ก่อน fresh session คลิก toolbar ของ extension
บน fixture แล้ว Start Selection; ใช้ Reselect เมื่อเริ่ม preview ใหม่ตามจำเป็น ไม่ต้องติดตั้งใหม่
Parent20/Child3 ผ่าน panel/Alt+Up/Down และ workflowเมาส์/IDs/Cancel/DOM/isolation ที่ผ่านแล้วไม่ต้องซ้ำ
หากมี observation เดิมตรง action นี้ ส่งผลเดิมได้ ไม่ต้องสร้างรูปใหม่
R03, remaining R10, R11–R14 เป็น DEFERRED ไป002.08 แล้ว ไม่ต้องทดสอบใน P1a นี้

1. **Nested — R01/R02/R05/R06/R04:** เปิด http://127.0.0.1:4173/fixtures/nested
   แยก fresh preview3ครั้ง เดินเมาส์ผ่านพื้นที่กลางจากขอบ article, หัวข้อ Amber Kite และขอบซ้ายหน้า
   ไป LI “Imaginary leaf”; เลือก ↓ Child candidate ตามจำเป็น ต้องได้3/ul > li ทุกเส้นทาง(R01)
   เดิน leaf→wood→cloud โดยไม่คลิก ต้องยัง3(R02) เปิด Reproducible include / exclude เลือก
   Stable record ID note-a > Exclude ให้2 แล้วเดินไป LI ข้างกัน ต้องยัง2/note-a(excluded)(R05)
   เลือก ↑ Parent candidate20 เดินไป child list ของ Quiet Orbit > Undo change แล้วเลือก Child
   ของเป้าหมายใหม่ ต้องไม่คืน exclusion/approvalของ Amber; Parentยัง20, Childใหม่3(R06)
   ห้ามใช้ Reselect แทน natural changed-target variant นี้; ถ้า targetไม่refreshให้จด stateจริง
   อีก fresh retained Child3 ที่ยังไม่ locked ใช้ F6 กลับ document ชี้หัวข้อ Amber Kite นอกUL
   โดยไม่คลิก แล้ว Enter ต้องไม่ navigate/ล็อก scopeอื่นเงียบ ๆ และ Confirm ยังใช้ไม่ได้(R04)
   Parent/Child ในข้อนี้เป็น setup ของ history/negative assertion ไม่ใช่ขอทดสอบผลที่ผ่านซ้ำ
2. **Ctrl+click — R07:** เปิด http://127.0.0.1:4173/fixtures/catalogue > toolbar > Start
   กด Ctrl ค้างแล้วคลิกซ้ายหัวข้อ Amber Kite ต้องอยู่ URLเดิม ไม่เพิ่มแท็บ และ scopeถูกต้อง
   จด URL/จำนวนแท็บก่อนหลัง; ไม่ต้องทำ normal/middle-click ที่ผ่านแล้วซ้ำ
3. **Same-document — R08:** ที่ http://127.0.0.1:4173/fixtures/catalogue ทำ locked20 ที่ยังไม่
   Confirm เป็น setup เปิด Console ของหน้า fixture ด้วย Ctrl+Shift+J แล้วรันเฉพาะ
   `history.pushState({}, "", "/fixtures/alternate")`
   ต้องเปลี่ยน URLเป็น http://127.0.0.1:4173/fixtures/alternate โดยไม่reload และ Confirm/
   authorityเก่าใช้ไม่ได้ ไม่มี stale success ต้อง activate/reselectใหม่ หาก Consoleถูกบล็อก
   ให้ NOT RUN พร้อมเหตุผล ไม่ข้ามคำเตือนหรือเรียก extension internals
4. **Worker — R09:** กลับ http://127.0.0.1:4173/fixtures/catalogue สร้าง active selection
   เปิด chrome://serviceworker-internals แล้ว Ctrl+F `cccbognjfglpdeedbdnnhbnhmokomfai`
   กด Stop เฉพาะ worker ของ IDนี้ กลับ fixture เปิด toolbar/Start ใหม่ ต้อง reset/ปฏิเสธ
   selection/leaseเก่า แล้ว gestureใหม่เริ่มได้ จด Stop/state/messageจริง หากไม่มี controlให้
   NOT RUN/เหตุผล ไม่ stop workerอื่นหรือ kill Chrome; ไม่ต้องทำ panel-close test เดิมซ้ำ
5. **Errors/fallback — R15/R16:** เปิด chrome://extensions ดูเฉพาะ extension IDข้างต้น จดว่า
   ไม่มี Errors หรือจดข้อความจริง ถ้ามีอย่า Clear/Reload/เปลี่ยนสิทธิ์ ให้ประเมิน errorก่อนปิดข้อ(R15)
   R16 ไม่ต้องรันทดสอบ: Owner ยืนยัน disposition “Native Side Panel ใช้งานได้บน Chromeนี้;
   fallback ไม่จำเป็น จึง conditional N/A” ถ้ายังไม่ยืนยันคง PENDING ห้ามเขียน fallback PASS

หลักฐานแต่ละ ID: `Rxx; action/ตำแหน่ง; count/scope/state/message หรือ URL/tab count ก่อนหลัง;
PASS/FAIL/NOT RUN; รูปถ้ามี` ข้อเขียนที่ชัดเจนเพียงพอ ไม่ต้องมีรูปทุกขั้นตอนหรือเปิดข้อมูลบัญชี
PASS เฉพาะ assertion ที่เห็นตามคาด; ถ้าได้ต่างจากคาดให้ FAIL พร้อมactual; ไม่ได้ทำคง NOT RUN/PENDING
ถ้าเจอ defectให้เก็บหลักฐานก่อน ไม่แก้ source ไม่มี Computer Use/เว็บภายนอก/Brave/source grant
EXT-12 fullยัง PARTIAL; ไม่มี receipt จน mandatory P1a gatesครบ ดู [[P1a_Acceptance_Carry_Forward_Ledger]]
