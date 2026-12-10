import type { MetadataRoute } from "next";
import { SITE } from "@/src/data/site";

// O site tem uma única página pública. As seções (#servicos, #orcamento…)
// são âncoras da mesma URL e não entram no sitemap.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${SITE.url}/`,
      lastModified: new Date(SITE.seo.lastModified),
    },
  ];
}
