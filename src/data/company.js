import profilePDF from "assets/pdf/company-profile-tanjung-karya-jaya.pdf";
export const company = {
  name: "PT. Tanjung Karya Jaya",
  address:
    "Perumahan Bumi Anugrah Sejahtera Blok B4 No.3, RT: 09 RW: 013, Kelurahan Kebalen, Kecamatan Babelan, Kabupaten Bekasi, Jawa Barat",
  phone: "+62 821-2598-2221",
  phoneHref: "tel:+6282125982221",
  whatsapp: "https://wa.me/6282125982221",
  emails: [
    "officetkj@tanjungkaryajaya.co.id",
    "infotkj@tanjungkaryajaya.co.id",
  ],
  hours: [
    { days: "Senin–Jumat", time: "08:00–17:00" },
    { days: "Sabtu & Minggu", time: "08:00–12:00" },
  ],
  profilePDF,
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d247.9095184674659!2d107.03085235320026!3d-6.190609839415325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e6989faa19c4b9f%3A0x7e8fcebbc346f3d0!2sTKJ!5e0!3m2!1sid!2sid!4v1693321684679!5m2!1sid!2sid",
};
export const whatsappFor = (subject) =>
  company.whatsapp +
  "?text=" +
  encodeURIComponent(
    "Halo PT. Tanjung Karya Jaya, saya ingin berdiskusi mengenai " +
      subject +
      ".",
  );
