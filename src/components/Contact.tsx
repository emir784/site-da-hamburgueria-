/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-display font-black tracking-tighter mb-8"
            >
              ONDE NOS <span className="text-gradient">ENCONTRAR</span>
            </motion.h2>
            
            <div className="space-y-8">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Endereço</h4>
                  <p className="text-zinc-400">Rua dos Hambúrgueres, 123 - Centro<br />São Paulo, SP - 01234-567</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Telefone</h4>
                  <p className="text-zinc-400">(11) 98765-4321</p>
                </div>
              </div>

              <div className="flex gap-6">
                <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand shrink-0">
                  <Clock size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Horário de Funcionamento</h4>
                  <p className="text-zinc-400">Terça a Domingo: 18:00 - 23:30<br />Sexta e Sábado: 18:00 - 01:00</p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -5, scale: 1.1 }}
                  className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:text-brand transition-colors"
                >
                  <Icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[500px] rounded-[40px] overflow-hidden border border-white/10 shadow-2xl"
          >
            {/* Mock Map */}
            <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center">
              <div className="text-center">
                <MapPin size={48} className="text-brand mx-auto mb-4 animate-bounce" />
                <p className="text-zinc-500 font-bold uppercase tracking-widest">Mapa Interativo</p>
              </div>
            </div>
            <img 
              src="https://picsum.photos/seed/map/1000/1000?grayscale" 
              alt="Map" 
              className="w-full h-full object-cover opacity-20"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
