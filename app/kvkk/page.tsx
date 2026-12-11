import type { Metadata } from "next";
import { ADRES, EPOSTA, FIRMA, TELEFON } from "@/lib/projects";

// TASLAK: Yayına almadan önce Burak (gerekirse avukat) kontrol etmeli.
// Köşeli parantezli alanlar doldurulmadan yayına alınmamalı. Kontrol sonrası TASLAK = false yapın.
const TASLAK = true;

export const metadata: Metadata = {
  title: "KVKK Aydınlatma Metni | Sadıkoğlu İnşaat",
  description: "Sadıkoğlu İnşaat teklif formu üzerinden toplanan kişisel verilere ilişkin KVKK aydınlatma metni.",
  alternates: { canonical: "/kvkk" },
  robots: TASLAK ? { index: false, follow: false } : undefined,
};

export default function KvkkPage() {
  return (
    <div className="bg-white text-ink">
      <section className="bg-dark serit-alt">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 pt-16 pb-24">
          <div className="ust-baslik text-gold">6698 sayılı KVKK</div>
          <h1 className="mt-3 text-[34px] md:text-[48px] leading-tight font-light text-white">KVKK Aydınlatma Metni</h1>
        </div>
      </section>

      <article className="max-w-[900px] mx-auto px-4 sm:px-6 py-14 text-[16px] leading-[1.75] text-ink-soft space-y-6 [&_h2]:text-[22px] [&_h2]:font-normal [&_h2]:text-dark [&_h2]:pt-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1">
        {TASLAK && (
          <p className="bg-stone border border-stone-line px-4 py-3 text-sm text-dark">
            Taslak metin: hukuki kontrol tamamlanmadan yayına alınmamalıdır.
          </p>
        )}

        <h2>1. Veri sorumlusu</h2>
        <p>
          6698 sayılı Kişisel Verilerin Korunması Kanunu (&quot;KVKK&quot;) uyarınca kişisel verileriniz, veri sorumlusu
          sıfatıyla [TİCARİ UNVAN] (&quot;{FIRMA}&quot;) tarafından aşağıda açıklanan kapsamda işlenmektedir.
        </p>
        <p>
          Adres: {ADRES} · Telefon: {TELEFON} · E-posta: {EPOSTA}
          <br />
          [MERSİS NO / VERGİ NO]
        </p>

        <h2>2. İşlenen kişisel veriler</h2>
        <p>Web sitemizdeki teklif formu aracılığıyla şu verileri işliyoruz:</p>
        <ul>
          <li>Kimlik bilgisi: ad soyad</li>
          <li>İletişim bilgisi: telefon numarası</li>
          <li>Taşınmaz bilgisi: bina adresi veya ada/parsel bilgisi</li>
          <li>Formun mesaj alanına sizin yazdığınız diğer bilgiler</li>
        </ul>

        <h2>3. İşleme amaçları</h2>
        <ul>
          <li>Talebinize dönüş yapmak ve sizinle iletişime geçmek,</li>
          <li>Binanızın veya arsanızın imar durumunu incelemek ve kat karşılığı / kentsel dönüşüm teklifi hazırlamak,</li>
          <li>Teklif sürecine ilişkin kayıtları tutmak.</li>
        </ul>

        <h2>4. Hukuki sebep</h2>
        <p>
          Kişisel verileriniz, KVKK md. 5/2-c uyarınca bir sözleşmenin kurulması veya ifasıyla doğrudan ilgili olması
          (teklif talebiniz) ve KVKK md. 5/2-f uyarınca temel hak ve özgürlüklerinize zarar vermemek kaydıyla meşru
          menfaatimiz için işlenmektedir. Form üzerinden verdiğiniz onay, bu aydınlatma metnini okuduğunuzu gösterir.
          [AVUKAT KONTROLÜ: açık rıza gerekip gerekmediği]
        </p>

        <h2>5. Toplama yöntemi</h2>
        <p>Verileriniz, web sitemizdeki teklif formunu doldurmanız yoluyla elektronik ortamda toplanmaktadır.</p>

        <h2>6. Aktarım</h2>
        <p>
          Form gönderimleri, hizmet aldığımız form altyapısı sağlayıcısı Formspree (ABD) ve e-posta hizmet sağlayıcımız
          üzerinden tarafımıza iletilmektedir. Bu nedenle verileriniz, KVKK md. 9 kapsamında yurt dışına aktarılabilir.
          Verileriniz, bunun dışında yalnızca kanunen yetkili kamu kurum ve kuruluşlarına, yasal yükümlülüklerimiz
          kapsamında aktarılabilir. Verileriniz pazarlama amacıyla üçüncü kişilerle paylaşılmaz.
          [AVUKAT KONTROLÜ: yurt dışı aktarım dayanağı]
        </p>

        <h2>7. Saklama süresi</h2>
        <p>
          Verileriniz, işleme amacının gerektirdiği süre boyunca ve her halükarda [SAKLAMA SÜRESİ] süreyle saklanır;
          süre sonunda silinir, yok edilir veya anonim hale getirilir.
        </p>

        <h2>8. Haklarınız</h2>
        <p>KVKK md. 11 uyarınca, veri sorumlusuna başvurarak:</p>
        <ul>
          <li>Kişisel verilerinizin işlenip işlenmediğini öğrenme,</li>
          <li>İşlenmişse buna ilişkin bilgi talep etme,</li>
          <li>İşlenme amacını ve amacına uygun kullanılıp kullanılmadığını öğrenme,</li>
          <li>Yurt içinde veya yurt dışında aktarıldığı üçüncü kişileri bilme,</li>
          <li>Eksik veya yanlış işlenmişse düzeltilmesini isteme,</li>
          <li>KVKK md. 7&apos;deki şartlar çerçevesinde silinmesini veya yok edilmesini isteme,</li>
          <li>Düzeltme ve silme işlemlerinin aktarıldığı üçüncü kişilere bildirilmesini isteme,</li>
          <li>Münhasıran otomatik sistemlerle analiz edilmesi suretiyle aleyhinize bir sonucun ortaya çıkmasına itiraz etme,</li>
          <li>Kanuna aykırı işlenmesi sebebiyle zarara uğramanız halinde zararın giderilmesini talep etme</li>
        </ul>
        <p>haklarına sahipsiniz.</p>

        <h2>9. Başvuru</h2>
        <p>
          Haklarınıza ilişkin taleplerinizi, Veri Sorumlusuna Başvuru Usul ve Esasları Hakkında Tebliğ&apos;e uygun
          olarak yazılı şekilde {ADRES} adresine veya {EPOSTA} adresine iletebilirsiniz. Başvurunuz en geç 30 gün
          içinde ücretsiz olarak sonuçlandırılır.
        </p>

        <p className="text-sm text-ink-muted pt-4">Son güncelleme: [TARİH]</p>
      </article>
    </div>
  );
}
