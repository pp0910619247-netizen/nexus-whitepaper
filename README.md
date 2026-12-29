# Nexus Architect (NEX) — White Paper site

เว็บไวท์เปเปอร์ฉบับ static (HTML/CSS/JS ล้วน ไม่มีตัวสร้างฝั่ง build) สองภาษาไทย/
อังกฤษ สลับด้วยปุ่ม TH/EN ใช้สำหรับเปิดเผยแพร่ต่อสาธารณะและลิงก์จากในแอป

## ไฟล์

| ไฟล์ | หน้าที่ |
|---|---|
| `index.html` | เนื้อหาไวท์เปเปอร์ v1.1 (ทุก section มี TH + EN อยู่ข้างกัน) |
| `styles.css` | ธีม การจัดวาง การพิมพ์ (print) และ responsive |
| `app.js` | สลับภาษา (จำค่าไว้ใน localStorage), scrollspy, คัดลอกที่อยู่สัญญา, ปุ่มกลับขึ้นบน |
| `assets/logo.svg` | โลโก้ Nexus Architect |
| `favicon.svg` | ไอคอนแท็บเบราว์เซอร์ |

## เปิดดูในเครื่อง

```powershell
cd D:\nex3.2\apps\nexus-whitepaper
python -m http.server 4190
# เปิด http://127.0.0.1:4190
```

## เผยแพร่บน GitHub Pages

เว็บนี้เผยแพร่เป็นรีโปแยก `pp0910619247-netizen/nexus-whitepaper` (branch `main`,
โฟลเดอร์ `/ (root)`) — เปิดใช้งาน Pages จาก branch นั้นโดยไม่ต้อง build step ใด ๆ

ที่อยู่สาธารณะ: <https://pp0910619247-netizen.github.io/nexus-whitepaper/>

## ความจริงของเนื้อหา

- ตัวเลข tokenomics ทั้งหมดล็อกตาม `AGENTS.md` §4 และ
  `packages/shared/src/constants/tokenomics.ts` (และตาราง halving ตรงกับ
  `NexusMining.blockReward` บน mainnet พอดี รวม 2,100,000 NEX)
- ที่อยู่สัญญาทั้ง 6 ตัวมาจาก `packages/contracts/deployments/mainnet.json`
  (deploy จริง 27 ธ.ค. 2026 บน Polygon PoS chainId 137)
- ระบุตรงไปตรงมาว่า: เป็นรอบ **mainnet test** (บล็อก 5 นาที), ยังไม่มี
  external audit, ค่าธรรมเนียม ~20% และกฎ AI ภายนอกยังไม่ถูกบังคับในสัญญาปัจจุบัน
- ไม่มีราคาเหรียญ ไม่มีระบบขายเหรียญ/รับเงิน และไม่มีคำรับประกันผลตอบแทน
  เอกสารนี้ไม่ใช่คำแนะนำการลงทุน

## อัปเดตเนื้อหา

แก้ข้อความใน `index.html` (ทั้งแขนง `lang-th` และ `lang-en` ของแต่ละจุด) แล้ว
อัปขึ้นรีโป `nexus-whitepaper` หน้าเว็บจะอัปเดตเองภายในไม่กี่นาที
อย่าลืมอัปเลขเวอร์ชัน/วันที่ในหัวเอกสารนี้ให้ตรงกันเสมอ
