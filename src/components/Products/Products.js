import React from "react";
import { Container, SectionHeader, Button } from "components/UI";
import ProductCatalog from "./ProductCatalog";
export default function Products() {
  return (
    <section className="section" id="products" aria-labelledby="products-title">
      <Container>
        <SectionHeader
          number="04"
          eyebrow="Manufaktur & Produk"
          id="products-title"
          title="Dibentuk untuk kebutuhan industri."
          description="Ducting dan komponen HVAC dari tangan pertama. Kenali material, fungsi, dan pilihan produk untuk proyek Anda."
          action={
            <Button to="/products" variant="link">
              Lihat Semua Produk
            </Button>
          }
        />
        <ProductCatalog featured />
      </Container>
    </section>
  );
}
