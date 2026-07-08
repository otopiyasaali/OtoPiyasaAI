export default function CarValuationForm() {
  return (
    <section className="mx-auto max-w-5xl px-8 pb-20">
      <div className="rounded-3xl bg-white p-8 text-slate-900 shadow-2xl">
        <h2 className="mb-6 text-3xl font-bold">
          Araç Değerleme Formu
        </h2>

        <input
          className="w-full rounded-xl border p-4"
          placeholder="Marka"
        />
      </div>
    </section>
  );
}
