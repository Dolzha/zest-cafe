import { Coffee, Music, Palette } from "lucide-react";

export function About() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Hero */}
        <div className="relative mb-20">
          <div className="absolute -top-10 -left-10 w-72 h-72 bg-[#FFE600] opacity-5 rounded-full blur-3xl" />
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#9B5DE5] opacity-5 rounded-full blur-3xl" />
          <h1 className="text-6xl md:text-7xl font-black mb-6 relative">
            МЫ — ЭТО <span className="text-[#FFE600]">ZEST</span>
          </h1>
          <p className="text-gray-400 text-xl max-w-2xl relative">
            Место, где кофе — это не просто напиток. Это ритуал, энергия и движ.
          </p>
        </div>

        {/* Story + Founders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20">
          <div>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Идея ZEST родилась в 2021 году, когда трое друзей — фанатов кофе, музыки и графического дизайна — решили, что город заслуживает места с характером. Не просто точку, где наливают кофе, а пространство, куда хочется возвращаться.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Сегодня мы варим спешелти-кофе на зёрнах свежей обжарки, печём десерты по авторским рецептам и проводим вечера с виниловыми сетами. Любовь к качеству и музыке — вот что делает ZEST особенным.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-[#9B5DE5] to-[#FFE600] opacity-10 rounded-2xl blur-2xl" />
            <div className="relative bg-gradient-to-br from-purple-900/30 to-black p-10 rounded-2xl border border-white/10">
              <div className="space-y-8">
                {[
                  { icon: Coffee, title: "Бариста", text: "Мастер обжарки и заваривания. Знает каждое зерно по имени." },
                  { icon: Music, title: "Диджей", text: "Создаёт атмосферу через музыку. Виниловые сеты — его стихия." },
                  { icon: Palette, title: "Дизайнер", text: "Продумал каждую деталь интерьера до мелочей." },
                ].map(({ icon: Icon, title, text }) => (
                  <div key={title} className="flex items-start gap-4 group">
                    <div className="bg-[#FFE600]/10 border border-[#FFE600]/20 p-3 rounded-xl group-hover:bg-[#FFE600]/20 transition-colors flex-shrink-0">
                      <Icon className="w-6 h-6 text-[#FFE600]" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-1">{title}</h3>
                      <p className="text-gray-400 text-sm">{text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { num: "01", title: "Качество", text: "Свежая обжарка каждое утро. Работаем только с проверенными поставщиками." },
            { num: "02", title: "Атмосфера", text: "Продуманный интерьер, музыка и свет создают уникальное пространство." },
            { num: "03", title: "Энергия", text: "Каждая чашка — это заряд на весь день. ZEST — это состояние, а не просто кофе." },
          ].map(({ num, title, text }) => (
            <div key={num} className="bg-gradient-to-br from-purple-900/20 to-black p-8 rounded-2xl border border-white/10 hover:border-[#FFE600]/40 transition-all duration-300 group">
              <div className="text-[#FFE600] text-5xl font-black mb-4 group-hover:scale-110 transition-transform inline-block">{num}</div>
              <h3 className="text-2xl font-bold mb-3">{title}</h3>
              <p className="text-gray-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
