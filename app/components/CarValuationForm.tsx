export default function CarValuationForm() {
  return (
    <section className="mx-auto max-w-6xl px-6 pb-20">
      <div className="rounded-3xl bg-white p-8 shadow-2xl">

        <h2 className="text-3xl font-bold text-slate-900 mb-2">
          Araç Değerleme
        </h2>

        <p className="text-slate-500 mb-8">
          Aracınızın bilgilerini girin. Yapay zekâ sizin için piyasa analizini hazırlasın.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

          <input
            className="border rounded-xl p-4"
            placeholder="Marka"
          />

          <input
            className="border rounded-xl p-4"
            placeholder="Model"
          />

          <input
            className="border rounded-xl p-4"
            placeholder="Paket"
          />

          <input
            className="border rounded-xl p-4"
            placeholder="Model Yılı"
          />

          <input
            className="border rounded-xl p-4"
            placeholder="Kilometre"
          />

          <input
            className="border rounded-xl p-4"
            placeholder="Şehir"
          />

          <select className="border rounded-xl p-4">
            <option>Yakıt Tipi</option>
            <option>Benzin</option>
            <option>Dizel</option>
            <option>LPG</option>
            <option>Hibrit</option>
            <option>Elektrik</option>
          </select>

          <select className="border rounded-xl p-4">
            <option>Vites</option>
            <option>Manuel</option>
            <option>Otomatik</option>
            <option>Yarı Otomatik</option>
          </select>

          <select className="border rounded-xl p-4 md:col-span-2">
            <option>Hasar Durumu</option>
            <option>Hatasız</option>
            <option>Lokal Boyalı</option>
            <option>Boyalı</option>
            <option>Değişenli</option>
            <option>Ağır Hasar Kayıtlı</option>
          </select>

        </div>

        <button
          className="mt-8 w-full rounded-xl bg-yellow-400 py-4 text-xl font-bold text-slate-900 hover:bg-yellow-300 transition"
        >
          🚗 Yapay Zekâ ile Değerle
        </button>

      </div>
    </section>
  );
}
