import { Coffee, Sparkles, Music } from "lucide-react";
import { Link } from "react-router";

export function Home() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-black" />
        <div className="absolute top-10 left-10 w-[500px] h-[400px] bg-[#6B21A8] opacity-40 blur-[120px]" />
        <div className="absolute top-1/2 right-20 w-[400px] h-[400px] bg-[#FFE600] opacity-15 blur-[150px]" />

        <div className="relative max-w-7xl mx-auto px-6 py-20 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8 text-sm text-gray-300">
                <span
                  className="w-2 h-2 rounded-full bg-[#FFE600] animate-pulse"
                  style={{ boxShadow: "0 0 8px #FFE600, 0 0 12px #FFE600" }}
                />
                ОТКРЫТО · КАЖДЫЙ ДЕНЬ 8:00 — 23:00
              </div>
              <h1 className="text-[96px] font-black mb-6 leading-[0.95]" style={{ fontFamily: "'Russo One', sans-serif" }}>
                <span className="text-white">ЗАРЯД ВКУСА.</span><br />
                <span className="text-[#FFE600]">ЭНЕРГИЯ.</span><br />
                <span className="text-[#9B5DE5]">ZEST.</span>
              </h1>
              <p className="text-gray-300 text-lg mb-8 max-w-md">
                Место, где встречаются вкус, музыка и молодая энергия. Заходи на чашку. Оставайся на вечер.
              </p>
              <div className="flex gap-4 flex-wrap">
                <Link
                  to="/menu"
                  className="inline-block bg-[#FFE600] text-black px-8 py-4 rounded-lg font-bold hover:bg-[#FFE600]/90 hover:scale-105 hover:shadow-xl hover:shadow-[#FFE600]/50 hover:-translate-y-1 transition-all duration-300"
                >
                  СМОТРЕТЬ МЕНЮ →
                </Link>
                <button className="border-2 border-[#FFE600] bg-transparent text-white px-8 py-4 rounded-lg font-bold hover:bg-[#FFE600]/10 hover:scale-105 hover:shadow-xl hover:shadow-[#FFE600]/30 hover:-translate-y-1 transition-all duration-300">
                  ЗАБРОНИРОВАТЬ СТОЛ
                </button>
              </div>
            </div>

            {/* Spinning coffee icon */}
            <div className="relative flex items-center justify-center">
              <div className="relative w-[432px] h-[432px]">
                {/* Rotating text ring */}
                <svg
                  className="absolute inset-0 w-full h-full animate-spin"
                  style={{ animationDuration: "12s" }}
                  viewBox="0 0 200 200"
                >
                  <defs>
                    <path id="circle" d="M 100,100 m -75,0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0" />
                  </defs>
                  <text fill="#FFE600" fontSize="16.5" fontWeight="bold" letterSpacing="3">
                    <textPath href="#circle">
                      FRESH ROAST · ZEST CAFE · DAILY VIBES ·{" "}
                    </textPath>
                  </text>
                </svg>
                {/* Center coffee icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-[#FFE600] rounded-full w-[120px] h-[120px] flex items-center justify-center">
                    <Coffee className="w-[60px] h-[60px] text-black" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Yellow Ticker */}
      <div className="bg-[#FFE600] py-4 overflow-hidden whitespace-nowrap relative">
        <div className="flex animate-ticker">
          <div className="flex gap-8 text-black font-black text-sm tracking-widest shrink-0">
            FRESH ROAST ★ LIVE DJ FRIDAYS ★ MATCHA SEASON ★ NEW DESSERTS ★ ZEST ENERGY ★ SPECIALTY COFFEE ★
          </div>
          <div className="flex gap-8 text-black font-black text-sm tracking-widest shrink-0">
            FRESH ROAST ★ LIVE DJ FRIDAYS ★ MATCHA SEASON ★ NEW DESSERTS ★ ZEST ENERGY ★ SPECIALTY COFFEE ★
          </div>
          <div className="flex gap-8 text-black font-black text-sm tracking-widest shrink-0">
            FRESH ROAST ★ LIVE DJ FRIDAYS ★ MATCHA SEASON ★ NEW DESSERTS ★ ZEST ENERGY ★ SPECIALTY COFFEE ★
          </div>
        </div>
        <style>{`
          @keyframes ticker {
            0% { transform: translateX(0); }
            100% { transform: translateX(-33.333%); }
          }
          .animate-ticker {
            animation: ticker 30s linear infinite;
          }
        `}</style>
      </div>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-black to-purple-950/20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Coffee,
                title: "Спешелти кофе",
                text: "Зёрна свежей обжарки от локальных ростеров. Альтернатива и эспрессо.",
              },
              {
                icon: Sparkles,
                title: "Авторские десерты",
                text: "Каждую неделю — новый вкус. Чизкейки, тарты и круассаны.",
              },
              {
                icon: Music,
                title: "Атмосфера движа",
                text: "Виниловые сеты, ламповый свет и пространство для встреч.",
              },
            ].map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="group bg-gradient-to-br from-purple-900/30 to-black p-8 rounded-2xl border border-white/10 hover:border-[#FFE600] transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#FFE600]/10 cursor-pointer"
              >
                <div className="bg-[#FFE600] w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{title}</h3>
                <p className="text-gray-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview Section */}
      <section className="py-32 bg-black relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px]">
            <div className="absolute inset-0 bg-[#9B5DE5] opacity-20 rounded-full blur-3xl" />
            <div className="absolute inset-20 bg-[#FFE600] opacity-20 rounded-full blur-3xl" />
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-2xl">
            <h2 className="text-5xl font-bold mb-6">
              Не просто кофе.<br />
              <span className="text-[#9B5DE5]">Состояние.</span>
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Каждая деталь — от плейлиста до зерна — собрана, чтобы дать тебе заряд на весь день. Мы создаём не просто напиток, мы создаём момент.
            </p>
            <Link
              to="/about"
              className="inline-block bg-[#FFE600] text-black px-8 py-4 rounded-full font-bold hover:bg-[#FFE600]/90 hover:scale-105 hover:shadow-xl hover:shadow-[#FFE600]/50 hover:-translate-y-1 transition-all duration-300"
            >
              УЗНАТЬ БОЛЬШЕ
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
