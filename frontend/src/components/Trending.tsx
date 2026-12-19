
import { trends } from '../data'

// กล่องเทรนด์ฝั่งขวา
function Trending() {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm">
      {/* หัวข้อ และปุ่มดูทั้งหมด (ยังกดไม่ได้) */}
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-lg font-bold">🔥 เทรนด์ในคอมมู</h2>
        <button className="flex items-center gap-1 text-sm text-blue-700">
          ดูทั้งหมด 
        </button>
      </div>

      

      {/* วนแสดงเทรนด์ทีละอัน */}
      {trends.map((trend) => (
        <div
          key={trend.id}
          className="flex items-center gap-4 border-b border-slate-100 py-3 last:border-0"
        >
          {/* ลำดับที่ */}
          <p className="font-bold text-slate-500">{trend.id}</p>

          {/* รูปสถานที่ */}
          <img src={trend.image} alt={trend.place} className="h-16 w-16 rounded-xl object-cover" />

          {/* ชื่อจังหวัดและจำนวนโพสต์ */}
          <div className="flex-1">
            <p className="font-bold">{trend.place}</p>
            <p className="text-sm text-slate-500">{trend.count} โพสต์</p>
          </div>      
        </div>
      ))}
    </div>
  )
}

export default Trending