import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import seo from "@/seo/routes.json";

export interface SeoProps {
  title?: string;
  description?: string;
  noindex?: boolean;
}

const upsert = (selector: string, tag: "meta" | "link", attrs: Record<string, string>) => {
  let el = document.head.querySelector(selector);
  if (!el) { el = document.createElement(tag); document.head.appendChild(el); }
  Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
};

const ensureMeta = (key: "name" | "property", id: string, content: string) =>
  upsert(`meta[${key}="${id}"]`, "meta", { [key]: id, content });

const known = seo.routes as Record<string, { title: string; description: string }>;
const PRIVATE = /^\/(dashboard|testimonials|collect|widgets|case-studies|social-posts|analytics|settings|upgrade|login|signup|forgot-password|reset-password|approve|decline|embed)\/?$|^\/(collect|approve|decline|embed)\//;

const applySeo = ({ title, description, noindex }: SeoProps, pathname: string) => {
  const route = known[pathname] ?? known["/"];
  const t = title ?? known[pathname]?.title ?? "KudoSpot";
  const d = description ?? route.description;
  const url = seo.origin + (pathname === "/" ? "/" : pathname.replace(/\/$/, ""));

  document.title = t;
  ensureMeta("name", "description", d);
  ensureMeta("name", "robots", noindex ? "noindex, nofollow" : "index, follow");
  ensureMeta("property", "og:title", t);
  ensureMeta("property", "og:description", d);
  ensureMeta("property", "og:url", url);
  ensureMeta("name", "twitter:title", t);
  ensureMeta("name", "twitter:description", d);
  upsert('link[rel="canonical"]', "link", { rel: "canonical", href: url });
};

/** Mounted once: sets sensible tags for every route. */
export const RouteSeo = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    applySeo({ noindex: PRIVATE.test(pathname) }, pathname);
  }, [pathname]);
  return null;
};

/** Page-level override for data-driven public pages. */
export const Seo = ({ title, description, noindex }: SeoProps) => {
  const { pathname } = useLocation();
  useEffect(() => {
    applySeo({ title, description, noindex }, pathname);
  }, [title, description, noindex, pathname]);
  return null;
};
