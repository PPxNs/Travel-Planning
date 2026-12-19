// useState คือเครื่องมือของ React ใช้ให้ component จำค่าได้
import { useState } from 'react'

// กำหนดว่าการ์ด 1 ใบต้องรับข้อมูลอะไรบ้าง และเป็นชนิดไหน
type Props = {
  name: string // ชื่อคนโพสต์
  place: string // จังหวัด
  text: string // ข้อความในโพสต์
  likes: number // จำนวนถูกใจเริ่มต้น
  image: string // ที่อยู่ไฟล์รูป ถ้าไม่มีรูปให้ส่ง ''
}

// การ์ดโพสต์ 1 ใบ รับข้อมูลมาจาก App.tsx ผ่าน props
function PostCard(props: Props) {
  // ---------- ค่าที่การ์ดจำเอง (state) ----------

  // กดถูกใจหรือยัง เริ่มต้นคือยังไม่กด (false)
  const [liked, setLiked] = useState(false)

  // กดบันทึกหรือยัง
  const [saved, setSaved] = useState(false)

  // ส่วนความคิดเห็นเปิดอยู่ไหม เริ่มต้นคือปิด
  const [open, setOpen] = useState(false)

  // รายการความคิดเห็นของโพสต์นี้ เริ่มจากว่างเปล่า
  // <string[]> บอกว่าข้างในเป็นข้อความหลายอัน
  const [comments, setComments] = useState<string[]>([])

  // ข้อความที่กำลังพิมพ์ในช่องความคิดเห็น
  const [commentText, setCommentText] = useState('')

  // ---------- คำนวณยอดถูกใจ ----------

  // เริ่มจากยอดเดิม ถ้าเรากดถูกใจแล้วค่อยบวกเพิ่ม 1
  let totalLikes = props.likes
  if (liked) {
    totalLikes = props.likes + 1
  }

  // ---------- ทำงานเมื่อกดปุ่มส่งความคิดเห็น ----------

  function addComment() {
    // trim() ตัดช่องว่างหน้า-หลังออก ถ้าไม่เหลืออะไรให้หยุด ไม่ต้องส่ง
    if (commentText.trim() === '') {
      return
    }

    // สร้างรายการใหม่ = ความคิดเห็นเดิมทั้งหมด + อันใหม่ต่อท้าย
    setComments([...comments, commentText])

    // ล้างช่องพิมพ์ให้ว่าง
    setCommentText('')
  }

  // ---------- สิ่งที่แสดงบนหน้าเว็บ ----------

  return (
    // กล่องการ์ดสีขาว ขอบมน มีเงา
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      {/* ส่วนหัว: วงกลมโปรไฟล์ ชื่อ และจังหวัด */}
      <div className="flex items-center gap-3">
        {/* name[0] คือตัวอักษรตัวแรกของชื่อ ใช้แทนรูปโปรไฟล์ */}
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-800">
          {props.name[0]}
        </div>
        <div>
          <p className="font-bold">{props.name}</p>
          <p className="text-sm text-slate-500">{props.place}</p>
        </div>
      </div>

      {/* ข้อความในโพสต์ */}
      <p className="mt-3">{props.text}</p>

      {/* แสดงรูปเฉพาะโพสต์ที่มีรูป */}
      {/* object-contain แสดงรูปครบทั้งใบ ที่ว่างเป็นสีดำ */}
      {props.image && (
        <img
          src={props.image}
          alt={props.place}
          className="mt-3 max-h-[500px] w-full rounded-xl bg-slate-100 object-contain"
        />
      )}

      {/* แถวปุ่ม */}
      <div className="mt-3 flex gap-5 text-slate-600">
        {/* ปุ่มถูกใจ: กดแล้วสลับค่า ถ้าถูกใจอยู่ตัวหนังสือเป็นสีแดง */}
        <button
          onClick={() => setLiked(!liked)}
          className={liked ? 'font-bold text-red-600' : ''}
        >
          ถูกใจ {totalLikes}
        </button>

        {/* ปุ่มความคิดเห็น: กดเพื่อเปิดหรือปิด, length คือจำนวนความคิดเห็น */}
        <button onClick={() => setOpen(!open)}>
          ความคิดเห็น {comments.length}
        </button>

        {/* ปุ่มบันทึก: เปลี่ยนข้อความตามค่า saved */}
        <button onClick={() => setSaved(!saved)}>
          {saved ? 'บันทึกแล้ว' : 'บันทึก'}
        </button>
      </div>

      {/* ส่วนความคิดเห็น: แสดงเฉพาะตอน open เป็น true */}
      {open && (
        <div className="mt-4 border-t border-slate-200 pt-4">
          {/* map วนแสดงความคิดเห็นทีละอัน, index คือลำดับที่ เริ่มจาก 0 */}
          {comments.map((comment, index) => (
            <p key={index} className="mb-2 rounded-lg bg-slate-100 p-3">
              {comment}
            </p>
          ))}

          {/* ช่องพิมพ์และปุ่มส่ง */}
          <div className="flex gap-2">
            {/* onChange ทำงานทุกครั้งที่พิมพ์ แล้วเก็บข้อความไว้ใน commentText */}
            <input
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="เขียนความคิดเห็น"
              className="flex-1 rounded-full border border-slate-300 px-4 py-2"
            />
            <button onClick={addComment} className="rounded-full bg-blue-800 px-5 text-white">
              ส่ง
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ส่งออกให้ไฟล์อื่น (App.tsx) เอาไปใช้ได้
export default PostCard