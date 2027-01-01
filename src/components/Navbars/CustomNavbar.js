import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Container, Button } from "components/UI";
import Modal from "components/UI/Modal";
import logo from "assets/img/logo-tkj.png";
import "assets/styles/shell.css";

const links = [
  { to: "/", label: "Beranda", section: "home" },
  { to: "/profile", label: "Tentang Kami", section: "about" },
  { to: "/#services", label: "Layanan", section: "services" },
  { to: "/products", label: "Produk", section: "products" },
  { to: "/#gallery", label: "Proyek", section: "gallery" },
];
export default function Header() {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(() => window.scrollY > 32);
  const [menuOpen, setMenuOpen] = useState(false);
  const [section, setSection] = useState("home");
  const solid = scrolled || location.pathname !== "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const media = window.matchMedia("(min-width: 1001px)");
    const onResize = () => {
      if (media.matches) setMenuOpen(false);
    };
    media.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      media.removeEventListener("change", onResize);
    };
  }, []);
  useEffect(() => {
    setMenuOpen(false);
    if (location.pathname !== "/") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setSection(entry.target.id);
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    ["home", "about", "services", "products", "gallery", "contact"].forEach(
      (id) => {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
      },
    );
    return () => observer.disconnect();
  }, [location.pathname, location.key]);
  function active(item) {
    if (location.pathname === "/") return section === item.section;
    return location.pathname === item.to;
  }
  const renderLinks = () =>
    links.map((item) => (
      <Link
        key={item.label}
        to={item.to}
        className={active(item) ? "nav-link is-active" : "nav-link"}
        aria-current={
          active(item)
            ? location.pathname === "/"
              ? "location"
              : "page"
            : undefined
        }
        onClick={() => setMenuOpen(false)}
      >
        {item.label}
      </Link>
    ));

  return (
    <>
      <a className="skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      <header
        className={"site-header " + (solid ? "is-solid" : "is-transparent")}
      >
        <Container className="header-inner">
          <Link
            to="/"
            className="brand-lockup"
            aria-label="PT. Tanjung Karya Jaya — Beranda"
          >
            <span className="brand-mark">
              <img src={logo} alt="" width="52" height="52" />
            </span>
            <span className="brand-name">
              PT. Tanjung Karya Jaya<span>ENGINEERING & MANUFACTURING</span>
            </span>
          </Link>
          <nav className="desktop-nav" aria-label="Navigasi utama">
            {renderLinks()}
          </nav>
          <Button to="/#contact" className="header-cta">
            <Phone size={16} aria-hidden="true" />
            Hubungi Kami
          </Button>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Buka menu navigasi"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-navigation" : undefined}
          >
            <Menu size={24} />
          </button>
        </Container>
      </header>
      {menuOpen && (
        <Modal
          labelledBy="mobile-menu-title"
          onClose={() => setMenuOpen(false)}
          className="mobile-drawer"
        >
          <div className="modal-top">
            <h2 id="mobile-menu-title">Navigasi</h2>
            <button
              className="icon-button"
              onClick={() => setMenuOpen(false)}
              aria-label="Tutup menu navigasi"
            >
              <X size={22} />
            </button>
          </div>
          <nav
            id="mobile-navigation"
            className="mobile-nav"
            aria-label="Navigasi seluler"
          >
            {renderLinks()}
            <Button to="/#contact" onClick={() => setMenuOpen(false)}>
              Hubungi Kami
            </Button>
          </nav>
          <div className="drawer-note">
            <span className="eyebrow">Sejak 2019</span>
            <p>Inovasi untuk Lingkungan Optimal.</p>
            <span>Bekasi, Jawa Barat</span>
          </div>
        </Modal>
      )}
    </>
  );
}
