import React from "react";
import { clients } from "data/clients";
export default function Customer() {
  return (
    <div className="client-grid">
      {clients.map((client) => (
        <div className="client-logo" key={client.id}>
          <img
            src={client.src}
            alt={client.alt}
            loading="lazy"
            decoding="async"
            width="300"
            height="100"
          />
        </div>
      ))}
    </div>
  );
}
