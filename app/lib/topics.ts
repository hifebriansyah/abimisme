// Curated situation chips ("Cari Masalah Hidupmu") for quick thematic discovery on Home and /cari.

export type TopicChip = {
  id: string;
  label: string;
  query: string;
  description: string;
};

export const TOPICS: TopicChip[] = [
  {
    id: "hutang-teman",
    label: "Hutang Teman",
    query: "hutang",
    description: "Saat teman pinjam uang dengan manis tapi ditagih lebih galak",
  },
  {
    id: "titah-ibu",
    label: "Titah Ibu",
    query: "terserah ibu",
    description: "Menghadapi kata 'terserah' dan pantangan dapur di rumah",
  },
  {
    id: "masuk-angin",
    label: "Masuk Angin",
    query: "masuk angin kerokan",
    description: "Kerokan koin, minyak angin, kipas malam, dan teh hangat",
  },
  {
    id: "motor-jalan",
    label: "Motor & Jalan",
    query: "motor ban bensin",
    description: "Ban bocor, ganti oli, lampu sein, dan sabar di jalan raya",
  },
  {
    id: "kopi",
    label: "Kopi",
    query: "kopi gorengan",
    description: "Kopi hitam pekat, tutup cangkir bapak, dan gorengan sore",
  },
  {
    id: "uang-darurat",
    label: "Uang Darurat",
    query: "tabungan dompet",
    description: "Lipatan terdalam dompet kulit, gajian, dan menahan diskon",
  },
  {
    id: "anak-merantau",
    label: "Anak Merantau",
    query: "rantau pulang kabar",
    description: "Bekal merantau, telepon ke rumah, dan rindu masakan ibu",
  },
  {
    id: "ronda-tetangga",
    label: "Ronda & Tetangga",
    query: "ronda tetangga kerja bakti",
    description: "Sopan santun bertetangga, kerja bakti, dan pinjam perkakas",
  },
  {
    id: "hp-baterai",
    label: "HP & Baterai",
    query: "hp baterai",
    description: "HP di-charge jangan sambil dipakai dan grup WA keluarga",
  },
];
