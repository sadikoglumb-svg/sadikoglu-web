import Link from "next/link";
import { ADRES, EPOSTA, FIRMA, TELEFON } from "@/lib/projects";

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-dark-mid">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-24 lg:pb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 text-sm text-muted">
        <div className="space-y-1">
          <div className="text-white">© {new Date().getFullYear()} {FIRMA}</div>
          <div>
            <a href="tel:+905337856161" className="hover:text-gold">{TELEFON}</a>
            {" · "}
            <a href={`mailto:${EPOSTA}`} className="hover:text-gold">{EPOSTA}</a>
          </div>
          <div>{ADRES}</div>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 lg:mr-36">
          <Link href="/projeler" className="hover:text-gold">Projelerimiz</Link>
          <Link href="/hakkimizda" className="hover:text-gold">Hakkımızda</Link>
          <Link href="/kvkk" className="hover:text-gold">KVKK Aydınlatma Metni</Link>
          <a href="https://instagram.com/sadikoglu1965" target="_blank" rel="noopener noreferrer" className="hover:text-gold">
            Instagram @sadikoglu1965
          </a>
        </div>
      </div>
    </footer>
  );
}
