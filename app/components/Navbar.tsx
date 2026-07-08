export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-6">
      <div className="text-2xl font-bold">
        🚗 OtoPiyasa <span className="text-yellow-400">AI</span>
      </div>

      <div className="hidden md:flex gap-8 text-sm text-slate-300">
        <a href="#">Ana Sayfa</a>
        <a href="#">Araç Değerleme</a>
        <a href="#">Nasıl Çalışır?</a>
        <a href="#">İletişim</a>
      </div>
    </nav>
  );
}
