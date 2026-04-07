/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-[40px] overflow-hidden border border-white/10">
              <img 
                src="https://picsum.photos/seed/kitchen/800/1000" 
                alt="Our Kitchen" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-brand rounded-full flex items-center justify-center text-center p-4 rotate-12 shadow-2xl z-20">
              <p className="text-white font-black text-sm leading-tight uppercase tracking-tighter">
                Desde <br />
                <span className="text-3xl italic">2018</span>
              </p>
            </div>
          </motion.div>

          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-black tracking-tighter mb-8"
            >
              A ARTE DO <br />
              <span className="text-gradient">HAMBÚRGUER.</span>
            </motion.h2>
            
            <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
              Não somos apenas uma hamburgueria. Somos artesãos do sabor. Cada ingrediente é selecionado a dedo, cada blend é testado exaustivamente e cada pão é assado diariamente para garantir a perfeição.
            </p>

            <div className="space-y-4 mb-10">
              {[
                "Carne Angus Certificada",
                "Pães Artesanais de Fermentação Natural",
                "Molhos Autorais e Exclusivos",
                "Ingredientes de Produtores Locais"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand" size={20} />
                  <span className="font-bold">{item}</span>
                </div>
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-2xl font-bold transition-colors"
            >
              CONHEÇA NOSSA EQUIPE
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
