// כותרת עליונה: לוגו
export default function Header() {
  return (
    <header className="flex">
      <div dir="ltr" className="text-3xl font-black text-slate-900">
        SmartPark
        <span className="relative">
          ı
          <span className="absolute -top-1 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-green-500" />
        </span>
        ng
      </div>
    </header>
  )
}
