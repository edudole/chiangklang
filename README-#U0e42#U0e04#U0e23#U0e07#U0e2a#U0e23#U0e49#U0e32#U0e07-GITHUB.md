# LP360 — Central Config

- index.html: อำเภอ
- 14 โฟลเดอร์เว็บไซต์ตามรายการใน README-FAST-V5.1-CHIANGKLANG.txt
- library/index.html: ห้องสมุด
- user/1.html ถึง user/14.html: หน้า User
- sites-config.js: ตั้งค่า MAIN_EXEC_URL, STUDENT_PROFILE_EXEC_URL, USER_PAGES, SEO_TITLE และ CACHE_PREFIX
- site-bootstrap.js: แยกพื้นที่เก็บข้อมูลแต่ละเว็บไซต์

เมื่อเพิ่มเว็บไซต์ใหม่ ให้คัดลอกเว็บไซต์ตำบลที่มีอยู่และเพิ่ม entry ใหม่ที่มี CACHE_PREFIX ไม่ซ้ำกันใน sites-config.js
ห้องสมุดไม่ใช้ Student Profile; AUX_EXEC_URLS ยังว่างหากไม่ได้กำหนดเพิ่มเติม
