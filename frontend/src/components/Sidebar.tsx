function Sidebar() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      <h1 className="text-center text-2xl font-bold">ชุมชนนักเดินทาง</h1>
      <p className="mt-2 text-center text-slate-600">แชร์ทริป แลกเปลี่ยนไอเดีย</p>

     

      <div className="mt-5 flex flex-col gap-1">
        <a href="#" className="rounded-lg bg-blue-50 p-3 font-bold text-blue-800">หน้าฟีด</a>
        <a href="#" className="rounded-lg p-3 hover:bg-slate-100">โพสต์ของฉัน</a>
        <a href="#" className="rounded-lg p-3 hover:bg-slate-100">บันทึกไว้</a>
        <a href="#" className="rounded-lg p-3 hover:bg-slate-100">ผู้ติดตาม</a>
        <a href="#" className="rounded-lg p-3 hover:bg-slate-100">กำลังติดตาม</a>
      </div>

      <h2 className="mt-5 border-t border-slate-200 pt-5 font-bold">หมวดหมู่</h2>
      <div className="mt-3 flex flex-wrap gap-2">
        <button className="rounded-full bg-blue-800 px-4 py-1 text-white">ทั้งหมด</button>
        <button className="rounded-full bg-slate-100 px-4 py-1">ทะเล</button>
        <button className="rounded-full bg-slate-100 px-4 py-1">ภูเขา</button>
        <button className="rounded-full bg-slate-100 px-4 py-1">คาเฟ่</button>
        <button className="rounded-full bg-slate-100 px-4 py-1">ธรรมชาติ</button>
      </div>
    </div>
  )
}

export default Sidebar