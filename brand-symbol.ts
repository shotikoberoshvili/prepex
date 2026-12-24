// New-brand sun symbol — referenced from the Wix Media CDN (single source of truth,
// so a brand update needs no badge rebuild). Same URL as NEW_BRAND_SYMBOL_PNG_SRC in
// src/constants/brandAssets.ts; duplicated as a literal because this standalone
// esbuild bundle can't resolve the app's `@/` alias — keep the two in sync.
export const NEW_BRAND_SYMBOL_PNG_SRC = 'https://media.base44.com/images/public/builder-assets/symbol-orange.png';
