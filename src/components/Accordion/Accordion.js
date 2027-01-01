import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Check } from "lucide-react";
import { services } from "data/services";
import { whatsappFor } from "data/company";
import { Button } from "components/UI";
export default function ServiceTabs() {
  const [selected, setSelected] = useState(0);
  const [horizontal, setHorizontal] = useState(() => window.innerWidth < 768);
  const tabs = useRef([]);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 767px)");
    const update = () => setHorizontal(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);
  const choose = (index, focus = false) => {
    setSelected(index);
    if (focus) tabs.current[index]?.focus({ preventScroll: true });
  };
  function keyboard(event, index) {
    const next = horizontal ? "ArrowRight" : "ArrowDown";
    const prev = horizontal ? "ArrowLeft" : "ArrowUp";
    let target;
    if (event.key === next) target = (index + 1) % services.length;
    if (event.key === prev)
      target = (index + services.length - 1) % services.length;
    if (event.key === "Home") target = 0;
    if (event.key === "End") target = services.length - 1;
    if (target !== undefined) {
      event.preventDefault();
      choose(target, true);
      tabs.current[target]?.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }
  }
  const service = services[selected];
  return (
    <div className="service-showcase">
      <div className="service-menu">
        <div className="service-menu-label">
          BIDANG KEAHLIAN <span className="number">08</span>
        </div>
        <div
          className="service-tabs"
          role="tablist"
          aria-label="Pilih layanan"
          aria-orientation={horizontal ? "horizontal" : "vertical"}
        >
          {services.map((item, index) => (
            <button
              key={item.id}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              id={"service-tab-" + item.id}
              role="tab"
              aria-selected={selected === index}
              aria-controls="service-panel"
              tabIndex={selected === index ? 0 : -1}
              onClick={() => choose(index)}
              onKeyDown={(event) => keyboard(event, index)}
            >
              <span className="service-index number">
                {String(item.id).padStart(2, "0")}
              </span>
              <span>{item.title}</span>
              <ChevronRight size={17} aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="service-menu-note">
          Satu mitra untuk kebutuhan engineering dan operasional Anda.
        </div>
      </div>
      <div
        className="service-detail"
        id="service-panel"
        role="tabpanel"
        aria-labelledby={"service-tab-" + service.id}
        tabIndex={0}
      >
        <div className="service-photo">
          <img
            src={service.image}
            alt={"Pekerjaan " + service.title + " di lokasi proyek"}
            loading="lazy"
            width="1200"
            height="750"
          />
          <span className="service-photo-label">
            TKJ <span aria-hidden="true">/</span> {service.title}
          </span>
        </div>
        <div className="service-copy">
          <h3>{service.title}</h3>
          <p>{service.overview}</p>
          <span className="scope-label">RUANG LINGKUP PEKERJAAN</span>
          <ul className="service-scope">
            {service.content.map((scope) => (
              <li key={scope}>
                <Check size={16} aria-hidden="true" />
                <span>{scope}</span>
              </li>
            ))}
          </ul>
          <Button href={whatsappFor(service.title)} variant="link">
            Diskusikan layanan ini
            <ArrowUpRight aria-hidden="true" />
          </Button>
        </div>
      </div>
    </div>
  );
}
