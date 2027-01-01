import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight, Download } from "lucide-react";
import Header from "components/Navbars/CustomNavbar";
import Footer from "components/Footers/Footer";
import ProductPage from "components/Products/ProductPage";
import { Container, Button } from "components/UI";
import { company } from "data/company";
import "assets/styles/pages.css";
export default function Product() {
  return (
    <>
      <Header />
      <main id="main-content">
        <section className="page-intro surface-dark">
          <Container>
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link to="/">Beranda</Link>
              <ChevronRight size={14} aria-hidden="true" />
              <span aria-current="page">Katalog Produk</span>
            </nav>
            <span className="eyebrow">Manufaktur & Komponen HVAC</span>
            <h1>
              Produk yang menunjang
              <br />
              performa sistem Anda.
            </h1>
            <p>
              Kenali ducting dan komponen HVAC kami. Telusuri material, fungsi,
              dan dokumentasi produk untuk menentukan kebutuhan proyek Anda.
            </p>
            <div className="page-intro-actions">
              <Button href={company.profilePDF} download variant="ghost">
                <Download aria-hidden="true" />
                Unduh Profil Perusahaan
              </Button>
              <span>PDF · 39,4 MiB</span>
            </div>
          </Container>
        </section>
        <ProductPage />
        <section className="catalog-help surface-muted">
          <Container>
            <div>
              <span className="eyebrow">Kebutuhan Spesifik</span>
              <h2>
                Temukan produk yang tepat
                <br />
                untuk proyek Anda.
              </h2>
              <p>
                Diskusikan kebutuhan ducting dan komponen HVAC bersama tim kami.
              </p>
            </div>
            <Button to="/#contact">Konsultasikan Kebutuhan Anda</Button>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
