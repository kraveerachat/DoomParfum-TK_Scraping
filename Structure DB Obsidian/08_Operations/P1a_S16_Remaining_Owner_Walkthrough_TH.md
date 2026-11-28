---
id: TKS-IMP-001-S16-REMAINING-TH
project: DoomParfum-TK_Scraping
type: native-owner-walkthrough
status: pending-owner-evidence
classification: PUBLIC_SAFE
updated: 2026-11-28
---
# S16 — คู่มือ Owner เฉพาะข้อที่ยังขาด
Chrome Windows โปรไฟล์ทดสอบ kra ที่ Owner ยืนยันแล้วเท่านั้น ไม่ต้องติดตั้งใหม่หรือทดสอบ
Catalogue20/Table4/Manual1/Child3 แบบเมาส์, exact IDs, Cancel/Esc, mutation, tab/window isolation,
reload, denial หรือ panel close/reopen ซ้ำ ผลเหล่านั้นเก็บไว้แล้ว
Computer Use สิ้นสุดตามนโยบายตรวจ URL ไม่ชัดเจนและจะไม่ลองซ้ำ

ด้านล่างมี16รายการค้าง:14 assertions การทำงาน/การเข้าถึง และ2ข้อมูล/คำตัดสิน (R15/R16)
ทุกข้อยัง NOT RUN หรือ PENDING ไม่ใช่ PASS; ทำเฉพาะที่ยังไม่มีผลเดิมที่ระบุ action ชัดเจน
ใช้ build เดิม apps/extension/dist และ server เดิม127.0.0.1:4173 ไม่เปิดเว็บภายนอก
ก่อนแต่ละ fresh preview ใช้ toolbar > Start Selection หรือ Reselect ตามสถานะจริง
ถ้าข้อหนึ่งต่างจากคาดให้บันทึก FAIL พร้อมข้อความจริง หยุดเฉพาะข้อนั้น ไม่แก้ source/settings

## 1. Nested: เดินเมาส์จริง, Enter, scope และประวัติ (R01–R06/R10)
URL ทุกข้อในกลุ่มนี้: http://127.0.0.1:4173/fixtures/nested
ใช้การ์ด Amber Kite และ LI “Imaginary leaf” ไม่คลิก LI ระหว่างเดินเพื่อเลี่ยงการ lock ก่อนทดสอบ

| ID / ledger | การกระทำและตำแหน่งจริง | PASS ที่ต้องเห็น / FAIL | หลักฐานที่ส่ง |
|---|---|---|---|
| R01 / N08,C06 | แยก fresh preview3รอบ เดินช้า ๆ ผ่านพื้นที่กลางจากขอบ article, หัวข้อ Amber Kite และขอบซ้ายหน้า ไป Imaginary leaf; ใช้ ↓ Child candidate เมื่อจำเป็น | ทั้ง3เส้นทางยังเลือก Child3/ul > li ได้; FAIL ถ้า Child หายหรือเปลี่ยนกลุ่มเงียบ ๆ | จดต้นทางทั้ง3และลำดับ count/scope; รูปปลายทางใช้ประกอบได้แต่ไม่แทนคำยืนยันการเดินจริง |
| R02 / N07/N08,C06 | หลังเลือก Child3 แล้วย้ายจาก leaf ไป wood และ cloud โดยไม่คลิก | ยัง3/ul > li ไม่สลับไป Parent หรือ sidebar; ต่างจากนี้ FAIL | จด count/scope ก่อนและหลังแต่ละตำแหน่ง |
| R03 / N09,C07 | fresh preview ที่ยังไม่ locked เลือก Child3; ใช้ F6 จน focus กลับ document แล้วชี้ใน Imaginary leaf โดยไม่คลิก; กด Enter แล้ว Confirm Selection | locked/confirmed3/ul > li จาก Enter; FAIL ถ้าได้20หรือจำเป็นต้องคลิก LI ก่อน | จดตำแหน่งเมาส์/focus/keys/count/scope/message และรูปหลัง Confirm |
| R04 / N09,C07 | อีก fresh retained Child3 ที่ยังไม่ locked ย้ายเมาส์ไปหัวข้อ Amber Kite ซึ่งอยู่นอก UL โดยไม่คลิก แล้ว Enter | ไม่ navigate/ไม่ล็อกอีก scope เงียบ ๆ; Confirm ใช้ไม่ได้จน lock เป้าหมายถูกต้อง; stale success หรือเปลี่ยน20เงียบ ๆ คือ FAIL | จดก่อน/หลังและรูป state/Confirm ขณะอยู่นอก UL |
| R05 / N11,C09 | Child3 > Reproducible include / exclude > Stable record ID note-a > Exclude ให้เหลือ2; เดินไป LI ข้างกันโดยไม่คลิก | ยัง2/ul > li และ note-a(excluded); FAIL ถ้า exclusion หายหรือ scope เปลี่ยน | จดตำแหน่ง/count/ID ก่อนหลัง; ไม่ต้องทำ Include/Undo2รอบเดิมซ้ำ |
| R06 / N11,C09 | หลัง R05 เลือก ↑ Parent candidate ให้20 แล้วเดินไป child list ของ Quiet Orbit; Undo change; เลือก Child ของเป้าหมายใหม่ | Parent ยัง20 ไม่มี exclusion Amber คืนผิดกลุ่ม; Child ของการ์ดใหม่3 ไม่สืบทอด2; FAIL ถ้าประวัติผิดกลุ่ม/approvalเก่ากลับมา | จดชื่อการ์ด/count/scope/ID/state ทุกปุ่ม หาก locked จนไม่มี refresh ให้จดจริง ไม่ใช้ Reselect แทนแล้วอ้างผ่าน เพราะ variant Reselect ผ่านแล้ว |
| R10 / N20,C16 | preview จาก LI ใช้ F6 กลับ document ขณะเมาส์ใน leaf; Alt+Up แล้ว Alt+Down; ใช้ Tab/Shift+Tab ผ่าน scope, ID list, Confirm ตามสถานะที่ enabled | explicit Parent20/Child3 จาก keys, focus มองเห็นและ controls ใช้ได้ ไม่มี trap; FAIL ถ้า keys ทำงานผิด/ควบคุมไม่ได้ | จด focus target/keys/count/scope; Enter ตาราง/Manual และ Cancel-focus ผ่านแล้วไม่ต้องซ้ำ |

## 2. Ctrl+click ที่ยังไม่ทำ (R07)
URL: http://127.0.0.1:4173/fixtures/catalogue
toolbar > Start Selection; จด URL/จำนวนแท็บ กด Ctrl ค้างแล้วคลิกซ้ายหัวข้อ Amber Kite หนึ่งครั้ง
PASS: ยัง catalogue ไม่เปิดแท็บใหม่ และ selection scope ถูกต้อง; FAIL: navigate/มีแท็บเพิ่ม
ส่ง URL/จำนวนแท็บก่อนหลัง/count/state และระบุว่าเป็น Ctrl+click จริง ไม่ใช่ Ctrl+Enter
Normal click และ middle-click suppression ผ่านแล้ว ไม่ต้องทำซ้ำ (N12/C10)

## 3. Same-document และ worker recovery (R08/R09)
| ID / ledger | URL และ action ที่จำเป็นเท่านั้น | PASS / FAIL และหลักฐาน |
|---|---|---|
| R08 / N16,C13 | http://127.0.0.1:4173/fixtures/catalogue ใช้ locked20 ที่ยังไม่ Confirm เป็น setup เพื่อให้มี Confirm เก่าจริง; เปิด Console Ctrl+Shift+J ของหน้า fixture แล้วพิมพ์เฉพาะ `history.pushState({}, "", "/fixtures/alternate")`; กลับ panel ลอง Confirm เก่าเฉพาะถ้ายัง enabled | URL เปลี่ยนเป็น http://127.0.0.1:4173/fixtures/alternate โดยไม่ reload; selection/authorityเก่าถูก invalidate/reset หรือปฏิเสธ ไม่มี stale success ต้อง activate/reselect ใหม่; FAIL ถ้า Confirmเก่าสำเร็จ ส่ง URL/state/count/message ก่อนหลังและรูป ไม่เรียก extension internals และไม่ปิดคำเตือนความปลอดภัย Console หากถูกบล็อกให้ NOT RUN พร้อมเหตุผล |
| R09 / N17,C14 | ที่ http://127.0.0.1:4173/fixtures/catalogue สร้าง active selection เป็น setup; เปิดแท็บ chrome://serviceworker-internals แล้ว Find `cccbognjfglpdeedbdnnhbnhmokomfai`; กด Stop เฉพาะ worker ที่มี scope/script ID นี้ ถ้ามี control; กลับ fixture เปิด toolbar/Start ใหม่ | safe reset/recovery ไม่มี lease/selection/confirmationเก่า และ gesture ใหม่เริ่มได้; FAIL ถ้าใช้ approvalเก่าข้าม restart หรือกู้ไม่ได้ ส่ง targetID/action/state/message และรูป reset ถ้าไม่มี Stop ให้ NOT RUN/เหตุผล ไม่ kill process, ไม่ stop workerอื่น, ไม่ Inspectเพื่อแทนหลักฐาน restart |

R08 ใช้ catalogue แทน navigation fixture เพื่อมี locked20/Confirm เก่าที่ตรวจได้จริง; ทั้งต้นทางและ
ปลายทางเป็น named approved fixtures ไม่มี source-policy expansion การ reload/full navigation ผ่านแล้ว

## 4. Accessibility/zoom/width/contrast (R11–R14)
URL ทุกข้อ: http://127.0.0.1:4173/fixtures/catalogue

| ID / ledger | Action | PASS / FAIL และหลักฐาน |
|---|---|---|
| R11 / N20,C17 | Owner เปิด screen reader ที่มีอยู่แล้วเอง (Narrator ใช้ Ctrl+Win+Enter); จดชื่อ/รุ่น ใช้ Tab ผ่าน Start, scope, ID list, Confirm; ทำ selection/cancel เท่าที่จำเป็นเพื่อฟัง status/count | ได้ยินชื่อ/บทบาท controls และการเปลี่ยน status/count ที่มีความหมาย; FAIL ถ้าใช้งาน/รับรู้สถานะไม่ได้ ส่งคำที่ได้ยินจริง reader/version/focus ไม่ใช้ screenshot หรือ accessibility tree แทนเสียง; ไม่มี readerให้ NOT RUN ไม่ต้องติดตั้ง |
| R12 / N20,C17 | Ctrl+0; Ctrl+-2ครั้ง; กลับ Ctrl+0 แล้ว Ctrl++2ครั้ง; อ่าน zoom readout จาก Chrome แต่ละครั้ง และทดสอบ controls/overlay; จบกลับ100% | จดค่าจริง100/80/125% controlsเข้าถึงได้ ไม่มี clipping/lostfocus/outlineผิดตำแหน่ง; FAIL เมื่อพบปัญหา ส่ง readoutและรูปแต่ละค่าหรือ observation ชัดเจน ไม่เดาจากจำนวนครั้งที่กด |
| R13 / N20,C17 | ลากเส้นแบ่ง Side Panel แคบ/กว้าง ตรวจช่วง280–480 CSS px ที่วัดได้; วิธีอ่านค่าที่ไม่แก้ source: คลิกขวาพื้นที่ว่างใน panel > Inspect > Console ของ sidepanel.html แล้วอ่าน `window.innerWidth` หลังแต่ละการลาก (ไม่ใช่ Console ของหน้า fixture) | controls/labels/Confirmเข้าถึงได้พร้อม scroll ถ้าจำเป็น ไม่ถูกตัดจนใช้ไม่ได้; จด CSS px และวิธีอ่านค่า; screenshot pixels อย่างเดียวไม่เท่ากับ CSS px; หากไม่มี Inspect/Console ถูกบล็อกหรือ Chrome จำกัดขนาด ให้ NOT RUN ในช่วงที่ยังไม่พิสูจน์พร้อมค่าต่ำสุดจริง ไม่ข้ามคำเตือนหรืออ้าง PASSทั้งช่วง |
| R14 / N20,C17 | ใน light/dark ที่ Owner เตรียมไว้ ตรวจ text/background, control/status และ focus; ใช้เครื่องมือวัดที่มีอยู่ หรือ Chrome DevTools: Inspect เฉพาะข้อความ > Styles > คลิกช่องสีข้อความ แล้วอ่าน Contrast ratio ถ้ามี; สำหรับคู่สีที่เครื่องมือไม่แสดงให้จดว่าไม่วัด | จด theme,คู่สี,ratio,วิธีวัดและเกณฑ์ที่ใช้; PASS เฉพาะคู่ที่ผ่านเกณฑ์ accessibility ที่ประเมินจริง FAIL เมื่อไม่ผ่าน; “อ่านได้” ไม่แทน numerical contrast ไม่มีเครื่องมือ/ยังไม่มี darkให้คง PENDING/NOT RUN ไม่ติดตั้งหรือส่งภาพขึ้นเว็บภายนอก |

## 5. ข้อมูล/คำตัดสินเพิ่มเติมที่ ledger ยังต้องการ (R15/R16)
- R15 (N01/C01): เปิด chrome://extensions ของโปรไฟล์ kra ดูเฉพาะ Tk-Web-Scraper ID
  cccbognjfglpdeedbdnnhbnhmokomfai แล้วจดว่ามี Errors badge/รายการข้อผิดพลาดหรือไม่
  ไม่กด Clear, Reload, toggle หรือเปลี่ยน permission/security settings ถ้ามี errorจดข้อความสาธารณะ
  PASS เฉพาะบันทึกไม่มี error หรือมี disposition ที่เหมาะสม; errorจริงให้รายงาน FAIL/ประเมินต่อ
  ไม่ต้องตรวจ version/ID/folder/manifest/profileซ้ำ ทั้งหมดมี attestation แล้ว
- R16 (N03/C02): ไม่ต้องรันทดสอบ ให้ Owner ตัดสินและบันทึกว่า “Native Side Panel ทำงานบน
  Chrome158.0.8127.89; fallback ไม่ถูกเรียกใช้และไม่จำเป็นสำหรับ target นี้ จึง conditional N/A”
  หากยังตัดสินไม่ได้คง PENDING; ห้ามเปลี่ยนเป็น fallback PASS หรือบังคับให้ fallbackเกิด

รูปแบบส่งผล: `Rxx; kra/Chrome; เวลา UTC+07; action/ตำแหน่ง/focus; actual count/scope/IDs/message;
PASS/FAIL/NOT RUN; รูปที่มีจริงหรือ observation` ข้อเขียนที่ชัดเจนใช้ได้ ไม่บังคับมีรูปทุกขั้นตอน
ปิด profile popup/email/ข้อมูลส่วนตัวก่อนจับภาพ เก็บผลเดิมที่ชัดเจนได้ ไม่ต้องทำซ้ำ
แยกแต่ละRแม้ทำใน sessionเดียว ไม่มีผลให้คง NOT RUN ไม่อ้างผ่านทั้งกลุ่ม

Optional cleanup หลัง tool stop: หาก bookmark bar ถูกซ่อนไว้จะคืนด้วย Ctrl+Shift+B ได้ และปิดเฉพาะ
หน้าต่าง fixture ที่สร้างเพิ่มเมื่อไม่ใช้แล้ว ข้อนี้ไม่ใช่ acceptance test และ agent ไม่ได้กลับไปแตะ browser
D02/D03 ยังเป็น accepted LOW deferrals; ไม่มี waiver ใหม่ ไม่มี receipt จน mandatory gatesครบ
ดู [S16_r2 evidence register](Evidence/TKS-IMP-001/S16_r2/Evidence_Register.md) และ [[P1a_S7_Owner_Native_Verification]]
