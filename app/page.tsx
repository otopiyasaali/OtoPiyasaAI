export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between px-10 py-6">
        <div className="text-2xl font-bold">
          🚗 OtoPiyasa <span className="text-yellow-400">AI</span>
        </div>

        <div className="hidden md:flex gap-8 text-sm text-slate-300">
          <a>Ana Sayfa</a>
          <a>Araç Değerleme</a>
          <a>Nasıl Çalışır?</a>
          <a>İletişim</a>
        </div>
      </nav>

      <section className="px-8 py-20 text-center">
        <p className="mb-4 text-yellow-400 font-semibold">
          Yapay Zeka Destekli Araç Değerleme
        </p>

        <h1 className="mx-auto max-w-4xl text-5xl md:text-7xl font-extrabold leading-tight">
          Aracınızın güncel piyasa değerini saniyeler içinde öğrenin.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300">
          Araç bilgilerinizi girin, OtoPiyasa AI size tahmini piyasa değerini
          hesaplasın.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-8 pb-20">
        <div className="rounded-3xl bg-white p-8 text-slate-900 shadow-2xl">
          <h2 className="mb-6 text-3xl font-bold">Araç Değerleme Formu</h2>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <input className="rounded-xl border p-4" placeholder="Marka" />
            <input className="rounded-xl border p-4" placeholder="Model" />
            <input className="rounded-xl border p-4" placeholder="Paket" />
            <input className="rounded-xl border p-4" placeholder="Model Yılı" />
            <input className="rounded-xl border p-4" placeholder="Kilometre" />
            <input className="rounded-xl border p-4" placeholder="Şehir" />

            <select className="rounded-xl border p-4">
              <option>Yakıt Tipi</option>
              <option>Benzin</option>
              <option>Dizel</option>
              <option>LPG</option>
              <option>Hibrit</option>
              <option>Elektrik</option>
            </select>

            <select className="rounded-xl border p-4">
              <option>Vites</option>
              <option>Manuel</option>
              <option>Otomatik</option>
              <option>Yarı Otomatik</option>
            </select>

            <select className="rounded-xl border p-4 md:col-span-2">
              <option>Hasar / Boya Durumu</option>
              <option>Hatasız</option>
              <option>Lokal Boyalı</option>
              <option>Boyalı</option>
              <option>Değişenli</option>
              <option>Ağır Hasar Kayıtlı</option>
            </select>
          </div>

          <button className="mt-8 w-full rounded-xl bg-yellow-400 py-4 text-lg font-bold text-slate-950 hover:bg-yellow-300">
            Yapay Zeka ile Değerle
          </button>
        </div>
      </section>
    </main>
  );
}