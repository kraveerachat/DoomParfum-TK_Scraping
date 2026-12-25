---
id: TKS-IMP-001-S19-TARGETED-HANDOFF
type: native-evidence-handoff
status: acceptance-pending
classification: PUBLIC_SAFE
updated: 2026-11-30
---
# S19 — เฉพาะหลักฐาน native ที่ยังขาด

Server พร้อมที่ http://127.0.0.1:4173/fixtures/catalogue ใช้ Chrome test profile/build เดิม.
ไม่โหลด extension ใหม่ ไม่ใช้ Console/DevTools ไม่ทำ workflows ที่ผ่านแล้วซ้ำ.
ผล automated ผ่านแล้ว แต่ไม่แทน native acceptance. ส่งข้อความ action/state/count/scope ก่อนหลังได้;
รูปเป็นทางเลือก ไม่จำเป็นต้องถ่ายทุกขั้น. ผลต่างจากคาดให้จดจริง ห้ามทำเป็น PASS.

1. **Nested หนึ่งรอบ Selecting — R02/R05/R04/R06:** เปิด
   http://127.0.0.1:4173/fixtures/nested > toolbar > Start Selection.
   ชี้ Imaginary leaf ของ Amber Kite > Child candidate ให้3/ul > li เป็น setup.
   **ห้ามคลิกหน้า/Enter ในกลุ่ม** เพราะจะ Locked และไม่ refresh เป้าหมาย.
   เดิน leaf→wood→cloud โดยไม่คลิก ต้องยัง Selecting3/scopeเดิม (R02).
   เปิด Reproducible include / exclude > Stable record ID note-a > Exclude แล้วเดินกลับ LIข้างกัน:
   ต้องยัง Selecting2/ul > li/note-a excluded (R05).
   F6 กลับ document; หาก focusยังอยู่แถบ browser ให้ F6/Tab จนเห็น focusบนลิงก์ในหน้า
   ไม่ใช่ปุ่ม/input/panel. ชี้หัวข้อ Amber Kite นอกULโดยไม่คลิก แล้ว Enter:
   ต้องยัง Selecting2/ul > li, Confirm disabled, URLเดิม และไม่ล็อกกลุ่มอื่น (R04).
   Parent candidate ให้20 แล้วเดินเข้ารายการย่อย Quiet Orbit โดยไม่คลิก > Undo change > Child:
   ต้องได้3ของ Quiet Orbit ไม่มี exclusionของ Amberกลับมา (R06).
   หากระหว่างทางเป็น Locked ให้รายงาน stateนั้น; ไม่ใช้ผลนั้นอ้าง pre-lock negative หรือ runtime FAIL.
2. **ปุ่มเดียว ไม่ใช้ DevTools — R08:** เปิด/refresh
   http://127.0.0.1:4173/fixtures/catalogue > toolbar > Start > คลิกหัวข้อการ์ดให้
   **Locked20/Confirm enabled โดยยังไม่ Confirm**. คลิกปุ่มหน้าเว็บ
   **Same-document navigation to alternate** ที่อยู่เหนือการ์ด.
   URLต้องเป็น http://127.0.0.1:4173/fixtures/alternate แต่หน้า Catalogue/การ์ดเดิมยังอยู่
   (ไม่มี full reload). ภายในช่วง polling ต้องไม่มี overlay, panel Count0/Confirm disabled;
   ไม่มี stale Confirm success. จด URL/state/count/Confirm ก่อนหลัง **ก่อนกด toolbar/Startใหม่**.

R01สาม fresh routes และ R09 worker-specific old-authority ยัง PENDING ส่วนที่ไม่เคยยืนยัน.
ไม่ขอเดิน routesหรือ Stop workerซ้ำ. ถ้ามีหลักฐาน/observationเดิมที่ตรง missing assertion
ส่งเฉพาะส่วนนั้นได้; ถ้าไม่มี คง gate pending เพื่อให้ Owner พิจารณาตาม effective governance.
การเห็นผล automated ไม่ใช่ informal waiver หรือ native PASS. ไม่มี scope amendmentใหม่.
R07/R15 Owner PASS, R16 conditional N/A และ approved non-security DEFERRED ไม่ต้องทำซ้ำ.
[[2026-11-30_TKS-IMP-001_S19_Report]], [[P1a_S7_Owner_Native_Verification]].
