const categories = [
  "Motor Parçaları",
  "Fren Sistemi",
  "Elektrik ve Akü",
  "Kaporta",
  "Aydınlatma",
  "Yağ ve Filtre",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-blue-700">
              PARÇANET
            </h1>
            <p className="text-sm text-slate-500">
              Türkiye&apos;nin araç parça pazaryeri
            </p>
          </div>

          <nav className="flex items-center gap-3">
            <button className="rounded-lg px-4 py-2 font-medium text-slate-700 hover:bg-slate-100">
              Müşteri Girişi
            </button>

            <button className="rounded-lg bg-slate-900 px-4 py-2 font-medium text-white hover:bg-slate-700">
              Satıcı Girişi
            </button>

            <button className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700">
              Satıcı Ol
            </button>
          </nav>
        </div>
      </header>

      <section className="bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500">
        <div className="mx-auto max-w-7xl px-6 py-20 text-center text-white">
          <p className="mb-4 font-semibold uppercase tracking-[0.25em] text-blue-100">
            Doğru parçayı kolayca bul
          </p>

          <h2 className="mx-auto max-w-4xl text-4xl font-black leading-tight md:text-6xl">
            Aracına uygun parçayı binlerce satıcı arasında karşılaştır
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-blue-100">
            Marka, model veya parça adıyla arama yap. Fiyatları karşılaştır,
            güvenilir satıcıdan satın al.
          </p>

          <div className="mx-auto mt-10 max-w-5xl rounded-2xl bg-white p-4 shadow-2xl">
            <div className="grid gap-3 md:grid-cols-4">
              <select className="rounded-xl border border-slate-300 bg-white px-4 py-4 text-slate-700 outline-none focus:border-blue-500">
                <option>Marka seç</option>
                <option>Renault</option>
                <option>Fiat</option>
                <option>Ford</option>
                <option>Volkswagen</option>
                <option>Opel</option>
              </select>

              <select className="rounded-xl border border-slate-300 bg-white px-4 py-4 text-slate-700 outline-none focus:border-blue-500">
                <option>Model seç</option>
                <option>Clio</option>
                <option>Egea</option>
                <option>Focus</option>
                <option>Golf</option>
                <option>Astra</option>
              </select>

              <input
                type="text"
                placeholder="Parça adı veya OEM kodu"
                className="rounded-xl border border-slate-300 px-4 py-4 text-slate-900 outline-none focus:border-blue-500"
              />

              <button className="rounded-xl bg-orange-500 px-6 py-4 font-bold text-white hover:bg-orange-600">
                Parça Ara
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-8">
          <p className="font-semibold text-blue-600">Hızlı erişim</p>
          <h3 className="mt-2 text-3xl font-black">Popüler kategoriler</h3>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <button
              key={category}
              className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                ⚙️
              </div>

              <h4 className="text-xl font-bold">{category}</h4>
              <p className="mt-2 text-slate-500">
                Uyumlu ürünleri ve satıcı seçeneklerini incele
              </p>
            </button>
          ))}
        </div>
      </section>

      <section className="bg-slate-900">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 text-white md:grid-cols-3">
          <div>
            <p className="text-4xl font-black text-blue-400">10.000+</p>
            <p className="mt-2 text-slate-300">Listelenen araç parçası</p>
          </div>

          <div>
            <p className="text-4xl font-black text-blue-400">500+</p>
            <p className="mt-2 text-slate-300">Doğrulanmış satıcı</p>
          </div>

          <div>
            <p className="text-4xl font-black text-blue-400">81 İl</p>
            <p className="mt-2 text-slate-300">Türkiye genelinde hizmet</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Parçanet. Tüm hakları saklıdır.</p>
          <p>Doğru parça, doğru satıcı, doğru fiyat.</p>
        </div>
      </footer>
    </main>
  );
}