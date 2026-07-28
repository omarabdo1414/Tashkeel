import 'server-only';

const DEVELOPMENT_STRAPI_URL = 'http://localhost:1337';

/** Returns the configured Strapi origin, with a local fallback only outside production. */
export function getStrapiBaseUrl(): string | undefined {
  const configuredUrl = process.env.STRAPI_URL ?? process.env.NEXT_PUBLIC_STRAPI_URL;
  const normalizedUrl = configuredUrl?.trim();

  if (normalizedUrl) return normalizedUrl;
  return process.env.NODE_ENV === 'production' ? undefined : DEVELOPMENT_STRAPI_URL;
}