// ---------- เอาของจากที่อื่นมาใช้ ----------

// useState ใช้ให้ component จำค่าได้
import { useState } from 'react'
// ไอคอนสำเร็จรูปจากไลบรารี lucide-react
import { Image, MapPin, Hash, Send } from 'lucide-react'
// ส่วนต่าง ๆ ของหน้าที่เราแยกไฟล์ไว้
import Sidebar from './components/Sidebar' // เมนูซ้าย
import PostCard from './components/PostCard' // การ์ดโพสต์ 1 ใบ
import Trending from './components/Trending' // กล่องเทรนด์ฝั่งขวา
// ข้อมูลโพสต์ตัวอย่าง
import { posts } from './data'

// หน้าหลักของเว็บ รวมทุกส่วนมาวางด้วยกัน
function App() {
  // ---------- ค่าที่หน้านี้จำไว้ (state) ----------

  // รายการโพสต์ทั้งหมด เริ่มจากข้อมูลใน data.ts
  // อยู่ใน App เพราะทั้งกล่องเขียนโพสต์และการ์ดต้องใช้ร่วมกัน
  const [postList, setPostList] = useState(posts)

  // ข้อความที่กำลังพิมพ์ในช่องเขียนโพสต์ เริ่มจากว่าง
  const [text, setText] = useState('')

  // ---------- ทำงานเมื่อกดปุ่มโพสต์ ----------

  function addPost() {
    // trim() ตัดช่องว่างหน้า-หลังออก ถ้าไม่เหลืออะไรให้หยุด ไม่ต้องโพสต์
    if (text.trim() === '') {
      return
    }

    // สร้างข้อมูลโพสต์ใหม่ หน้าตาต้องเหมือนโพสต์ใน data.ts
    const newPost = {
      id: postList.length + 1, // เลขประจำโพสต์ = จำนวนโพสต์ตอนนี้ + 1
      name: 'ฉัน', // ชั่วคราว รอระบบล็อกอิน
      place: '', // ยังไม่มี รอทำปุ่มเช็คอิน
      text: text, // ข้อความที่พิมพ์
      likes: 0, // โพสต์ใหม่ยังไม่มีคนถูกใจ
      image: '', // ยังไม่มี รอทำปุ่มรูปภาพ
    }

    // สร้างรายการใหม่ = โพสต์ใหม่ไว้บนสุด + โพสต์เดิมทั้งหมด
    setPostList([newPost, ...postList])

    // ล้างช่องพิมพ์ให้ว่าง
    setText('')
  }

  // ---------- สิ่งที่แสดงบนหน้าเว็บ ----------

  return (
    // กล่องใหญ่สุด สูงอย่างน้อยเต็มจอ พื้นหลังเทาอ่อน
    <div className="min-h-screen bg-slate-50">
      {/* แถบเมนูบน: justify-between ดันข้อความไปชิดซ้ายและขวา */}
      <header className="flex justify-between bg-white p-5 shadow-sm">
        <p className="font-bold">Travel Planner</p>
        <p className="font-bold text-blue-800">Commu</p>
      </header>

      {/* แบ่งหน้าเป็น 3 คอลัมน์: ซ้าย 300px, กลางกินที่ที่เหลือ (1fr), ขวา 360px */}
      <main className="grid grid-cols-[300px_1fr_360px] items-start gap-5 p-5">
        {/* ===== คอลัมน์ซ้าย: เมนูและหมวดหมู่ ===== */}
        <Sidebar />

        {/* ===== คอลัมน์กลาง: เขียนโพสต์และฟีด ===== */}
        {/* กว้างไม่เกิน 1000px, mx-auto จัดให้อยู่กลาง, gap-5 เว้นระหว่างการ์ด */}
        <div className="mx-auto flex w-full max-w-[1000px] flex-col gap-5">
          {/* กล่องเขียนโพสต์: โปรไฟล์อยู่ซ้าย ช่องพิมพ์อยู่ขวา */}
          <div className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm">
            {/* วงกลมโปรไฟล์ของเรา ใช้ตัวอักษรแทนรูปไปก่อน */}
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-800">
              ฉ
            </div>

            {/* ฝั่งขวา: flex-1 ให้กว้างเต็มที่ที่เหลือ */}
            <div className="flex-1">
              {/* ช่องพิมพ์ */}
              {/* value แสดงค่าจาก text, onChange เก็บสิ่งที่พิมพ์กลับเข้า text */}
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="แชร์ประสบการณ์การเดินทางของคุณ..."
                rows={2}
                className="w-full resize-none rounded-3xl border border-slate-200 px-5 py-3"
              />

              {/* แถวปุ่มใต้ช่องพิมพ์ */}
              <div className="mt-2 flex items-center gap-6 text-slate-700">
                {/* 3 ปุ่มนี้มีแค่หน้าตา ยังกดไม่ได้ ทำทีหลัง */}
                <button className="flex items-center gap-2">
                  <Image size={20} /> รูปภาพ
                </button>
                <button className="flex items-center gap-2">
                  <MapPin size={20} /> เช็คอิน
                </button>
                <button className="flex items-center gap-2">
                  <Hash size={20} /> แท็กหมวดหมู่
                </button>

                {/* ปุ่มโพสต์: กดแล้วเรียก addPost, ml-auto ดันไปชิดขวา */}
                <button
                  onClick={addPost}
                  className="ml-auto flex items-center gap-2 rounded-full bg-blue-800 px-6 py-2 text-white hover:bg-blue-900"
                >
                  โพสต์ <Send size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* ฟีดโพสต์: map หยิบโพสต์มาทีละอัน แล้วสร้างการ์ดให้อันละ 1 ใบ */}
          {/* key คือเลขประจำตัวให้ React แยกการ์ดได้ ที่เหลือคือข้อมูลที่ส่งให้ PostCard */}
          {postList.map((post) => (
            <PostCard
              key={post.id}
              name={post.name}
              place={post.place}
              text={post.text}
              likes={post.likes}
              image={post.image}
            />
          ))}
        </div>

        {/* ===== คอลัมน์ขวา: เทรนด์ ===== */}
        {/* Trending ดึงข้อมูลจาก data.ts เอง จึงไม่ต้องส่ง props */}
        <Trending />
      </main>
    </div>
  )
}

// ส่งออกให้ main.tsx เอาไปแสดงบนหน้าเว็บ
export default App