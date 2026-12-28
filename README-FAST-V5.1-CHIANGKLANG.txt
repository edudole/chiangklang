LP360 FAST V5.1 — เชียงกลาง
เว็บไซต์ฉบับเต็ม ปรับจากแม่แบบตามรายละเอียด Excel

โครงสร้าง: อำเภอ 1 + ตำบล/ศูนย์ 14 + ห้องสมุด 1 + User 14
อำเภอ: /index.html
ห้องสมุด: /library/index.html

User | SEO_TITLE และ SEO_DESCRIPTION | เว็บไซต์ | หน้า User
user1 | ศกร.ระดับตำบลเปือ | /puea/index.html | /user/1.html
user2 | ศกร.ระดับตำบลเชียงกลาง | /chiangklang/index.html | /user/2.html
user3 | ศกร.ระดับตำบลพระธาตุ | /phrathat/index.html | /user/3.html
user4 | ศกร.ระดับตำบลพระพุทธบาท | /phraphutthabat/index.html | /user/4.html
user5 | ศกร.ระดับตำบลเชียงคาน | /chiangkhan/index.html | /user/5.html
user6 | ศกร.ระดับตำบลพญาแก้ว | /phayakaeo/index.html | /user/6.html
user7 | ศศช.บ้านหนองปลา | /bannongpla/index.html | /user/7.html
user8 | (เว้นว่าง) | /user8/index.html | /user/8.html
user9 | ศศช.บ้านห้วยพ่าน | /banhuaiphan/index.html | /user/9.html
user10 | ศศช.บ้านปางก้อ | /banpangko/index.html | /user/10.html
user11 | ศศช.บ้านเกวต | /bankwet/index.html | /user/11.html
user12 | สกร.เชียงกลาง 1 | /chiangklang1/index.html | /user/12.html
user13 | ศกร.ระดับอำเภอเชียงกลาง3 | /chiangklang3/index.html | /user/13.html
user14 | สกร.ระดับอำเภอเชียงกลาง2 | /chiangklang2/index.html | /user/14.html

การตั้งค่า URL
- sites-config.js: USER_PAGES[1–14].EXEC_URL = Excel E2:E15; SITES.STUDENT_PROFILE_EXEC_URL = คอลัมน์ E
- SITES.MAIN_EXEC_URL = คอลัมน์ F; สำหรับตำบล/ศูนย์ทั้ง 14 และห้องสมุดให้เว้นเป็น "" เพื่อระบุภายหลัง
- APP_CONFIG.EXEC_URL และ API_URL เป็น alias ของ MAIN_EXEC_URL สำหรับ API เว็บไซต์ตามโครงสร้างเดิม
- user8: คอลัมน์ C–F (แถว 9) ระบุว่าเว้นไว้ จึงกำหนด SEO_TITLE, SEO_DESCRIPTION, EXEC_URL, STUDENT_PROFILE_EXEC_URL และ MAIN_EXEC_URL เป็น "" ทั้งหมด ใช้ชื่อโฟลเดอร์ชั่วคราว user8 เพื่อให้ครบ 14 เว็บไซต์
- เมื่อทราบชื่อจริงของ user8 ให้เปลี่ยนชื่อโฟลเดอร์ user8, key "user8" ใน SITES และ CACHE_PREFIX ให้ตรงกัน พร้อมกรอก SEO และ URL ใน SITES และ USER_PAGES["8"] ตามข้อมูลจริง
- ห้องสมุด: MAIN_EXEC_URL และ STUDENT_PROFILE_EXEC_URL ว่าง
- อำเภอ: STUDENT_PROFILE_EXEC_URL = E18; MAIN_EXEC_URL = F18
- SEO_TITLE และ SEO_DESCRIPTION ใช้ข้อความจากคอลัมน์ C ตรงตาม Excel; ที่ระบุเว้นไว้จะยังคงว่างแม้สร้าง static SEO
- AUX_EXEC_URLS ยังว่าง (ไม่มีข้อมูลใน Excel); follow.html, login1801a.html, check-registrar.html และ check-leader.html ใช้ BACKOFFICE_EXEC_URL จากส่วนนี้ โดยคงพารามิเตอร์เดิมไว้
- ไม่กำหนด CNAME เพราะไม่มีข้อมูลโดเมนใหม่ ให้กำหนดโดเมนจริงใน GitHub Pages ภายหลัง
- รายชื่อ User และรายละเอียดเว็บไซต์ดึงจาก Apps Script/Google Sheets ตามระบบเดิม ต้องกำหนดฐานข้อมูลปลายทางให้ถูกต้อง

การติดตั้ง
1. แตก ZIP แล้วนำไฟล์และโฟลเดอร์ทั้งหมดภายใน chiangklang-main ไปวางใน Repository ใหม่ รวม .github และ tools
2. ตั้งค่า Settings > Pages > Build and deployment > Source: GitHub Actions
3. Commit และ Push branch main จากนั้นตรวจสอบ workflow LP360 FAST V5.1 - Publish Pages
4. เปิด sites-config.js เพื่อระบุ URL ที่ยังว่างตามที่ได้รับภายหลัง

การตั้งค่า Cache แยกทุกเว็บไซต์โดยใช้ CHIANGKLANG; หน้าแรกยังคง snapshot null เพื่อให้สร้างจากข้อมูลใหม่
การตรวจสอบ: ดู STRUCTURE-VALIDATION.txt
ยังไม่ได้เรียก Apps Script จริงหรือ deploy GitHub Pages
