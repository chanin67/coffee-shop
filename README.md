Lab 04: Coffee API
1. วิธีติดตั้ง Dependencies

เปิด Terminal แล้วเข้าโฟลเดอร์ server

powershell
cd server
npm install

2. วิธีรัน Server
powershell
npm run dev


Server จะทำงานที่

http://localhost:8081

3. Coffee API Endpoints
Method	Endpoint	Description
GET	/api/coffees	ดูรายการกาแฟทั้งหมด
GET	/api/coffees/:id	ดูกาแฟตาม ID
POST	/api/coffees	เพิ่มกาแฟ
PATCH	/api/coffees/:id	แก้ไขข้อมูลกาแฟ
DELETE	/api/coffees/:id	ลบกาแฟ
4. วิธีทดสอบ API

เปิดไฟล์ docs/coffees.http ด้วย VS Code และใช้ REST Client คลิก Send Request เพื่อทดสอบแต่ละ Endpoint

5. วิธีตรวจสอบ TypeScript
powershell
npm run typecheck

6. วิธีทดสอบด้วย Vitest
powershell
npm test

7. Screenshots

หลักฐานการทดสอบอยู่ในโฟลเดอร์ screenshots/

lab04-post-201.png: ผลลัพธ์ POST 201 Created
lab04-get-404.png: ผลลัพธ์ GET 404 Not Found
lab04-test.png: ผลการทดสอบ Vitest