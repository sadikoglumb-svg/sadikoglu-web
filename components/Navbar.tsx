"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const LINKLER = [
  { href: "/projeler", label: "Projelerimiz" },
  { href: "/#kat-karsiligi", label: "Kat Karşılığı" },
  { href: "/#iletisim", label: "İletişim" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-dark border-b border-dark-mid">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center" aria-label="Sadıkoğlu İnşaat ana sayfa">
            <Image
              src="/logo-light.png"
              alt="Sadıkoğlu İnşaat"
              width={160}
              height={44}
              className="object-contain h-11 w-auto"
              priority
            />
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {LINKLER.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="text-white hover:text-gold transition-colors text-[15px] font-normal"
              >
                {label}
              </Link>
            ))}
            <Link href="/#iletisim" className="bg-gold hover:bg-gold-light text-dark font-medium text-[15px] px-5 py-3 rounded-sm transition-colors">
              Teklif İste
            </Link>
          </div>

          <button
            className="md:hidden text-white p-2 -mr-2"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Menüyü kapat" : "Menüyü aç"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-dark border-t border-dark-mid">
          <div className="px-4 py-4 space-y-1">
            {LINKLER.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="block text-white hover:text-gold py-3 px-2 text-base"
                onClick={() => setIsOpen(false)}
              >
                {label}
              </Link>
            ))}
            <div className="pt-3">
              <Link
                href="/#iletisim"
                className="block bg-gold text-dark font-medium text-base px-4 py-3 text-center rounded-sm"
                onClick={() => setIsOpen(false)}
              >
                Teklif İste
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
