import React from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Modal from "components/UI/Modal";
export default function GalleryLightbox({
  items,
  index,
  onIndexChange,
  onClose,
}) {
  const item = items[index];
  const move = (offset) =>
    onIndexChange((index + offset + items.length) % items.length);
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
    <Modal
      labelledBy="gallery-dialog-title"
      onClose={onClose}
      className="gallery-dialog"
      onKeyDown={keyboard}
    >
      <div className="modal-top">
        <div>
          <span className="product-category">Dokumentasi Proyek</span>
          <h2 id="gallery-dialog-title">{item.client}</h2>
        </div>
        <button
          className="icon-button"
          onClick={onClose}
          aria-label="Tutup galeri"
        >
          <X size={22} />
        </button>
      </div>
      <div className="lightbox-image">
        <img src={item.image} alt={item.title + " — " + item.client} />
      </div>
      <div className="lightbox-bottom">
        <button
          className="icon-button"
          onClick={() => move(-1)}
          aria-label="Proyek sebelumnya"
        >
          <ChevronLeft />
        </button>
        <div aria-live="polite">
          <p>{item.title}</p>
          <span className="number">
            {index + 1} / {items.length}
          </span>
        </div>
        <button
          className="icon-button"
          onClick={() => move(1)}
          aria-label="Proyek berikutnya"
        >
          <ChevronRight />
        </button>
      </div>
    </Modal>
  );
}
