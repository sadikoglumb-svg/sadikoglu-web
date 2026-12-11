import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Building2, ArrowLeft, Home, Maximize2 } from "lucide-react";
import { asamaClass } from "@/lib/asama";
import { getGuncelProjeler, m2 } from "@/lib/projects";
import ProjeGaleri from "@/components/ProjeGaleri";


export async function generateStaticParams() {
  const projeler = getGuncelProjeler();
  return projeler.map((p) => ({ slug: p.id }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const proje = getGuncelProjeler().find((p) => p.id === params.slug);
  if (!proje) return {};
  const title = `${proje.ad}, ${proje.mahalle} | ${proje.asama} | Sadıkoğlu İnşaat`;
  const description = proje.aciklama;
  const url = `/projeler/guncel/${proje.id}`;
  const kapak = proje.fotograflar[0];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "website",
      images: kapak ? [{ url: kapak, alt: `${proje.ad}, ${proje.mahalle}` }] : undefined,
    },
  };
}

export default function ProjeDetayPage({ params }: { params: { slug: string } }) {
  const proje = getGuncelProjeler().find((p) => p.id === params.slug);
  if (!proje) notFound();

  const anaFotograf = proje.fotograflar[0] ?? null;
  const digerFotograflar = proje.fotograflar.slice(1);

  const specs = [
    { label: "Konum", value: `${proje.mahalle}, ${proje.ilce}` },
    { label: "İnşaat Aşaması", value: proje.asama },
    ...(proje.tahminiTeslim ? [{ label: "Teslim Tarihi", value: proje.tahminiTeslim }] : []),
    ...(proje.bagimsizBolum ? [{ label: "Bağımsız Bölüm", value: proje.bolumOzet ?? `${proje.bagimsizBolum} adet` }] : []),
    ...(proje.insaatM2 ? [{ label: "İnşaat Alanı", value: `${m2(proje.insaatM2)} m²` }] : []),
  ];

  return (
    <div className="bg-dark min-h-screen">

      {/* ── Breadcrumb ──────────────────────────────────── */}
      <div className="pt-8 pb-4 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 text-xs text-muted">
          <Link href="/" className="hover:text-gold transition-colors flex items-center gap-1">
            <Home size={11} /> Ana Sayfa
          </Link>
          <span>/</span>
          <Link href="/projeler" className="hover:text-gold transition-colors">
            Projelerimiz
          </Link>
          <span>/</span>
          <span className="text-offwhite/50 truncate max-w-[200px]">{proje.ad}</span>
        </div>
      </div>

      {/* ── HERO SPLIT ──────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-0 rounded-sm overflow-hidden border border-dark-border min-h-[520px]">

          {/* Sol: Ana Fotoğraf */}
          <div className="lg:col-span-3 relative bg-dark-border min-h-[280px] lg:min-h-0">
            {anaFotograf ? (
              <Image
                src={anaFotograf}
                alt={`${proje.ad}, ${proje.mahalle}`}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <Building2 size={64} className="text-muted/20" />
              </div>
            )}
          </div>

          {/* Sağ: Bilgi Paneli */}
          <div className="lg:col-span-2 bg-dark-mid flex flex-col p-8 lg:p-10 gap-5 border-l border-dark-border">

            {/* Aşama badge */}
            <div>
              <span className={`text-xs px-3 py-1 border rounded-full font-medium ${asamaClass(proje.asama)}`}>
                {proje.asama}
              </span>
            </div>

            {/* Proje Adı */}
            <div>
              <h1 className="text-2xl sm:text-3xl text-offwhite font-light leading-snug mb-3">
                {proje.ad}
              </h1>
              <div className="w-10 h-px bg-gold/50" />
            </div>

            {/* Konum + Teslim */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted text-sm">
                <MapPin size={13} className="text-gold shrink-0" />
                {proje.mahalle}, {proje.ilce}
              </div>
              {proje.tahminiTeslim && (
                <div className="flex items-center gap-2 text-muted text-sm">
                  <Clock size={13} className="text-gold shrink-0" />
                  Teslim Tarihi: <strong className="text-offwhite/80">{proje.tahminiTeslim}</strong>
                </div>
              )}
            </div>

            {/* Sayı kutuları */}
            {(proje.bagimsizBolum || proje.insaatM2) && (
              <div className="grid grid-cols-2 gap-3">
                {proje.bagimsizBolum && (
                  <div className="bg-dark border border-dark-border rounded-sm p-4">
                    <p className="text-2xl font-light text-offwhite">{proje.bagimsizBolum}</p>
                    <p className="text-muted text-xs mt-1 uppercase tracking-wide">Bağımsız Bölüm</p>
                  </div>
                )}
                {proje.insaatM2 && (
                  <div className="bg-dark border border-dark-border rounded-sm p-4">
                    <p className="text-2xl font-light text-offwhite">
                      {m2(proje.insaatM2)}
                    </p>
                    <p className="text-muted text-xs mt-1 uppercase tracking-wide">İnşaat m²</p>
                  </div>
                )}
              </div>
            )}

            {/* Açıklama */}
            {proje.aciklama && (
              <p className="text-muted text-sm leading-relaxed flex-1">
                {proje.aciklama}
              </p>
            )}

            {/* CTA */}
            <div className="space-y-2 pt-2">
              <a
                href={`https://wa.me/905337856161?text=Merhaba%2C%20${encodeURIComponent(proje.ad)}%20projesi%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full justify-center"
              >
                WhatsApp ile Yazın
              </a>
              <Link href="/#iletisim" className="btn-outline w-full justify-center">
                İletişim Formu
              </Link>
            </div>

            {/* Geri */}
            <Link
              href="/projeler"
              className="flex items-center gap-2 text-muted hover:text-gold text-sm transition-colors group pt-1"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              Tüm projeler
            </Link>
          </div>
        </div>
      </section>

      {/* ── ÖZELLİKLER ──────────────────────────────────── */}
      <section className="py-16 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <span className="section-label">Proje Detayları</span>
            <h2 className="section-title">Özellikler</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl">
            {specs.map(({ label, value }) => (
              <div key={label} className="flex items-start gap-4 py-4 border-b border-dark-border">
                <div className="w-1.5 h-1.5 rounded-full bg-gold mt-2 shrink-0" />
                <div>
                  <p className="text-muted text-xs uppercase tracking-wider mb-1">{label}</p>
                  <p className="text-offwhite font-medium">{value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEKNİK ÖZELLİKLER ───────────────────────────── */}
      {proje.teknikOzellikler && proje.teknikOzellikler.length > 0 && (
        <section className="py-16 border-t border-dark-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="section-label">İnşaat Kalitesi</span>
              <h2 className="section-title">Teknik Özellikler</h2>
              <div className="gold-divider" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {proje.teknikOzellikler.map((kategori) => (
                <div key={kategori.baslik} className="bg-dark-mid border border-dark-border rounded-sm p-6">
                  <h3 className="text-gold font-semibold text-sm uppercase tracking-wider mb-4">
                    {kategori.baslik}
                  </h3>
                  <ul className="space-y-2">
                    {kategori.maddeler.map((madde, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted">
                        <span className="w-1 h-1 rounded-full bg-gold/60 mt-2 shrink-0" />
                        {madde}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── GALERİ ───────────────────────────────────────── */}
      {digerFotograflar.length > 0 && (
        <section className="py-16 border-t border-dark-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="section-label">Galeri</span>
              <h2 className="section-title">Fotoğraflar</h2>
              <div className="gold-divider" />
            </div>
            <ProjeGaleri fotograflar={proje.fotograflar} ad={`${proje.ad}, ${proje.mahalle}`} />
          </div>
        </section>
      )}

      {/* ── KONUM ────────────────────────────────────────── */}
      {proje.koordinat && (
        <section className="py-16 border-t border-dark-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-10">
              <span className="section-label">Proje Konumu</span>
              <h2 className="section-title">Harita</h2>
              <div className="gold-divider" />
            </div>
            <div className="rounded-sm overflow-hidden border border-dark-border" style={{ height: "420px" }}>
              <iframe
                src={`https://maps.google.com/maps?q=${proje.koordinat.lat},${proje.koordinat.lng}&z=16&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            {proje.adres && (
              <p className="text-muted text-sm mt-4 flex items-center gap-1.5">
                <MapPin size={13} className="text-gold shrink-0" />
                {proje.adres}
              </p>
            )}
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="py-20 border-t border-dark-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label">Sıradaki Adım</span>
          <h2 className="text-3xl md:text-4xl text-offwhite font-light mb-4">
            Binanız için teklif alın
          </h2>
          <div className="w-10 h-px bg-gold/50 mx-auto mb-6" />
          <p className="text-muted mb-8 max-w-lg mx-auto text-sm leading-relaxed">
            Adresinizi ve ada/parsel bilginizi paylaşın, sizi arayalım.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/#iletisim" className="btn-primary">
              İletişim Formu
            </Link>
            <a
              href="https://wa.me/905337856161?text=Merhaba%2C%20arsam%20i%C3%A7in%20bilgi%20almak%20istiyorum."
              target="_blank"
              rel="noopener noreferrer"
              className="btn-ghost"
            >
              WhatsApp ile Yazın
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
