import type { Language } from "../types";

export function getRoute(): { language: Language; page: string } {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  const language: Language = path === "/sw" || path.startsWith("/sw/") ? "sw" : "en";
  const page = language === "sw" ? path.replace(/^\/sw/, "") || "/" : path || "/";
  return { language, page };
}

export function navigate(path: string): void {
  history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function preserveLanguageSwitch(language: Language): void {
  const path = window.location.pathname.replace(/^\/sw/, "") || "/";
  navigate(language === "sw" ? `/sw${path === "/" ? "/" : path}` : path);
}
