import React, { useState } from "react";
import { Film, RotateCcw } from "lucide-react";
import { Button } from "components/UI";
import video from "assets/video/company-profile-tkj-compressed.mp4";
import poster from "assets/img/thumbnail-video.png";
export default function Video() {
  const [failed, setFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  return (
    <div className="company-video">
      <div className="video-heading">
        <Film size={22} aria-hidden="true" />
        <div>
          <span className="eyebrow">Di balik pekerjaan kami</span>
          <h3>Real Impact for Every Client.</h3>
        </div>
      </div>
      <div className="video-frame">
        {failed ? (
          <div className="video-fallback">
            <p role="alert">
              Video belum dapat diputar. Silakan coba kembali atau buka berkas
              video.
            </p>
            <div className="button-row">
              <Button
                variant="outline"
                onClick={() => {
                  setFailed(false);
                  setAttempt((value) => value + 1);
                }}
              >
                <RotateCcw size={16} aria-hidden="true" />
                Coba Kembali
              </Button>
              <Button href={video} variant="link">
                Buka Video
              </Button>
            </div>
          </div>
        ) : (
          <video
            key={attempt}
            controls
            playsInline
            preload="none"
            poster={poster}
            onError={() => setFailed(true)}
            aria-label="Video profil PT. Tanjung Karya Jaya"
          >
            <source src={video} type="video/mp4" />
            Browser Anda tidak mendukung pemutaran video.{" "}
            <a href={video}>Buka video profil perusahaan</a>.
          </video>
        )}
      </div>
      <p className="video-caption">
        Profil perusahaan dan dokumentasi pekerjaan PT. Tanjung Karya Jaya.
        Video diputar saat Anda menekan tombol putar.
      </p>
    </div>
  );
}
