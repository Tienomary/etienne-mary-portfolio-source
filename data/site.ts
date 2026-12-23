export const siteBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://etiennemary.fr";

export function sitePath(path: string) {
  if (path === "/") return `${siteBasePath}/`;
  return `${siteBasePath}/${path.replace(/^\/+|\/+$/g, "")}/`;
}

export const email = "etienne.mary@outlook.fr";
export const profiles = [
  ["LinkedIn", "https://www.linkedin.com/in/etienne-mary-b93572171/"],
  ["Malt", "https://www.malt.fr/profile/etiennemary1"],
] as const;
