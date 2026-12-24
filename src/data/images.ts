import type { CSSProperties } from "react";

/**
 * Every image the site shows is listed here. Change a path here, not in a page or stylesheet.
 *
 * Photos live in public/ in three formats (AVIF, WebP, JPEG). The stylesheet
 * reads them through the CSS variables below (--img-hero, --img-hero-jpg, ...).
 *
 * The logo is one drawing, src/app/icon.svg. After changing it, run `npm run icons`
 * to rebuild favicon.ico and apple-icon.png.
 */
const photo = (name: string) => ({
  avif: `/${name}.avif`,
  webp: `/${name}.webp`,
  jpg: `/${name}.jpg`,
});

export const photos = {
  hero: photo("hero_bg"),
  about: photo("about_image"),
  agritech: photo("agritech_preview"),
};

export const logo = "/icon.svg";

export const photoVariables = Object.fromEntries(
  Object.entries(photos).flatMap(([key, { avif, webp, jpg }]) => [
    [`--img-${key}-jpg`, `url("${jpg}")`],
    [
      `--img-${key}`,
      `image-set(url("${avif}") type("image/avif"), url("${webp}") type("image/webp"), url("${jpg}") type("image/jpeg"))`,
    ],
  ]),
) as CSSProperties;
