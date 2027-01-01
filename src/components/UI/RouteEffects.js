import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

export default function RouteEffects() {
  const { pathname, hash, key } = useLocation();
  useLayoutEffect(() => {
    const names = {
      "/": "Ducting, HVAC & MEP",
      "/profile": "Profil Perusahaan",
      "/products": "Katalog Produk Ducting & HVAC",
    };
    document.title = `${names[pathname] || names["/"]} | PT. Tanjung Karya Jaya`;
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView({ behavior: "auto", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash, key]);
  return null;
}
