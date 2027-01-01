import React, { useState } from "react";
import { Maximize2, Plus, Minus } from "lucide-react";
import { galleryItems, galleryCategories } from "data/gallery";
import { Button } from "components/UI";
import GalleryLightbox from "./GalleryLightbox";
import "assets/styles/gallery.css";
export default function Gallery() {
  const [category, setCategory] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [selected, setSelected] = useState(null);
  const filtered = galleryItems.filter(
    (item) => category === "all" || item.category === category,
  );
  const visible = expanded ? filtered : filtered.slice(0, 9);
  return (
    <>
      <div className="gallery-toolbar">
        <div
          className="gallery-filters"
          role="group"
          aria-label="Filter kategori proyek"
        >
          {galleryCategories.map((item) => (
            <button
              key={item.id}
              aria-pressed={item.id === category}
              onClick={() => {
                setCategory(item.id);
                setExpanded(false);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
        <span className="gallery-count number" aria-live="polite">
          {filtered.length} dokumentasi
        </span>
      </div>
      <div className="gallery-grid">
        {visible.map((item) => (
          <figure className="gallery-item" key={item.id}>
            <button
              onClick={() =>
                setSelected(
                  filtered.findIndex((record) => record.id === item.id),
                )
              }
              aria-label={
                "Buka dokumentasi " + item.title + " — " + item.client
              }
            >
              <img
                src={item.image}
                alt={item.title + " — " + item.client}
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
              />
              <span className="gallery-expand">
                <Maximize2 size={19} aria-hidden="true" />
              </span>
            </button>
            <figcaption>
              <span>{item.title}</span>
              <h3>{item.client}</h3>
            </figcaption>
          </figure>
        ))}
      </div>
      <div className="gallery-bottom">
        <p className="number">
          Menampilkan {visible.length} dari {filtered.length} dokumentasi proyek
        </p>
        {filtered.length > 9 && (
          <Button
            variant="outline"
            aria-expanded={expanded}
            onClick={() => setExpanded(!expanded)}
          >
            {expanded ? (
              <Minus size={16} aria-hidden="true" />
            ) : (
              <Plus size={16} aria-hidden="true" />
            )}
            {expanded ? "Tampilkan Lebih Sedikit" : "Lihat Semua Proyek"}
          </Button>
        )}
      </div>
      {selected !== null && (
        <GalleryLightbox
          items={filtered}
          index={selected}
          onIndexChange={setSelected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
