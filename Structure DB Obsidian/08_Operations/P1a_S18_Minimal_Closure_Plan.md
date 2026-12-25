---
id: TKS-IMP-001-S18-MINIMAL-CLOSURE
type: acceptance-handoff
status: acceptance-pending
classification: PUBLIC_SAFE
updated: 2026-11-30
---
# S18 — ปิดเฉพาะหลักฐานที่ยังขาด

R07 Ctrl+click และ R15 Errors เป็น PASS ตาม Owner; R16 fallback เป็น conditional N/A.
ไม่ทดสอบ mouse workflows, Parent/Child หรือ Alt ที่ผ่านแล้วซ้ำ ไม่ขอเดิน R01 สามเส้นทางหรือ Stop worker R09 ซ้ำตามคำขอ Owner.
ยังไม่มี runtime defect ที่พิสูจน์ได้; automated tests สนับสนุนได้ แต่ไม่แทน mandatory native evidence.

1. **เฉพาะ trace ที่ยังขาด R02/R04/R05/R06:** ถ้า Owner จะเก็บหลักฐานเพิ่มเติม ใช้
   http://127.0.0.1:4173/fixtures/nested ใน Chrome test profile เดิม หนึ่งรอบ **Selecting ตลอด**.
   Start/Reselect แล้วชี้ Imaginary leaf ของ Amber Kite; เลือก Child3 ผ่าน panel เป็น setup.
   ห้ามคลิกบนหน้า/Enter ภายในกลุ่มจนจบรอบ เพราะจะ Locked และหยุด target refresh.
   เดิน leaf→wood→cloud โดยไม่คลิก: Count3/ul > li ยังเดิม (R02).
   Stable record ID note-a > Exclude: Count2; เดินไป LI ข้างกัน: ยัง Count2 และ note-a excluded (R05).
   ให้ keyboard focus กลับ document ด้วย F6 โดยไม่คลิกหน้า ชี้หัวข้อ Amber Kite **นอก UL** แล้ว Enter:
   ต้องยัง Selecting/Count2/ul > li, Confirm disabled, ไม่ navigate/ไม่ล็อกกลุ่มใหม่ (R04).
   เลือก Parent20 แล้วเดินเข้ารายการย่อยของ Quiet Orbit โดยไม่คลิก จากนั้น Undo change > Child:
   ต้องเป็น Child3 ของ Quiet Orbit ไม่มี exclusion ของ Amber กลับมา (R06).
   จด state/count/scope/ตำแหน่งก่อนหลังของแต่ละ assertion; รูปประกอบได้แต่ไม่จำเป็นทุกขั้น.
   หากเริ่ม Locked แล้ว ผลนั้นไม่ตอบ pre-lock variant; ไม่จัดเป็น defect อัตโนมัติ.
2. **R08 ต้องตัดสินใจเรื่อง testability ก่อน:** fixture เดิมไม่มีปุ่ม same-document navigation.
   ขอ Owner อนุญาตงานถัดไปเพิ่มเฉพาะปุ่ม/handler คงที่บน owned catalogue
   `history.pushState` ไป `/fixtures/alternate` พร้อม targeted regression ของปุ่ม.
   ขอบเขตที่เสนอมีเพียง `tests/fixtures/site.mjs` และ `tests/e2e/extension.spec.mjs`;
   ยังไม่ได้แก้ไฟล์หรืออนุญาตโดยเอกสารนี้. จากนั้นจึงเก็บ native URL transition จริงพร้อม
   overlay/Confirm/สิทธิ์เก่าถูก reset หรือปฏิเสธ ก่อน toolbar/Start ใหม่.
   ห้ามข้าม Self-XSS/allow-pasting; hash/query ไม่ใช้แทนเพราะไม่อยู่ใน grant.
3. **R01/R09 ไม่ให้ทำซ้ำ:** ใช้ observation เดิมและ automated support ที่บันทึกไว้.
   ส่วนสาม-origin และ worker-specific stale-authority ที่จำไม่ได้ยัง PENDING.
   หากไม่มีหลักฐานจริงเพิ่มเติม ต้องขอ governed Owner disposition ของความเพียงพอของหลักฐาน
   ตาม baseline; ห้าม agent เปลี่ยนเป็น PASS, waive, defer หรือแทน mandatory native ด้วย automation.
   หากการตัดสินใจเปลี่ยนเกณฑ์ materially ต้องผ่าน governance แยกก่อน ไม่ได้เสนอหรือทำ amendment ใหม่ใน S18.

Seven IDs retain an unresolved subcase: R01/R02/R04/R05/R06/R08/R09.
Approved six non-security carry-forwards to002.08 remain NOT RUN/PENDING + DEFERRED; full EXT-12 PARTIAL.
No receipt or IMP-002 start until applicable mandatory evidence, Owner acceptance and predecessor merge gates close.
See [[P1a_S7_Owner_Native_Verification]], [[2026-11-30_TKS-IMP-001_S18_Report]].
