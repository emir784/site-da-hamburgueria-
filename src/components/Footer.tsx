/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  return (
    <footer className="py-12 border-t border-white/5 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <div className="text-xl font-display font-black tracking-tighter mb-2">
            BURGER CRAFT
          </div>
          <p className="text-zinc-500 text-sm">
            © 2026 Burger Craft. Todos os direitos reservados.
          </p>
        </div>

        <div className="flex gap-8 text-sm font-medium text-zinc-400">
          <a href="#" className="hover:text-white transition-colors">Privacidade</a>
          <a href="#" className="hover:text-white transition-colors">Termos</a>
          <a href="#" className="hover:text-white transition-colors">Trabalhe Conosco</a>
        </div>
      </div>
    </footer>
  );
}
