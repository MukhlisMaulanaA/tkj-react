import imgMechanicalWork from "assets/img/mechanical-work.jpg";
import imgElectrical from "assets/img/electrical.jpg";
import imgPlumbing from "assets/img/plumbing.jpg";
import imgHVAC from "assets/img/hvac.jpg";
import imgElectronicWork from "assets/img/electronic-work.png";
import imgTelecommunication from "assets/img/telecommunication.jpg";
import imgCMEWork from "assets/img/cme-work.jpg";
import imgWarehouse from "assets/img/warehouse.jpg";

const records = [
  {
    id: 1,
    title: "Mechanical Work",
    image: imgMechanicalWork,
    content: ["Elevator Installation Work", "Pump Supply and Installation"],
  },
  {
    id: 2,
    title: "Electrical",
    image: imgElectrical,
    content: [
      "Light Supply and Installation",
      "Supply and Installation of PJU Poles",
      "Cable Supply and Cable Pulling",
      "Panel Supply and Setting",
      "Transformer Supply and Setup",
      "Lightning rod supply and installation",
    ],
  },
  {
    id: 3,
    title: "Plumbing",
    image: imgPlumbing,
    content: [
      "Hydrant Pipe Work, Sprinkle (Fire Fighter)",
      "Clean and Dirty Water Pipe Work",
      "Gas Pipeline Work",
    ],
  },
  {
    id: 4,
    title: "HVAC Work",
    image: imgHVAC,
    content: [
      "BJLS Ducting Work",
      "V.U Ducting Work",
      "Supply and Install AC",
      "Supply and Install AHU",
      "Supply and Install Cooling Tower",
      "Supply and Install Fan",
    ],
  },
  {
    id: 5,
    title: "Electronics Work",
    image: imgElectronicWork,
    content: [
      "CCTV Supply and Install",
      "Supply and Install Audio System",
      "Supply and Install BMS System",
      "Telephone and Data Cabling Work",
      "Fire Alarm Supply and Install",
    ],
  },
  {
    id: 6,
    title: "Telecommunication",
    image: imgTelecommunication,
    content: [
      "Install BTS",
      "Install Microwave",
      "Dismantle Hardware",
      "FTTH",
      "Install Fiber Optic",
      "Battery",
    ],
  },
  {
    id: 7,
    title: "CME Work",
    image: imgCMEWork,
    content: ["Tower rectification", "Install Pole"],
  },
  {
    id: 8,
    title: "Warehousing",
    image: imgWarehouse,
    content: ["Wave housing management", "Inventory Warehousing"],
  },
];
const overviews = [
  "Pengadaan dan pemasangan sistem mekanikal untuk mendukung kebutuhan operasional bangunan.",
  "Pengadaan, pemasangan, dan penataan sistem elektrikal, dari pencahayaan hingga panel dan transformator.",
  "Pekerjaan perpipaan untuk air bersih, air kotor, proteksi kebakaran, dan gas.",
  "Pekerjaan ducting dan tata udara, serta pengadaan dan pemasangan peralatan HVAC.",
  "Pengadaan dan instalasi sistem elektronik untuk pemantauan, komunikasi, dan keamanan bangunan.",
  "Instalasi infrastruktur telekomunikasi, jaringan serat optik, dan perangkat pendukung.",
  "Pekerjaan perbaikan tower dan pemasangan pole untuk infrastruktur telekomunikasi.",
  "Layanan pengelolaan pergudangan dan inventaris untuk kebutuhan operasional.",
];
export const services = records.map((service, index) => ({
  ...service,
  overview: overviews[index],
}));
