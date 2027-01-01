import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import { Button } from "components/UI";
export default function ContactForm() {
  const form = useRef();
  const pending = useRef(false);
  const [state, setState] = useState("idle");
  async function sendEmail(event) {
    event.preventDefault();
    if (pending.current) return;
    pending.current = true;
    setState("sending");
    try {
      await emailjs.sendForm(
        "service_6d92m1n",
        "template_imj0ijw",
        form.current,
        "GkpEKzx1ndK0SURLa",
      );
      form.current.reset();
      setState("success");
    } catch (error) {
      setState("error");
    } finally {
      pending.current = false;
    }
  }
  return (
    <div className="contact-form" id="form">
      <h3>Ceritakan kebutuhan proyek Anda.</h3>
      <p>
        Tinggalkan pesan dan informasi kontak untuk memulai diskusi bersama tim
        kami.
      </p>
      <form ref={form} onSubmit={sendEmail} aria-busy={state === "sending"}>
        <div className="form-field">
          <label htmlFor="name">Nama</label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Nama Anda"
          />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="nama@perusahaan.com"
          />
        </div>
        <div className="form-field">
          <label htmlFor="message">Kebutuhan Proyek</label>
          <textarea
            id="message"
            name="message"
            rows="4"
            placeholder="Jenis pekerjaan, lokasi, dan kebutuhan Anda..."
          />
        </div>
        <Button type="submit" disabled={state === "sending"}>
          <Send size={17} aria-hidden="true" />
          {state === "sending" ? "Mengirim Pesan…" : "Kirim Pesan"}
        </Button>
        <div className="form-status" aria-live="polite">
          {state === "success" && (
            <p>
              <CheckCircle2 size={18} aria-hidden="true" />
              Pesan berhasil dikirim. Terima kasih telah menghubungi kami.
            </p>
          )}
          {state === "error" && (
            <p role="alert">
              <AlertCircle size={18} aria-hidden="true" />
              Pesan belum terkirim. Silakan coba lagi; pesan Anda tetap
              tersimpan di formulir.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
