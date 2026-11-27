---
id: TKS-IMP-001-S15-CHROME-WALKTHROUGH-TH
project: DoomParfum-TK_Scraping
type: native-owner-walkthrough
status: pending-owner-evidence
classification: PUBLIC_SAFE
updated: 2026-11-28
---
# S15 — ตรวจ native Chrome เฉพาะหลักฐานที่ยังขาด

PR #3 merge แล้วที่ cde0623efd2288d768bd3c2c68841b22a8303705: ทดสอบบังคับเฉพาะ Google Chrome บน Windows
Brave/EXT-02 เป็น OUT OF SCOPE ไม่ใช่ PASS ห้ามใช้เว็บภายนอกหรือโปรไฟล์ส่วนตัว
คู่มือนี้เป็นวิธีทดสอบ ไม่ใช่ผลทดสอบ ข้อที่ยังไม่ได้ทำให้บันทึก NOT RUN; ผลเดิมที่ยังไม่ชัดให้คง PENDING
ใช้ผลที่ทำไว้แล้วได้ ไม่ต้องทำซ้ำเพื่อสร้างหลักฐานใหม่

ผลเดิมที่ยืนยันเฉพาะขั้นตอนเมาส์แล้ว: Catalogue20, Table4, singleton หัวข้อ Manual1 และ Amber Kite Child3
ทั้งหมด Lock/Confirm สำเร็จ เป็น Owner-relayed screenshot observations; ไฟล์รูปต้นฉบับยังไม่มีใน repository
อย่าตีความว่า exact IDs, keyboard, Parent/Child transition หรือการรักษาความปลอดภัยผ่านแล้ว
หากต้องสร้าง selection ใหม่เพื่อทดสอบส่วนที่ขาด ให้ถือเป็น setup ไม่ใช่ทดสอบ workflow เดิมใหม่ทั้งหมด
D02 และ D03 เป็น LOW/nonblocking deferrals ที่ Owner ยอมรับแล้ว ไม่ยกเว้นข้ออื่น

## ชุด A — เตรียมโปรไฟล์และผูกหลักฐาน build ครั้งเดียว (C01–02 / N01–03)

Owner ทำ setup นี้เอง: สร้างโปรไฟล์ Chrome ชั่วคราวชื่อ TKS-S15-Test โดยไม่ลงชื่อเข้าใช้
อย่าเปลี่ยน/ปิดโปรไฟล์ส่วนตัว เปิด chrome://extensions เปิด Developer mode เอง แล้ว Load unpacked
จาก `<repository-root>\apps\extension\dist` เฉพาะ build เดิม ไม่ต้อง npm ci หรือ build ใหม่
หาก build ถูกโหลดในโปรไฟล์ทดสอบที่ยืนยันแล้ว ไม่ต้องติดตั้งซ้ำ
Computer Use ไม่สามารถเปลี่ยน browser security settings และ launch API ไม่มีช่องส่ง isolated-profile arguments
จึงต้องให้ Owner ทำ bootstrap นี้ ไม่ใช้ command-line extension loading หรือข้าม security barrier

1. เปิด chrome://settings/help จด About version/64-bit และชื่อโปรไฟล์ทดสอบแบบไม่เปิดเผย account/path ส่วนตัว
   รุ่น 158.0.8127.89 เป็นผลเดิม อย่าสมมติว่าเป็นรุ่นปัจจุบัน หากเปลี่ยนให้จดทั้งสองรุ่น
2. เปิด chrome://extensions > Tk-Web-Scraper Fixture Workbench > Details จด ID, version0.1.0,
   enabled/Errors, loaded folder จากข้อมูลติดตั้งจริง และ permissions/site access
   คาดหวัง activeTab, scripting, sidePanel, storage โดยไม่มี host_permissions หรือสิทธิ์ที่เพิ่มเอง
   ID และ dist hash บนดิสก์อย่างเดียวไม่ยืนยันว่า Chrome โหลดโฟลเดอร์ถูก ต้องมี installation attestation ด้วย
3. เปิด http://127.0.0.1:4173/fixtures/catalogue คลิกไอคอน Tk-Web-Scraper บน toolbar โดยตรง
   คาดหวัง native Side Panel ในแท็บ fixture นี้ ไม่ต้องเริ่ม workflow เมาส์ทั้งสี่ซ้ำ
   ถ้ามี popup/fallback ให้จดจริงและรอ applicability decision อย่าฝืนให้เกิด fallback หรือเปลี่ยน security settings

หลักฐาน: ข้อความยืนยันโปรไฟล์/loaded folder/ID/permissions และรูป fixture/extension ที่ไม่มีข้อมูลส่วนตัว
ผลเดิม native panel เปิดได้ยังคงใช้ได้; การผูก profile/build และ fallback applicability ที่ไม่ชัดยัง PENDING
Server ควรเปิดที่ http://127.0.0.1:4173/fixtures/catalogue ถ้าเข้าไม่ได้แจ้งข้อความจริง ไม่เปิดเว็บอื่นแทน

## ชุด B — exact IDs, scope และตัวกรอง (C04–09 / N05–11)

### B1 IDs ที่ยังไม่ยืนยัน

- Catalogue: http://127.0.0.1:4173/fixtures/catalogue ใช้ selection20 ที่มีอยู่
  เปิด Reproducible include / exclude และ Stable record ID; อย่ากด Exclude
  คาดหวัง p01 ถึง p20 เท่านั้น ไม่มี aside-a/b/c จดรายการจริง ไม่ใช้ Count20 แทนหลักฐาน IDs
  ขณะ locked ย้ายเมาส์ไปพื้นที่ว่างนอกการ์ดโดยไม่คลิก คาดหวัง20 และ section > article คงเดิม
- Table: http://127.0.0.1:4173/fixtures/table ตรวจ dropdown ของ selection4 เดิม
  คาดหวัง row-a,row-b,row-c,row-d ไม่มีหัว/ท้ายตาราง
  สำหรับ keyboard ที่ยังไม่ทำ ให้ toolbar > Start Selection แล้ว F6 กลับหน้า fixture
  หรือคลิกเฉพาะพื้นที่ว่าง จากนั้น Tab จน body row มี focus กด Enter แล้ว Confirm Selection ใน panel
  คาดหวัง4, tbody > tr, exact IDs และ locked/confirmed จดว่าล็อกด้วย Enter ไม่ใช่คลิก row
- Singleton: http://127.0.0.1:4173/fixtures/single ใช้ Start Selection, Tab ไป outer article
  ที่ครอบหัวข้อ “One fictional record” แล้ว Enter > Manual singleton > Confirm Selection
  คาดหวัง1/Manual, section > article และ only-record ถ้าเลือกหัวข้อแล้วได้ article > h2/No stable IDs
  นั่นเป็น heading workflow ที่ผ่านแล้ว ไม่ใช่ข้อบกพร่อง และยังไม่พิสูจน์ article identity

หลักฐาน: เป้าหมาย focus/keys, count, breadcrumb, ID list และข้อความยืนยันของแต่ละ assertion

### B2 Nested, การเดินเมาส์จริง และ Parent/Child

URL: http://127.0.0.1:4173/fixtures/nested ใช้ Amber Kite การ์ดแรก
Child3 แบบเมาส์ผ่านแล้ว ทดสอบเพิ่มเฉพาะเส้นทาง/transition ที่ยังไม่ยืนยัน

1. แยก fresh previews สามครั้ง เดินเมาส์ช้า ๆ จาก (ก) ขอบ outer article (ข) หัวข้อ Amber Kite
   (ค) ขอบซ้ายของหน้า ไปยัง LI “Imaginary leaf” โดยผ่านพื้นที่กลางจริง ไม่กระโดดไปปลายทางทันที
2. ใช้ ↓ Child candidate เมื่อจำเป็น คาดหวัง3 / ul > li; เดินไป LI ข้างกัน คาดหวังยัง3
3. กด ↑ Parent candidate > ↓ Child candidate > ↑ Parent candidate คาดหวัง20 > 3 > 20
   ล็อก Parent โดยคลิกภายในการ์ดที่ตรวจแล้ว แล้ว Confirm Selection คาดหวัง Parent20 ยืนยันได้
4. อีก preview ของ Child3 ที่ยังไม่ locked: ใช้ F6 กลับ document, ชี้เมาส์ใน LI และกด Enter แล้ว Confirm
   คาดหวัง locked/confirmed3 จาก keyboard
5. อีก retained Child3 preview: ย้ายเมาส์จาก list ไปหัวข้อ Amber Kite ที่อยู่นอก UL แล้ว Enter
   คาดหวังไม่ล็อก scope อื่นเงียบ ๆ และ Confirm ยังใช้ไม่ได้จนล็อกเป้าหมายที่ถูกต้อง

หลักฐาน: จุดเริ่มเมาส์แต่ละเส้นทาง, ปุ่มที่กด, ลำดับ count/scope/state, Parent lock และ outside-scope rejection
เครื่องมือที่ไม่มี pointer-move API ไม่สามารถแทน physical travel ด้วย click/drag หรือ mocked events

### B3 Include/Exclude/Undo และ changed-target history

อยู่ที่ nested URL เดิม บน Child3 ตรวจ Stable record ID: note-a,note-b,note-c
เลือก note-a > Exclude คาดหวัง2 เหลือ note-b/note-c; เดินเมาส์ไป LI ข้างกัน คาดหวังยัง2
กด Include again คาดหวัง3; Undo change คาดหวัง2; Undo change อีกครั้งคาดหวัง3
จากนั้น Exclude note-a อีกครั้ง > Parent candidate20 > เดินไป child list ของการ์ดอื่น > Undo change
คาดหวัง Parent ยัง20 ไม่มี exclusion เก่า แล้วเมื่อเลือก Child ของการ์ดใหม่ต้องได้3 ไม่สืบทอด Amber Kite exclusion
ห้าม Undo คืน approval เก่าหรือใช้ประวัติผิดกลุ่ม จดชื่อการ์ด/IDs/count/state ก่อนและหลังแต่ละปุ่ม

## ชุด C — links, cleanup, focus และ mutation (C10–11/16 / N12–14/18/20)

1. URL http://127.0.0.1:4173/fixtures/catalogue ขณะ selection active ชี้ title link ของ Amber Kite
   ลองคลิกปกติ, Ctrl+click และ middle-click โดยเตรียม active session ใหม่เท่าที่จำเป็น
   คาดหวังไม่ navigate และไม่เปิดแท็บใหม่ จด URL และจำนวนแท็บจริง
2. Cancel Selection และอีก session ใช้ Esc คาดหวังไม่มี outline เหลือ
   หลัง cancel คลิก title link เดิมปกติ คาดหวังไป http://127.0.0.1:4173/fixtures/single
   แปลว่า listener ไม่ค้าง; การเลือกสำเร็จอย่างเดียวไม่พิสูจน์ cleanup
3. ระหว่าง active เลื่อนหน้า/ปรับขนาด Chrome/ลากเส้นแบ่ง Side Panel
   คาดหวัง outline ตามเป้าหมาย ไม่มี layout shift หรือกล่องค้าง ทำ start/cancel เท่าที่จำเป็นเพื่อตรวจ duplicate
4. ใช้ Tab/Shift+Tab ไป controls, Enter เพื่อล็อก, Alt+Up/Alt+Down เปลี่ยน scope และ Esc
   จด focus ก่อน/หลัง คาดหวัง focus เห็นชัด ไม่มี trap และกลับไปจุดที่ใช้งานต่อได้
   เมื่อกด Cancel ใน panel คาดหวัง focus กลับ Start Selection
5. URL http://127.0.0.1:4173/fixtures/mutation ล็อกกลุ่มแต่ยังไม่ Confirm
   คลิก Replace first card ที่อยู่เหนือ catalogue แล้วลอง Confirm เก่าถ้ายัง enabled
   คาดหวัง invalidate selection/เอา outline เก่าออก และ Confirm เก่าถูก disable หรือ reject
   ไม่เกิด stale success; reselect โดยตั้งใจต้องกู้กลับได้ จดข้อความ DOM changed/invalidated ที่เห็นจริง

หลักฐาน: action/key, URL/tab count, before/after state/focus, ข้อความ invalidation และภาพเฉพาะ fixture หากมี

## ชุด D — authorization, isolation, navigation และ recovery (C03/12–15 / N04/15–19)

ใช้เฉพาะโปรไฟล์ TKS-S15-Test ที่ยืนยันแล้ว

1. เปิด http://127.0.0.1:4173/fixtures/catalogue แล้ว authorize ด้วย toolbar เฉพาะแท็บ A
   เปิดแท็บ B URL เดียวกันโดยยังไม่คลิก toolbar ลอง Start ที่ B คาดหวังไม่มีสิทธิ์/selection รั่วจาก A
   ที่ A ไป about:blank แล้วกลับ fixture ลอง controls เก่าก่อน toolbar ใหม่
   คาดหวัง grant/selection เก่าใช้ไม่ได้; toolbar ใหม่จึงกู้ selection ได้ จดข้อความจริง
2. ใช้ catalogue และ http://127.0.0.1:4173/fixtures/table ในสองแท็บ และ Ctrl+N เปิดหน้าต่างที่สอง
   ในโปรไฟล์ทดสอบเดียวกัน authorize ทีละ target สลับแท็บ/หน้าต่างแล้วลอง Confirm/Parent เก่า
   คาดหวังไม่มี20 จาก catalogue ไปควบคุม table หรือ cross-window/stale confirmation
3. URL http://127.0.0.1:4173/fixtures/navigation: ขณะ active กด Reload document
   อีก active session ใช้ Ctrl+L พิมพ์ http://127.0.0.1:4173/fixtures/catalogue แล้ว Enter
   คาดหวัง old context ใช้ไม่ได้และต้อง authorize/reselect ใหม่
   Open catalogue ใช้ตรวจการ navigate ปกติหลัง cancel แยกจากการ suppress link ขณะ selecting
4. Same-document: Owner เปิด Console ด้วย Ctrl+Shift+J บน navigation fixture แล้วรันเฉพาะ:
   ```javascript
   history.pushState({}, "", "/fixtures/alternate")
   ```
   คาดหวัง URL เปลี่ยนและ Confirm/authority เก่าใช้ไม่ได้ ห้ามเรียก extension internals
5. ที่ catalogue ปิด Side Panel ด้วย X แล้วเปิดใหม่ผ่าน toolbar คาดหวัง reset/recovery ปลอดภัย ไม่มี selection ล่องหน
   Worker: Owner เปิด chrome://serviceworker-internals ถ้ามี Find ด้วย extension ID ของชุด A
   กด Stop เฉพาะ worker นี้ แล้วเปิด toolbar ใหม่ คาดหวังไม่คืน lease/selection เก่าและเริ่มใหม่ได้
   ถ้าไม่มี Stop control ให้ NOT RUN พร้อมเหตุผล ห้ามฆ่า Chrome/process อื่นหรือเรียก broker ภายในแทน
6. เปิด http://127.0.0.1:4173/not-authorized และ about:blank ทีละหน้า
   คลิก toolbar/ลอง Start ที่มี คาดหวัง extension deny ไม่มี overlay/inspection/confirmation
   HTTP404 ของ server อย่างเดียวไม่ใช่ extension-policy PASS ไม่ต้องเข้า Fragrantica หรือเว็บภายนอก

หลักฐาน: ลำดับ tab/window/URL, extension ID, control ที่กด, denial/reset/recovery message และไม่มี stale success

## ชุด E — assistive, zoom และ contrast (C17 / N20)

URL: http://127.0.0.1:4173/fixtures/catalogue

- Owner ใช้ screen reader ที่มีอยู่แล้ว จดชื่อ/รุ่น ใช้ Tab ผ่าน Start/scope/ID list/Confirm
  แล้วจดชื่อ controls และ status/count ที่ได้ยินจริงระหว่าง selection/cancel ที่ยังจำเป็น
  ถ้าใช้ Narrator ให้ Owner เปิดเองด้วย Ctrl+Win+Enter; Computer Use ห้ามส่ง Windows-key shortcut
  ไม่มี reader หรือไม่ได้ฟังจริงให้ NOT RUN ไม่อนุมานจากข้อความบนจอ
- ใช้ Ctrl+0 กลับ100%; Ctrl+- สองครั้งควร80%; กลับ100% แล้ว Ctrl++ สองครั้งควร125%
  ใช้ zoom readout ที่ Chrome แสดงเป็นค่าจริง ลาก panel แคบ/กว้าง ตรวจ280–480 CSS px เมื่อมีวิธีวัด
  คาดหวัง controls เข้าถึงได้ ไม่มีข้อมูลสำคัญถูกตัด focus เห็นชัด จดค่าจริงและวิธีวัด ไม่เดาความกว้าง
- ใช้ light/dark ที่ Owner เตรียมไว้ ไม่ให้ agent เปลี่ยน system/security settings
  จด contrast assessment method/readout และคู่สี text/focus/control ที่ตรวจจริง
  คำว่า “อ่านได้” ไม่ยืนยัน numerical contrast; ไม่มีการวัดให้คง PENDING พร้อม usability observation

## แบบส่งผลสั้น ๆ

`Chrome About / profile / extension ID / loaded build; ชุด/ขั้นตอน; เวลา UTC+07; exact action;
count/scope/IDs/message/focus ที่เห็นจริง; PASS/FAIL/NOT RUN/PENDING; observation หรือชื่อรูปที่มีจริง`

ไม่ต้องส่งรูปข้อมูลส่วนตัวหรือทดสอบสี่ workflow เดิมซ้ำเพื่อให้ได้ไฟล์ใหม่
PASS เฉพาะ assertion ที่พิสูจน์ได้ ข้อที่ยังขาดไม่ทำให้เกิด source defect โดยอัตโนมัติ
ถ้าพบ runtime failure ให้เก็บ action/state/evidence แล้วรายงานเพื่อขอ scoped remediation ห้ามแก้ runtime ใน S15
ดู current ledger [[P1a_S7_Owner_Native_Verification]] และ [[TKS-IMP-001_Extension_Foundation]]
ไม่มี final acceptance receipt หรือ IMP-002 จน gates ครบ
