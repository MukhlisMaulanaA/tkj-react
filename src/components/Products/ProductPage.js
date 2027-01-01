import React from "react";
import { Container, SectionHeader } from "components/UI";
import ProductCatalog from "./ProductCatalog";
export default function ProductPage() {
  return (
    <section className="section" id="products" aria-labelledby="catalog-title">
      <Container>
        <SectionHeader
          number="01"
          eyebrow="Katalog Produk"
          id="catalog-title"
          title="Ducting & komponen HVAC."
          description="Sembilan pilihan produk. Buka detail untuk melihat deskripsi lengkap dan dokumentasi setiap produk."
        />
        <ProductCatalog />
      </Container>
    </section>
  );
}
