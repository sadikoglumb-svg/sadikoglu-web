import { MetadataRoute } from "next";
import { getGuncelProjeler, getTamamlananProjeler, SITE_URL } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const simdi = new Date();
  const guncel = getGuncelProjeler()
    .filter((p) => p.yayinda)
    .map((p) => ({
      url: `${SITE_URL}/projeler/guncel/${p.id}`,
      lastModified: simdi,
      changeFrequency: "monthly" as const,
      priority: 0.85,
    }));
  const tamamlanan = getTamamlananProjeler().map((p) => ({
    url: `${SITE_URL}/projeler/tamamlanan/${p.id}`,
    lastModified: simdi,
    changeFrequency: "yearly" as const,
    priority: p.fotograflar.length > 0 ? 0.6 : 0.4,
  }));

  return [
    { url: SITE_URL, lastModified: simdi, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE_URL}/projeler`, lastModified: simdi, changeFrequency: "weekly", priority: 0.9 },
    ...guncel,
    ...tamamlanan,
    { url: `${SITE_URL}/hakkimizda`, lastModified: simdi, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/iletisim`, lastModified: simdi, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/kvkk`, lastModified: simdi, changeFrequency: "yearly", priority: 0.2 },
  ];
}
