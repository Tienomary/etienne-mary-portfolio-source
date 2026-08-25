export const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function sitePath(path: string) {
  if (path === "/") return `${siteBasePath}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${siteBasePath}${normalized.replace(/\/+$/, "")}/`;
}
