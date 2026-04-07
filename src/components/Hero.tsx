/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { ArrowRight, Star } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-brand/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-1/4 -left-20 w-96 h-96 bg-orange-600/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-6">
            <Star className="text-brand fill-brand" size={16} />
            <span className="text-xs font-bold tracking-widest uppercase opacity-80">A melhor da cidade</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-display font-black leading-[0.9] tracking-tighter mb-6">
            SABOR QUE <br />
            <span className="text-gradient">INCENDEIA.</span>
          </h1>
          
          <p className="text-zinc-400 text-lg md:text-xl max-w-lg mb-10 leading-relaxed">
            Hambúrgueres artesanais feitos com carne 100% Angus, pão brioche fresquinho e molhos secretos que vão explodir sua mente.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-brand hover:bg-brand-dark text-white px-8 py-4 rounded-2xl font-black text-lg flex items-center gap-3 transition-colors shadow-2xl shadow-brand/20"
            >
              VER CARDÁPIO
              <ArrowRight size={20} />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-colors"
            >
              NOSSA HISTÓRIA
            </motion.button>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-4">
              {[1, 2, 3, 4].map((i) => (
                <img
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/100/100`}
                  alt="User"
                  className="w-12 h-12 rounded-full border-4 border-zinc-950 object-cover"
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
            <div>
              <p className="font-bold text-lg">+2.500 Clientes</p>
              <div className="flex gap-1 text-brand">
                {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={14} fill="currentColor" />)}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          <div className="relative z-10 rounded-[40px] overflow-hidden aspect-square shadow-2xl shadow-black/50 border border-white/5">
            <img
              src="https://picsum.photos/seed/burger-hero/1000/1000"
              alt="Delicious Burger"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          
          {/* Floating Badge */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 z-20 bg-zinc-900 border border-white/10 p-6 rounded-3xl shadow-2xl"
          >
            <p className="text-brand font-black text-3xl italic">100%</p>
            <p className="text-xs font-bold uppercase tracking-widest opacity-60">Carne Angus</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
