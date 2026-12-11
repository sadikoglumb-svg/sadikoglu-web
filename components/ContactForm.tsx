"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm, ValidationError } from "@formspree/react";

export default function ContactForm() {
  const [state, handleSubmit] = useForm("xgakkqja");
  const [onay, setOnay] = useState(false);
  const [onayUyari, setOnayUyari] = useState(false);

  const inputClass =
    "w-full font-light text-base text-ink px-3.5 py-3 border border-stone-line rounded-sm bg-white focus:outline-none focus:border-dark";
  const labelClass = "flex flex-col gap-1.5 text-sm font-medium text-dark";

  if (state.succeeded) {
    return (
      <div className="py-12 text-center text-dark">
        <h3 className="text-2xl font-normal mb-2">Talebiniz alındı</h3>
        <p className="text-ink-soft">En kısa sürede sizi arayacağız.</p>
      </div>
    );
  }

  const gonder = (e: React.FormEvent<HTMLFormElement>) => {
    if (!onay) {
      e.preventDefault();
      setOnayUyari(true);
      return;
    }
    handleSubmit(e);
  };

  return (
    <form onSubmit={gonder} className="flex flex-col gap-[18px]" noValidate={false}>
      <input type="hidden" name="_subject" value="Web sitesi teklif talebi" />
      <label className={labelClass}>
        Ad soyad
        <input type="text" name="ad" required autoComplete="name" className={inputClass} />
        <ValidationError field="ad" errors={state.errors} className="text-red-600 text-xs" />
      </label>
      <label className={labelClass}>
        Telefon
        <input type="tel" name="telefon" required autoComplete="tel" inputMode="tel" className={inputClass} />
        <ValidationError field="telefon" errors={state.errors} className="text-red-600 text-xs" />
      </label>
      <label className={labelClass}>
        Bina adresi veya ada/parsel
        <input type="text" name="bina" required className={inputClass} />
        <ValidationError field="bina" errors={state.errors} className="text-red-600 text-xs" />
      </label>
      <label className={labelClass}>
        <span>Mesaj <span className="font-light text-ink-muted">(isteğe bağlı)</span></span>
        <textarea name="mesaj" rows={3} className={`${inputClass} resize-y`} />
      </label>
      <label className="flex gap-2.5 items-start text-sm leading-normal text-ink-soft">
        <input
          type="checkbox"
          name="kvkk_onay"
          value="Onaylandı"
          required
          checked={onay}
          onChange={(e) => { setOnay(e.target.checked); setOnayUyari(false); }}
          className="mt-[3px] w-[18px] h-[18px] shrink-0 accent-dark"
        />
        <span>
          <Link href="/kvkk" target="_blank" className="underline text-dark hover:text-dark-mid">KVKK Aydınlatma Metni</Link>
          &apos;ni okudum, bilgilerimin bu talep için işlenmesini kabul ediyorum.
        </span>
      </label>
      {onayUyari && (
        <p className="text-red-600 text-sm -mt-2">Talebinizi gönderebilmek için KVKK onay kutusunu işaretleyin.</p>
      )}
      {state.errors && (
        <p className="text-red-600 text-sm">Bir hata oluştu. Lütfen tekrar deneyin veya bizi arayın.</p>
      )}
      <button
        type="submit"
        disabled={state.submitting || !onay}
        className="bg-gold hover:bg-gold-light text-dark px-6 py-4 rounded-sm font-medium text-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {state.submitting ? "Gönderiliyor..." : "Teklif İste"}
      </button>
    </form>
  );
}
