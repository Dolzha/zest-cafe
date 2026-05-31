import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

type Category = "Все" | "Кофе" | "Чай" | "Десерты" | "Еда";

interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
}

const menuItems: MenuItem[] = [
  { id: 1, name: "Эспрессо", description: "Двойная порция, тёмная крема", price: 180, category: "Кофе", image: "/menu/01-espresso.jpg" },
  { id: 2, name: "Капучино", description: "Мягкое сочетание эспрессо и горячего молока", price: 280, category: "Кофе", image: "/menu/02-cappuccino.jpg" },
  { id: 3, name: "Раф ZEST", description: "Авторский раф с лавандой и ванилью", price: 320, category: "Кофе", image: "/menu/03-raf-zest.jpg" },
  { id: 4, name: "Флэт Уайт", description: "Двойной эспрессо с бархатной пенкой", price: 300, category: "Кофе", image: "/menu/04-flat-white.jpg" },
  { id: 5, name: "Латте", description: "Классический латте с молочной пеной", price: 290, category: "Кофе", image: "/menu/05-latte.jpg" },
  { id: 6, name: "Американо", description: "Крепкий, насыщенный вкус", price: 200, category: "Кофе", image: "/menu/06-americano.jpg" },
  { id: 7, name: "Зелёный с жасмином", description: "Нежный аромат жасмина", price: 250, category: "Чай", image: "/menu/07-jasmine-tea.jpg" },
  { id: 8, name: "Матча латте", description: "Японский зелёный чай с молоком", price: 350, category: "Чай", image: "/menu/08-matcha-latte.jpg" },
  { id: 9, name: "Чёрный с бергамотом", description: "Классический Earl Grey", price: 220, category: "Чай", image: "/menu/09-earl-grey.jpg" },
  { id: 10, name: "Травяной микс", description: "Авторская смесь трав", price: 240, category: "Чай", image: "/menu/10-herbal-mix.jpg" },
  { id: 11, name: "Чизкейк New York", description: "Классический с ягодным соусом", price: 380, category: "Десерты", image: "/menu/11-cheesecake-ny.jpg" },
  { id: 12, name: "Тирамису", description: "Авторский рецепт с маскарпоне", price: 420, category: "Десерты", image: "/menu/12-tiramisu.jpg" },
  { id: 13, name: "Брауни", description: "Тёплый с мороженым", price: 340, category: "Десерты", image: "/menu/13-brownie.jpg" },
  { id: 14, name: "Круассан миндальный", description: "Хрустящий с миндальным кремом", price: 280, category: "Десерты", image: "/menu/14-almond-croissant.jpg" },
  { id: 15, name: "Сэндвич с курицей", description: "Гриль-курица, авокадо, томаты", price: 450, category: "Еда", image: "/menu/15-chicken-sandwich.jpg" },
  { id: 16, name: "Боул с лососем", description: "Свежий лосось, киноа, овощи", price: 580, category: "Еда", image: "/menu/16-salmon-bowl.jpg" },
  { id: 17, name: "Панини с моцареллой", description: "Томаты, базилик, песто", price: 420, category: "Еда", image: "/menu/17-mozzarella-panini.jpg" },
  { id: 18, name: "Гранола с йогуртом", description: "Греческий йогурт, свежие ягоды", price: 380, category: "Еда", image: "/menu/18-granola-yogurt.jpg" },
];

export function Menu() {
  const [activeCategory, setActiveCategory] = useState<Category>("Все");
  const categories: Category[] = ["Все", "Кофе", "Чай", "Десерты", "Еда"];

  const filteredItems = activeCategory === "Все"
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-20 min-h-screen bg-black">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="mb-4 text-[#FFE600] text-sm font-bold tracking-widest">— НАШЕ МЕНЮ</div>
        <h1 className="text-5xl md:text-6xl font-black mb-4">
          Вкусы с <span className="text-[#FFE600]">характером</span>
        </h1>
        <p className="text-gray-400 text-lg mb-12">
          От классики до авторских миксов. Выбирай категорию и заряжайся.
        </p>

        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full font-bold transition-all ${
                activeCategory === category
                  ? "bg-[#FFE600] text-black"
                  : "bg-white/5 text-white hover:bg-white/10 border border-white/10"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-black border border-white/10 hover:border-[#FFE600]/60 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#FFE600]/10 cursor-pointer"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-1">{item.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-[#FFE600]">{item.price} ₽</span>
                    <button className="bg-[#FFE600] text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-[#FFE600]/90 transition-colors">
                      Заказать
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
