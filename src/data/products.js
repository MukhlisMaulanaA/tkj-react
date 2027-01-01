import product1a from "assets/img/products/product-bjls.jpg";
import product1b from "assets/img/products/product-bjls2.jpg";
import product2a from "assets/img/products/square-duct.jpg";
import product2b from "assets/img/products/square-duct2.jpg";
import product3a from "assets/img/products/air-grillie.jpg";
import product3b from "assets/img/products/air-grillie2.jpg";
import product3c from "assets/img/products/air-grillie3.jpg";
import product3d from "assets/img/products/air-grillie4.jpg";
import product3e from "assets/img/products/air-grillie-fancape.jpg";
import product3f from "assets/img/products/air-grillie-jetdufsser-transformed.jpg";
import product4a from "assets/img/products/airdamper.jpg";
import product4b from "assets/img/products/airdamper2.jpg";
import product4c from "assets/img/products/airdamper-kotak.jpg";
import product4d from "assets/img/products/airdamper-tertutup.jpg";
import product5a from "assets/img/products/product-bjls-duct-insulation.jpg";
import product5b from "assets/img/products/product-bjls-duct-insulation2.jpg";
import product5c from "assets/img/products/product-bjls-duct-insulation3.jpg";
import product5d from "assets/img/products/product-bjls-duct-insulation4.jpg";
import product6a from "assets/img/products/product-equipment-hvac.jpg";
import product6b from "assets/img/products/product-equipment-hvac2.jpg";
import product6c from "assets/img/products/product-equipment-hvac3.jpg";
import product7a from "assets/img/products/product-pu-duct.jpg";
import product7b from "assets/img/products/product-pu-duct2.jpg";
import product7c from "assets/img/products/product-pu-duct3.jpg";
import product8a from "assets/img/products/product-spiral-duct.jpg";
import product8b from "assets/img/products/product-spiral-duct2.jpg";
import product8c from "assets/img/products/product-spiral-duct3.jpg";
import product8d from "assets/img/products/product-spiral-duct4.jpg";
import product9a from "assets/img/products/product-rpund-duct.jpg";
import product9b from "assets/img/products/product-rpund-duct2.jpg";
import product9c from "assets/img/products/product-rpund-duct3.jpg";
import product9d from "assets/img/products/product-rpund-duct4.jpg";
import product9e from "assets/img/products/product-rpund-duct5.jpg";
import product9f from "assets/img/products/product-rpund-duct6.jpg";

// Data produk dengan beberapa gambar

const records = [
  {
    id: 1,
    name: "BJLS DUCT",
    shortDescription: "Ducting BJLS atau baja lapis seng isolasi luar...",
    fullDescription:
      "Ducting BJLS atau baja lapis seng isolasi luar salah satunya menggunakan material glass wool. Jenis glass wool digunakan sebagai isolasi luar untuk menyelimuti ducting. Isolasi ini dapat disesuaikan dengan suhu udara yang akan disalurkan. Semakin kecil temperatur udara (dingin) maka, semakin tebal pula isolasi glass wool yang diperlukan. Umumnya, jenis glass wool yang kerap digunakan ialah ukuran 24kg/m3 dengan ketebalan 25mm.",
    images: [product1a, product1b],
  },
  {
    id: 2,
    name: "SQUARE GALVANIZED IRON DUCT",
    shortDescription: "Square ducting digunakan untuk memindahkan material...",
    fullDescription:
      "Square ducting digunakan untuk memindahkan material atau limbah produksi, terutama debu halus, dari mesin produksi ke tahap produksi selanjutnya. Ducting ini dapat dibuat dari berbagai bahan seperti BJLS, Stainless Steel, Zincalume, Galvalum dan Poliuretan, dengan ketebalan yang bervariasi tergantung pada ukuran ducting dan kebutuhan penggunaan. Bala bantuan dipasang pada ducting persegi besar untuk kekuatan dan stabilitas.",
    images: [product2a, product2b],
  },
  {
    id: 3,
    name: "Air Grille",
    shortDescription: "Return Air Grille terhubung ke saluran ducting...",
    fullDescription:
      "Return Air Grille terhubung ke saluran ducting memungkinkan udara kembali ke sistem pendinginan atau pemanas. Bukaan menuju saluran dan ruang lain biasanya ditutup dengan grille. Sistem akan mendorong udara ke ruangan melalui saluran, meningkatkan tekanan udara di area yang dikondisikan. Saluran balik memungkinkan udara disirkulasikan ulang atau dibuang ke luar, dengan filter untuk menjaga kebersihan udara.",
    images: [product3a, product3b, product3c, product3d, product3e, product3f],
  },
  {
    id: 4,
    name: "Air Damper",
    shortDescription: "Air Damper adalah komponen dalam sistem ventilasi...",
    fullDescription:
      "Air Damper adalah komponen dalam sistem ventilasi yang mengontrol aliran udara melalui pintu atau pelat yang dapat dibuka dan ditutup. Fungsinya adalah mengatur suhu, kelembapan dan sirkulasi udara dalam bangunan atau ruangan. Damper dapat dioperasikan secara manual atau otomatis dengan sensor-sensor untuk pengaturan yang lebih efisien.",
    images: [product4a, product4b, product4c, product4d],
  },
  {
    id: 5,
    name: "BJLS Duct Insulation",
    shortDescription:
      "BJLS DUCT INSULATION adalah solusi isolasi berkualitas tinggi...",
    fullDescription:
      "BJLS DUCT INSULATION adalah solusi isolasi berkualitas tinggi yang dirancang khusus untuk sistem saluran udara (ducting) dalam berbagai aplikasi HVAC. Produk ini menawarkan performa termal yang unggul, membantu mencegah kondensasi, dan mengurangi kehilangan energi secara signifikan. Dengan kemampuan meredam suara yang efektif, BJLS DUCT INSULATION juga berkontribusi pada pengurangan kebisingan sistem. Terbuat dari bahan yang tahan api dan mudah dipasang, produk ini menjadi pilihan ideal untuk proyek-proyek komersial, industri, maupun residensial yang mengedepankan efisiensi energi dan kenyamanan.",
    images: [product5a, product5b, product5c, product5d],
  },
  {
    id: 6,
    name: "Equipment HVAC",
    shortDescription:
      "Equipment HVAC merupakan serangkaian peralatan dan sistem yang...",
    fullDescription:
      "Equipment HVAC (Heating, Ventilation, and Air Conditioning) merupakan serangkaian peralatan dan sistem yang dirancang untuk mengatur suhu, kelembaban, dan kualitas udara di dalam ruangan atau bangunan. Sistem ini mencakup berbagai komponen seperti unit pengkondisi udara, pemanas, ventilasi, filter udara, dan kontrol otomatis yang bekerja bersama untuk menciptakan lingkungan dalam ruangan yang nyaman dan sehat.",
    images: [product6a, product6b, product6c],
  },
  {
    id: 7,
    name: "PU Duct",
    shortDescription:
      "PU Duct adalah sistem saluran udara inovatif yang terbuat dari bahan...",
    fullDescription:
      "PU Duct, atau Polyurethane Duct, adalah sistem saluran udara inovatif yang terbuat dari bahan polyurethane berkualitas tinggi. Produk ini menawarkan kombinasi unik antara bobot ringan dan kekuatan struktural yang luar biasa, menjadikannya pilihan ideal untuk berbagai aplikasi HVAC modern. PU Duct memiliki sifat isolasi termal yang sangat baik, membantu meminimalkan kehilangan energi dan meningkatkan efisiensi sistem secara keseluruhan.",
    images: [product7a, product7b, product7c],
  },
  {
    id: 8,
    name: "Spiral Duct",
    shortDescription:
      "Spiral Duct adalah sistem saluran udara yang dirancang dengan bentuk..",
    fullDescription:
      "Spiral Duct adalah sistem saluran udara yang dirancang dengan bentuk spiral atau heliks, terbuat dari logam berkualitas tinggi seperti baja galvanis atau aluminium. Konstruksi uniknya memberikan kekuatan struktural yang superior dengan bobot yang relatif ringan, memungkinkan penggunaan material yang lebih tipis tanpa mengorbankan kinerja. Desain spiral ini menciptakan aliran udara yang lebih efisien dan mengurangi turbulensi, menghasilkan operasi yang lebih senyap dan hemat energi dibandingkan dengan saluran udara konvensional.",
    images: [product8a, product8b, product8c, product8d],
  },
  {
    id: 9,
    name: "ROUND Duct",
    shortDescription:
      "Round Duct adalah komponen penting dalam sistem HVAC yang dirancang dengan...",
    fullDescription:
      "Round Duct, atau saluran udara berbentuk bulat, adalah komponen penting dalam sistem HVAC yang dirancang dengan penampang melintang berbentuk lingkaran. Desain ini menawarkan efisiensi aliran udara yang optimal, memungkinkan distribusi udara yang merata dengan resistensi minimal. Round Duct umumnya terbuat dari baja galvanis, aluminium, atau bahan tahan karat lainnya, menjamin ketahanan dan umur pakai yang panjang. Bentuknya yang aerodinamis tidak hanya mengurangi kebisingan aliran udara tetapi juga memudahkan perawatan dan pembersihan.",
    images: [product9a, product9b, product9c, product9d, product9e, product9f],
  },
];
const names = [
  "BJLS Duct",
  "Square Galvanized Iron Duct",
  "Air Grille",
  "Air Damper",
  "BJLS Duct Insulation",
  "Equipment HVAC",
  "PU Duct",
  "Spiral Duct",
  "Round Duct",
];
const summaries = [
  "Ducting baja lapis seng dengan isolasi luar glass wool. Ukuran 24kg/m3 dengan ketebalan 25mm.",
  "Saluran persegi untuk memindahkan material atau limbah produksi, termasuk debu halus.",
  "Return air grille untuk aliran udara balik pada sistem pendinginan atau pemanas.",
  "Pengaturan aliran udara pada sistem ventilasi, secara manual maupun otomatis.",
  "Isolasi saluran udara untuk membantu mencegah kondensasi dan meredam suara.",
  "Peralatan pengkondisi udara, ventilasi, filter, serta kontrol sistem HVAC.",
  "Saluran udara berbahan polyurethane dengan bobot ringan dan isolasi termal.",
  "Saluran logam berbentuk spiral dari baja galvanis atau aluminium.",
  "Saluran udara berpenampang bulat untuk distribusi udara pada sistem HVAC.",
];
export const products = records.map((product, index) => ({
  ...product,
  name: names[index],
  shortDescription: summaries[index],
  category: [3, 4, 6].includes(product.id)
    ? "Komponen HVAC"
    : "Ducting & Fabrikasi",
}));
