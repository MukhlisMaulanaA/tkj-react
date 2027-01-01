import React from "react";
import { Box } from "lucide-react";

export default function DuctingSimulator() {
  return (
    <div className="company-video">
      <div className="video-heading">
        <Box size={22} aria-hidden="true" />
        <div>
          <span className="eyebrow">Eksplorasi instalasi</span>
          <h3>Simulator Ducting 3D</h3>
        </div>
      </div>
      <div className="simulator-frame">
        <iframe
          src={`${process.env.PUBLIC_URL}/simulator-ducting-3d.html`}
          title="Simulator interaktif instalasi ducting 3D"
          loading="lazy"
        />
      </div>
      <p className="video-caption">
        Jelajahi jenis ducting dan aliran udara dalam simulasi instalasi 3D.
      </p>
    </div>
  );
}