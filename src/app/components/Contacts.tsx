import { MapPin, Phone, Mail, Clock, Instagram, Send, Youtube } from "lucide-react";

export function Contacts() {
  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-16">
          <h1 className="text-6xl md:text-7xl font-black mb-4">
            Заходи <span className="text-[#FFE600]">в гости</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="space-y-4">
            {[
              { icon: MapPin, label: "АДРЕС", value: "ул. Энергетиков, 12, Москва" },
              { icon: Phone, label: "ТЕЛЕФОН", value: "+7 (495) 123-45-67" },
              { icon: Mail, label: "EMAIL", value: "hellozestcafe@gmail.com" },
              { icon: Clock, label: "ЧАСЫ РАБОТЫ", value: "Пн-Вс: 8:00 — 23:00" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-white/5 border border-white/10 p-6 rounded-2xl flex items-center gap-4 hover:border-[#FFE600]/40 transition-colors">
                <div className="bg-[#FFE600]/10 p-3 rounded-full flex-shrink-0">
                  <Icon className="w-6 h-6 text-[#FFE600]" />
                </div>
                <div>
                  <div className="text-gray-400 text-xs tracking-widest mb-1">{label}</div>
                  <div className="text-xl font-bold">{value}</div>
                </div>
              </div>
            ))}

            <div className="pt-4">
              <div className="text-gray-400 text-xs tracking-widest mb-4">СОЦСЕТИ</div>
              <div className="flex gap-4">
                {[Instagram, Send, Youtube].map((Icon, i) => (
                  <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-[#FFE600] hover:border-[#FFE600]/40 transition-colors">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Map placeholder */}
          <div className="relative h-[450px] rounded-2xl overflow-hidden border border-white/10">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/40 via-purple-950/60 to-black" />
            {/* Grid overlay */}
            <div className="absolute inset-0" style={{
              backgroundImage: "linear-gradient(rgba(255,230,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,230,0,0.05) 1px, transparent 1px)",
              backgroundSize: "40px 40px"
            }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-[#FFE600] mx-auto mb-4" />
                <div className="text-2xl font-bold mb-2">Мы здесь</div>
                <div className="text-gray-400">ул. Энергетиков, 12</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
