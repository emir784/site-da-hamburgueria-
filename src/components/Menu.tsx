/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { useState } from "react";
import { Plus, Flame, Leaf, Zap } from "lucide-react";

const CATEGORIES = ["Todos", "Clássicos", "Especiais", "Veganos", "Acompanhamentos"];

const MENU_ITEMS = [
  {
    id: 1,
    name: "Classic Craft",
    price: "R$ 32,90",
    description: "Pão brioche, blend 160g, queijo cheddar, alface, tomate e maionese da casa.",
    category: "Clássicos",
    image: "https://picsum.photos/seed/burger1/600/600",
    tag: "Popular",
    icon: <Zap size={14} />
  },
  {
    id: 2,
    name: "Smoky BBQ",
    price: "R$ 38,90",
    description: "Blend 160g, bacon crocante, cebola caramelizada, cheddar e molho BBQ artesanal.",
    category: "Especiais",
    image: "https://picsum.photos/seed/burger2/600/600",
    tag: "Picante",
    icon: <Flame size={14} />
  },
  {
    id: 3,
    name: "Green Garden",
    price: "R$ 34,90",
    description: "Hambúrguer de grão de bico, queijo vegano, rúcula, tomate seco e maionese de ervas.",
    category: "Veganos",
    image: "https://picsum.photos/seed/burger3/600/600",
    tag: "Vegano",
    icon: <Leaf size={14} />
  },
  {
    id: 4,
    name: "Double Trouble",
    price: "R$ 48,90",
    description: "Dois blends de 160g, dobro de cheddar, picles, cebola roxa e molho especial.",
    category: "Especiais",
    image: "https://picsum.photos/seed/burger4/600/600",
    tag: "Gigante",
    icon: <Zap size={14} />
  },
  {
    id: 5,
    name: "Batata Rústica",
    price: "R$ 18,90",
    description: "Batatas cortadas à mão, temperadas com páprica defumada e alecrim.",
    category: "Acompanhamentos",
    image: "https://picsum.photos/seed/fries1/600/600",
    tag: "Crocante",
    icon: <Zap size={14} />
  },
  {
    id: 6,
    name: "Onion Rings",
    price: "R$ 22,90",
    description: "Anéis de cebola empanados em farinha panko super crocantes.",
    category: "Acompanhamentos",
    image: "https://picsum.photos/seed/onions/600/600",
    tag: "Novo",
    icon: <Zap size={14} />
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const filteredItems = activeCategory === "Todos" 
    ? MENU_ITEMS 
    : MENU_ITEMS.filter(item => item.category === activeCategory);

  return (
    <section id="menu" className="py-24 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-display font-black tracking-tighter mb-4"
          >
            NOSSO <span className="text-gradient">CARDÁPIO</span>
          </motion.h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Escolha entre nossos clássicos atemporais ou aventure-se em nossas criações especiais da temporada.
          </p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${
                activeCategory === cat 
                  ? "bg-brand text-white shadow-lg shadow-brand/20" 
                  : "bg-white/5 text-zinc-400 hover:bg-white/10 border border-white/5"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredItems.map((item) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              key={item.id}
              className="group bg-zinc-900 border border-white/5 rounded-[32px] overflow-hidden hover:border-brand/30 transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 border border-white/10">
                  <span className="text-brand">{item.icon}</span>
                  <span className="text-[10px] font-black uppercase tracking-widest">{item.tag}</span>
                </div>
              </div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-2xl font-display font-bold">{item.name}</h3>
                  <span className="text-brand font-black text-xl">{item.price}</span>
                </div>
                <p className="text-zinc-400 text-sm leading-relaxed mb-8">
                  {item.description}
                </p>
                
                <button className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-brand text-white py-4 rounded-2xl font-bold transition-all duration-300 group-hover:shadow-xl group-hover:shadow-brand/10">
                  <Plus size={20} />
                  ADICIONAR
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
