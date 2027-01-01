import React, { useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { products } from "data/products";
import { whatsappFor } from "data/company";
import { Badge, Button } from "components/UI";
import Modal from "components/UI/Modal";
import "assets/styles/products.css";

export default function ProductCatalog({ featured = false }) {
  const [selected, setSelected] = useState(null);
  const [image, setImage] = useState(0);
  const records = featured ? products.slice(0, 3) : products;
  const close = () => {
    setSelected(null);
    setImage(0);
  };
  const move = (offset) =>
    setImage(
      (current) =>
        (current + offset + selected.images.length) % selected.images.length,
    );
  function keyboard(event) {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      move(1);
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      move(-1);
    }
  }
  return (
    <>
      <div className="product-grid">
        {records.map((product) => (
          <article className="product-card" key={product.id}>
            <button
              className="product-media"
              onClick={() => {
                setSelected(product);
                setImage(0);
              }}
              aria-label={"Lihat detail " + product.name}
            >
              <img
                src={product.images[0]}
                alt={product.name}
                loading="lazy"
                decoding="async"
                width="640"
                height="480"
              />
              <span className="product-media-icon">
                <ArrowUpRight size={21} aria-hidden="true" />
              </span>
            </button>
            <div className="product-info">
              <span className="product-category">{product.category}</span>
              <h3>{product.name}</h3>
              <p>{product.shortDescription}</p>
              <button
                className="product-action"
                onClick={() => {
                  setSelected(product);
                  setImage(0);
                }}
                aria-label={"Lihat detail " + product.name}
              >
                Lihat Detail
                <ArrowUpRight size={18} aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
      {selected && (
        <Modal
          labelledBy="product-dialog-title"
          onClose={close}
          className="product-dialog"
          onKeyDown={keyboard}
        >
          <div className="modal-top">
            <div>
              <span className="product-category">{selected.category}</span>
              <h2 id="product-dialog-title">{selected.name}</h2>
            </div>
            <button
              onClick={close}
              className="icon-button"
              aria-label="Tutup detail produk"
            >
              <X size={22} />
            </button>
          </div>
          <div className="product-dialog-content">
            <div>
              <div className="product-dialog-image">
                <img
                  src={selected.images[image]}
                  alt={selected.name + " — tampilan " + (image + 1)}
                  width="800"
                  height="600"
                />
              </div>
              <div className="media-controls">
                <button
                  className="icon-button"
                  onClick={() => move(-1)}
                  aria-label="Tampilan produk sebelumnya"
                >
                  <ChevronLeft />
                </button>
                <span className="number" aria-live="polite">
                  {image + 1} / {selected.images.length}
                </span>
                <button
                  className="icon-button"
                  onClick={() => move(1)}
                  aria-label="Tampilan produk berikutnya"
                >
                  <ChevronRight />
                </button>
              </div>
            </div>
            <div className="product-dialog-copy">
              <Badge>Informasi Produk</Badge>
              <p>{selected.fullDescription}</p>
              <Button href={whatsappFor(selected.name)}>
                Tanyakan Produk Ini
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
}
