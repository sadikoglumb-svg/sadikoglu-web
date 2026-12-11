import Image from "next/image";
import Link from "next/link";
import { getGuncelProjeler, getTamamlananProjeler, projeAdi, semt, ADRES, EPOSTA, FIRMA, SITE_URL, TELEFON } from "@/lib/projects";
import ContactForm from "@/components/ContactForm";

// Ana sayfadaki referans kartları (fotoğraflı projeler)
const REFERANS_SIRASI = [
  "fenerbahce-apt-81",   // Kale
  "fenerbahce-apt-69",   // Doğa Palas
  "goztepe-apt-80",      // Öymen
  "fenerbahce-apt-66",   // Dalyankoru
  "fenerbahce-apt-77",   // Emek
  "suadiye-apt-72",      // Dekay
];

const RAKAMLAR = [
  { deger: "90+", etiket: "Tamamlanan proje" },
  { deger: "250.000+ m²", etiket: "İnşaat alanı" },
  { deger: "1.500+", etiket: "Bağımsız bölüm" },
  { deger: "1965", etiket: "Kuruluş" },
];

const ADIMLAR = [
  {
    no: "01",
    baslik: "Önce binanızı inceliyoruz",
    metin: "Ada, parsel ve imar durumunu çıkarıyor, arsanızda nasıl bir bina yapılabileceğini gösteriyoruz.",
  },
  {
    no: "02",
    baslik: "Teklif ve paylaşım şeması",
    metin: "Daire dağılımını kat kat gösteren paylaşım şemasıyla yazılı teklifimizi sunuyoruz.",
  },
  {
    no: "03",
    baslik: "Ruhsattan iskana",
    metin: "Sözleşmeden sonra ruhsat, inşaat ve iskan işlerini biz yürütüyor, dairenizi anahtar teslim veriyoruz.",
  },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "GeneralContractor"],
  "@id": `${SITE_URL}/#firma`,
  name: FIRMA,
  description: "1965'ten bu yana Kadıköy'de kat karşılığı ve kentsel dönüşüm ile konut inşa ediyoruz.",
  url: SITE_URL,
  image: `${SITE_URL}/images/projeler/fenerbahce-apt-marti/foto-1.webp`,
  logo: `${SITE_URL}/logo.png`,
  telephone: "+90-533-785-61-61",
  email: EPOSTA,
  foundingDate: "1965",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Feneryolu Mh. Bağdat Cd. No: 141/8",
    addressLocality: "Kadıköy",
    addressRegion: "İstanbul",
    addressCountry: "TR",
  },
  geo: { "@type": "GeoCoordinates", latitude: 40.9719, longitude: 29.0563 },
  sameAs: ["https://instagram.com/sadikoglu1965"],
  areaServed: { "@type": "City", name: "Kadıköy, İstanbul" },
};

export default function AnaSayfa() {
  const guncel = getGuncelProjeler().filter((p) => p.yayinda);
  const tamamlanan = getTamamlananProjeler();
  const referanslar = REFERANS_SIRASI
    .map((id) => tamamlanan.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => !!p && p.fotograflar.length > 0);

  return (
    <div className="bg-white text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ── GİRİŞ ─────────────────────────────────────────── */}
      <section className="relative">
        <div className="relative h-[300px] sm:h-[420px] lg:h-[560px] bg-stone">
          <Image
            src="/images/projeler/fenerbahce-apt-marti/foto-1.webp"
            alt="Martı Konakları, Fenerbahçe"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_35%]"
          />
        </div>
        <div className="relative -mt-8 sm:-mt-16 w-full bg-dark serit-ust pt-16 md:pt-28 pb-14 md:pb-16">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-col gap-5">
            <div className="ust-baslik text-gold">Kadıköy · Kat karşılığı · Kentsel dönüşüm</div>
            <h1 className="text-[38px] leading-[1.1] md:text-[64px] md:leading-[1.08] font-light text-white max-w-[900px]">
              1965&apos;ten bu yana Kadıköy&apos;de konut inşa ediyoruz.
            </h1>
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#D5D8E3] max-w-[640px]">
              Fenerbahçe, Feneryolu, Göztepe, Suadiye ve Bostancı&apos;da 90+ bina teslim ettik. Binanızı birlikte inceleyelim.
            </p>
            <div className="flex flex-wrap gap-3 mt-2">
              <Link href="#iletisim" className="btn-primary text-base">Teklif İste</Link>
              <Link href="#projeler" className="btn-outline text-base">Projeleri İncele</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── RAKAM ŞERİDİ ──────────────────────────────────── */}
      <section className="bg-dark border-t border-dark-mid">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-10 pb-14 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {RAKAMLAR.map((r) => (
            <div key={r.etiket}>
              <div className="text-[26px] sm:text-[40px] lg:text-[48px] leading-tight text-white font-light">{r.deger}</div>
              <div className="ust-baslik text-gold mt-1.5">{r.etiket}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── GÜNCEL PROJELER ───────────────────────────────── */}
      <section id="projeler" className="scroll-mt-20 max-w-[1200px] mx-auto px-4 sm:px-6 pt-24 md:pt-28 pb-20 md:pb-24">
        <div className="ust-baslik text-dark-mid">Devam eden projelerimiz</div>
        <h2 className="mt-3 text-3xl md:text-[44px] font-light text-dark">Güncel Projelerimiz</h2>
        <div className="w-12 h-[3px] bg-gold mt-5 mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {guncel.map((p) => {
            const bilgi = [
              `${p.mahalle}, ${p.ilce}`,
              p.bolumOzet ?? (p.bagimsizBolum ? `${p.bagimsizBolum} bağımsız bölüm` : null),
              p.tahminiTeslim ? `Teslim ${p.tahminiTeslim}` : null,
            ].filter(Boolean).join(" · ");
            return (
              <Link key={p.id} href={`/projeler/guncel/${p.id}`} className="group block">
                <div className="relative aspect-[4/5] overflow-hidden bg-stone">
                  {p.fotograflar[0] && (
                    <Image
                      src={p.fotograflar[0]}
                      alt={`${p.ad}, ${p.mahalle}`}
                      fill
                      sizes="(min-width:1024px) 280px, (min-width:640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                  <span className={`absolute left-4 top-4 ust-baslik !text-[11px] px-2.5 py-1.5 rounded-sm ${p.asama === "Oturum başladı" ? "bg-white text-dark" : "bg-gold text-dark"}`}>
                    {p.asama}
                  </span>
                </div>
                <h3 className="mt-4 mb-1 text-[22px] font-normal text-dark group-hover:text-dark-mid">{p.ad}</h3>
                <p className="text-[15px] text-ink-muted">{bilgi}</p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* ── ÜÇ ADIM ───────────────────────────────────────── */}
      <section id="kat-karsiligi" className="scroll-mt-20 bg-stone">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 md:py-24">
          <div className="ust-baslik text-dark-mid">Kat karşılığı süreci</div>
          <h2 className="mt-3 text-3xl md:text-[44px] font-light text-dark">Üç adımda yeni binanız</h2>
          <div className="w-12 h-[3px] bg-gold mt-5 mb-12" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADIMLAR.map((a) => (
              <div key={a.no} className="bg-white border border-stone-card px-7 py-9 md:px-8">
                <div className="text-[56px] leading-none text-gold font-light">{a.no}</div>
                <h3 className="mt-6 mb-2.5 text-[22px] font-normal text-dark">{a.baslik}</h3>
                <p className="text-base leading-relaxed text-ink-soft">{a.metin}</p>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="#iletisim" className="btn-navy text-base">Binam için teklif iste</Link>
          </div>
        </div>
      </section>

      {/* ── REFERANSLAR ───────────────────────────────────── */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-20 md:py-24">
        <div className="ust-baslik text-dark-mid">Tamamlanan projelerimiz</div>
        <h2 className="mt-3 text-3xl md:text-[44px] font-light text-dark">Referanslarımız</h2>
        <div className="w-12 h-[3px] bg-gold mt-5 mb-12" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {referanslar.map((p) => (
            <Link key={p.id} href={`/projeler/tamamlanan/${p.id}`} className="group block">
              <div className="relative aspect-[3/2] overflow-hidden bg-stone">
                <Image
                  src={p.fotograflar[0]}
                  alt={`${projeAdi(p)}, ${semt(p)}`}
                  fill
                  loading="lazy"
                  sizes="(min-width:1024px) 380px, (min-width:640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pt-3.5 pb-3 border-b-2 border-dark text-[17px] text-dark">
                {projeAdi(p)} <span className="text-ink-muted">· {semt(p)} · {p.iskanTarihi.split("-")[0]}</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <Link href="/projeler" className="btn-navy-outline text-base">Tüm projeleri gör</Link>
        </div>
      </section>

      {/* ── İLETİŞİM ──────────────────────────────────────── */}
      <section id="iletisim" className="scroll-mt-20 bg-dark serit-ust">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-28 md:pt-36 pb-20 md:pb-24 flex flex-wrap gap-14">
          <div className="flex-[1_1_360px] min-w-0 text-white">
            <div className="ust-baslik text-gold">İletişim</div>
            <h2 className="mt-3 mb-5 text-3xl md:text-[44px] leading-tight font-light">Binanız için teklif alın</h2>
            <p className="mb-8 text-[17px] leading-relaxed text-[#D5D8E3]">
              Adresinizi ve ada/parsel bilginizi paylaşın, sizi arayalım.
            </p>
            <div className="flex flex-col gap-3.5 text-base">
              <a href="tel:+905337856161" className="hover:text-gold">{TELEFON}</a>
              <a href={`mailto:${EPOSTA}`} className="hover:text-gold">{EPOSTA}</a>
              <div>{ADRES}</div>
            </div>
          </div>
          <div className="flex-[1_1_440px] min-w-0 bg-white p-6 sm:p-9">
            <ContactForm />
          </div>
        </div>
      </section>
    </div>
  );
}
