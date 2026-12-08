// Internal links go through this so they keep working when the site is served
// from a sub-path (https://<user>.github.io/zofka/) as well as from a domain root.
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}
