// Durum etiketi renkleri (lacivert/altın tasarım)
export const ASAMA_OPTIONS = [
  "Ruhsat aşamasında",
  "Temel Aşaması",
  "Kaba İnşaat",
  "İnce İşler",
  "Bitmek Üzere",
  "İskan Aşamasında",
  "Oturum başladı",
];

export function asamaClass(asama: string): string {
  if (asama === "Oturum başladı") return "bg-white text-dark border-white";
  return "bg-gold text-dark border-gold";
}
