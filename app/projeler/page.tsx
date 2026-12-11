import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getGuncelProjeler, getTamamlananProjeler, projeAdi, semt, m2 } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Projelerimiz | 90+ tamamlanan proje | Sadıkoğlu İnşaat",
  description:
    "Sadıkoğlu İnşaat'ın Kadıköy'de devam eden projeleri ve 1965'ten bu yana Fenerbahçe, Feneryolu, Göztepe, Suadiye ve Bostancı'da teslim ettiği 90+ bina.",
  alternates: { canonical: "/projeler" },
  openGraph: {
    title: "Projelerimiz | Sadıkoğlu İnşaat",
    description: "Kadıköy'de devam eden projelerimiz ve 90+ tamamlanan proje.",
    url: "/projeler",
    images: [{ url: "/images/projeler/fenerbahce-apt-81/kale-cephe.webp", alt: "Kale Apartmanı, Fenerbahçe" }],
  },
};

const yil = (t: string) => (t ? t.split("-")[0] : "");

export default function ProjelerPage() {
  const guncel = getGuncelProjeler().filter((p) => p.yayinda);
  const tamamlanan = getTamamlananProjeler().sort((a, b) =>
    (b.iskanTarihi || "0000").localeCompare(a.iskanTarihi || "0000")
  );
  const fotografli = tamamlanan.filter((p) => p.fotograflar.length > 0);
  const metin = tamamlanan.filter((p) => p.fotograflar.length === 0);

  return (
    <div className="bg-white text-ink">
      <section className="bg-dark serit-alt">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-16 md:pt-20 pb-24 md:pb-28">
          <div className="ust-baslik text-gold">1965&apos;ten bu yana</div>
          <h1 className="mt-3 text-[38px] md:text-[56px] leading-tight font-light text-white">Projelerimiz</h1>
          <p className="mt-4 text-[17px] text-[#D5D8E3] max-w-[640px]">
            Kadıköy&apos;de devam eden projelerimiz ve 90+ tamamlanan bina.
          </p>
        </div>
      </section>

      {/* Güncel */}
      <section id="guncel" className="scroll-mt-20 max-w-[1200px] mx-auto px-4 sm:px-6 py-16 md:py-20">
        <div className="ust-baslik text-dark-mid">Devam eden projelerimiz</div>
        <h2 className="mt-3 text-3xl md:text-[44px] font-light text-dark">Güncel Projelerimiz</h2>
        <div className="w-12 h-[3px] bg-gold mt-5 mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guncel.map((p, i) => (
            <Link key={p.id} href={`/projeler/guncel/${p.id}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                {p.fotograflar[0] && (
                  <Image
                    src={p.fotograflar[0]}
                    alt={`${p.ad}, ${p.mahalle}`}
                    fill
                    priority={i < 2}
                    sizes="(min-width:1024px) 280px, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}
                <span className={`absolute left-4 top-4 ust-baslik !text-[11px] px-2.5 py-1.5 rounded-sm ${p.asama === "Oturum başladı" ? "bg-white text-dark" : "bg-gold text-dark"}`}>
                  {p.asama}
                </span>
              </div>
              <h3 className="mt-4 mb-1 text-[22px] font-normal text-dark">{p.ad}</h3>
              <p className="text-[15px] text-ink-muted">
                {[`${p.mahalle}, ${p.ilce}`, p.bolumOzet ?? (p.bagimsizBolum ? `${p.bagimsizBolum} bağımsız bölüm` : null), p.tahminiTeslim ? `Teslim ${p.tahminiTeslim}` : null].filter(Boolean).join(" · ")}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Referanslar: fotoğraflı */}
      <section id="tamamlanan" className="scroll-mt-20 bg-stone">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 md:py-20">
          <div className="ust-baslik text-dark-mid">Tamamlanan projelerimiz</div>
          <h2 className="mt-3 text-3xl md:text-[44px] font-light text-dark">Referanslarımız</h2>
          <div className="w-12 h-[3px] bg-gold mt-5 mb-12" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {fotografli.map((p) => (
              <Link key={p.id} href={`/projeler/tamamlanan/${p.id}`} className="group block bg-white">
                <div className="relative aspect-[3/2] overflow-hidden">
                  <Image
                    src={p.fotograflar[0]}
                    alt={`${projeAdi(p)}, ${semt(p)}`}
                    fill
                    loading="lazy"
                    sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="px-4 py-3.5 border-b-2 border-dark">
                  <div className="text-[17px] text-dark">{projeAdi(p)} <span className="text-ink-muted">· {semt(p)}</span></div>
                  <div className="text-sm text-ink-muted mt-0.5">
                    {[yil(p.iskanTarihi), `${m2(p.insaatM2)} m²`, `${p.bagimsizBolum} bağımsız bölüm`].filter(Boolean).join(" · ")}
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Fotoğrafı olmayanlar: metin satırı */}
          <h3 className="mt-16 mb-4 text-[22px] font-normal text-dark">Diğer tamamlanan projeler</h3>
          <div className="bg-white border border-stone-card divide-y divide-stone-card">
            {metin.map((p) => (
              <Link
                key={p.id}
                href={`/projeler/tamamlanan/${p.id}`}
                className="grid grid-cols-[3.5rem_1fr] sm:grid-cols-[4rem_1fr_9rem_7rem_10rem] gap-x-4 gap-y-0.5 px-4 py-3 text-[15px] hover:bg-stone"
              >
                <span className="text-ink-muted tabular-nums">{yil(p.iskanTarihi)}</span>
                <span className="text-dark">{projeAdi(p)}</span>
                <span className="col-start-2 sm:col-start-auto text-ink-muted">{semt(p)}</span>
                <span className="col-start-2 sm:col-start-auto text-ink-muted sm:text-right tabular-nums">{m2(p.insaatM2)} m²</span>
                <span className="col-start-2 sm:col-start-auto text-ink-muted sm:text-right tabular-nums">{p.bagimsizBolum === 1 ? "1 villa" : `${p.bagimsizBolum} bağımsız bölüm`}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 md:py-20 text-center">
        <h2 className="text-3xl md:text-[40px] font-light text-dark">Binanız için teklif alın</h2>
        <p className="mt-3 mb-8 text-ink-soft">Adresinizi ve ada/parsel bilginizi paylaşın, sizi arayalım.</p>
        <Link href="/#iletisim" className="btn-primary text-base">Teklif İste</Link>
      </section>
    </div>
  );
}
