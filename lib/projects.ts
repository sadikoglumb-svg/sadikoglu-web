import fs from "fs";
import path from "path";

export interface GuncelProje {
  id: string;
  ad: string;
  ilce: string;
  mahalle: string;
  adres?: string;
  ada?: string;
  parsel?: string;
  asama: string;
  tahminiTeslim: string;
  bagimsizBolum?: number;
  bolumOzet?: string;
  insaatM2?: number;
  aciklama: string;
  fotograflar: string[];
  koordinat: { lat: number; lng: number };
  teknikOzellikler?: { baslik: string; maddeler: string[] }[];
  yayinda: boolean;
}

export interface TamamlananProje {
  id: string;
  ad: string;
  adres: string;
  koordinat: { lat: number; lng: number };
  baslangicTarihi: string;
  iskanTarihi: string;
  bagimsizBolum: number;
  insaatM2: number;
  fotograflar: string[];
  isim?: string;
}

const dataDir = path.join(process.cwd(), "data");

export function getGuncelProjeler(): GuncelProje[] {
  const filePath = path.join(dataDir, "guncel-projeler.json");
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export function getTamamlananProjeler(): TamamlananProje[] {
  const filePath = path.join(dataDir, "tamamlanan-projeler.json");
  const data = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(data);
}

export function saveGuncelProjeler(projeler: GuncelProje[]) {
  const filePath = path.join(dataDir, "guncel-projeler.json");
  fs.writeFileSync(filePath, JSON.stringify(projeler, null, 2), "utf-8");
}

export function saveTamamlananProjeler(projeler: TamamlananProje[]) {
  const filePath = path.join(dataDir, "tamamlanan-projeler.json");
  fs.writeFileSync(filePath, JSON.stringify(projeler, null, 2), "utf-8");
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Veride kalan birleşik nokta (i̇) karakterlerini temizler
export function temizle(text: string): string {
  return (text || "").normalize("NFC").replace(/\u0307/g, "");
}

// Tamamlanan proje için görünen ad: "Dekay Apartmanı"
export function projeAdi(p: TamamlananProje): string {
  if (p.isim) return p.isim;
  const ad = temizle(p.ad);
  const m = ad.match(/([A-Za-zÇĞİÖŞÜçğıöşü]+)\s+Apt/);
  if (m) return `${m[1].charAt(0).toLocaleUpperCase("tr-TR")}${m[1].slice(1).toLocaleLowerCase("tr-TR")} Apartmanı`;
  return ad;
}

// "Fenerbahçe Mah., Kadıköy" -> "Fenerbahçe"
export function semt(p: TamamlananProje): string {
  return temizle(p.adres).split(/ Mah\.|,/)[0].trim();
}

export function m2(n?: number): string {
  if (!n) return "";
  return n.toLocaleString("tr-TR", { maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(n) ? 0 : 2 });
}

export const SITE_URL = "https://www.sadikoglu.com.tr";
export const FIRMA = "Sadıkoğlu İnşaat";
export const TELEFON = "0533 785 61 61";
export const EPOSTA = "info@sadikoglu.com.tr";
export const ADRES = "Feneryolu Mh. Bağdat Cd. No: 141/8, Kadıköy / İstanbul";
