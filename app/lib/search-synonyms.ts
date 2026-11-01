// Bidirectional Indonesian synonym, slang, and kitab-poetic ↔ everyday bapak vocabulary map.
// Each group links everyday words ("hp", "utang", "ac", "motor") with the poetic words used in kitab.md and kisah.md ("gawai", "hutang", "pendingin ruangan", "tunggangan").

export const SYNONYM_GROUPS: string[][] = [
  // Gawai & teknologi
  ["hp", "handphone", "ponsel", "gawai", "telepon", "smartphone"],
  ["cas", "charge", "charger", " dicas", "mengisi daya", "daya", "kabel pengisi", "colokan"],
  ["baterai", "batere", "baterainya", "daya", "hamil", "membengkak", "kembung"],
  ["kuota", "internet", "paket data", "wifi", "sinyal", "jaringan"],
  ["headset", "earphone", "tws", "pengeras suara", "pendengar suara"],
  ["remot", "remote", "pengendali televisi", "pengendali"],
  ["tv", "televisi", "layar kaca", "siaran"],
  ["wa", "whatsapp", "grup wa", "grup keluarga", "kabar berantai", "broadcast", "hoaks", "hoax"],
  ["password", "kata sandi", "sandi", "pin", "kunci"],
  ["game", "gim", "main game", "bermain gim", "konsol", "layar permainan"],
  ["pause", "tombol jeda", "jeda"],

  // Rumah, listrik & peralatan
  ["ac", "pendingin ruangan", "kipas", "kipas angin", "penyejuk"],
  ["lampu", "pelita", "pijar", "listrik", "saklar", "pln", "token"],
  ["kulkas", "lemari pendingin", "lemari es", "es"],
  ["kompor", "tungku", "tungku api", "gas", "tabung gas", "elpiji"],
  ["wajan", "kuali", "penggorengan", "panci"],
  ["tupperware", "plastik pusaka", "wadah plastik", "bekal", "kotak makan"],
  ["toples", "bejana kaca", "kaleng", "kardus", "pembungkus"],
  ["kasur", "peraduan", "ranjang", "bantal", "tidur", "lelap"],
  ["kamar", "bilik", "pintu bilik"],
  ["keset", "pengelap kaki", "alas"],
  ["jemuran", "pakaian", "baju", "halaman", "teras", "beranda"],
  ["keran", "air", "ember", "bak mandi", "mandi"],
  ["kunci", "gembok", "pagar", "gerbang", "gapura", "pintu"],

  // Pertukangan & perkakas
  ["obeng", "perkakas", "alat", "kunci inggris", "tang"],
  ["palu", "martil", "besi pemukul", "paku", "duri"],
  ["senter", "suluh", "sorot suluh", "cahaya"],
  ["lakban", "isolasi", "perekat", "perekat hitam", "lem", "kabel", "tali", "karet"],
  ["rusak", "retak", "patah", "bocor", "macet", "mogok", "perbaiki", "servis", "betulin"],

  // Kendaraan & perjalanan
  ["motor", "sepeda motor", "tunggangan", "kendaraan", "roda dua", "kemudi"],
  ["mobil", "roda empat", "kendaraan"],
  ["ban", "roda", "kempis", "bocor", "tambal ban", "angin ban", "pentil"],
  ["bensin", "bahan bakar", "pertalite", "pertamax", "tangki", "spbu", "pom bensin"],
  ["oli", "minyak pelumas", "pelumas", "mesin", "servis"],
  ["helm", "pelindung kepala", "tali pelindung"],
  ["spion", "cermin", "kaca spion"],
  ["sein", "lampu sein", "isyarat", "belok", "kanan", "kiri"],
  ["jok", "pelana", "pelana tunggangan", "bagasi"],
  ["polisi tidur", "penenang jalan", "tanggul", "jalan berlubang", "lubang"],
  ["sokbreker", "shockbreaker", "pegas", "pegas besi"],
  ["parkir", "tukang parkir", "mundur", "marka"],
  ["macet", "jalan raya", "jalanan", "perjalanan", "mudik", "pulang kampung", "rantau", "merantau"],
  ["tiket", "biaya perjalanan", "ongkos", "koper", "kantong perbekalan", "tas"],
  ["jas hujan", "hujan", "payung", "basah", "mendung"],

  // Uang, nafkah & belanja
  ["uang", "duit", "dana", "harta", "bekal", "nafkah", "rezeki", "penghidupan"],
  ["gaji", "gajian", "upah", "penghasilan", "pendapatan", "purnama", "awal bulan", "akhir bulan"],
  ["tabungan", "lumbung", "simpanan", "uang darurat", "dana darurat", "celengan"],
  ["dompet", "dompet kulit", "uang receh", "receh", "kembalian", "koin", "keping logam"],
  ["struk", "kuitansi", "nota", "lembaran bukti", "bukti bayar"],
  ["diskon", "potongan harga", "promo", "murah", "mahal", "belanja", "boros", "hemat"],
  ["utang", "hutang", "pinjam", "meminjam", "piutang", "cicilan", "kredit", "bayar", "janji bayar", "tagih"],
  ["pajak", "upeti", "negara", "pejabat", "politik", "kursi kekuasaan"],
  ["sedekah", "amal", "berbagi", "infak", "tangan di atas", "derma"],
  ["warung", "pasar", "toko", "belanja", "tawar", "pedagang"],
  ["amplop", "kondangan", "prasmanan", "hajatan", "resepsi"],

  // Kesehatan & raga
  ["masuk angin", "kerokan", "kerok", "minyak angin", "balsem", "sendawa", "angin malam", "meriang"],
  ["sakit", "demam", "flu", "batuk", "pegel", "pegal", "linu", "kaku", "membeku", "lelah", "capek", "letih"],
  ["begadang", "bergadang", "larut malam", "kemalaman", "terjaga", "kurang tidur", "ngantuk", "mengantuk"],
  ["lapar", "haus", "makan", "minum", "perut", "pencernaan", "air hangat", "air putih", "air dingin"],
  ["olahraga", "bulu tangkis", "badminton", "raket", "keringat", "jalan pagi", "lari"],
  ["kacamata", "kacamata baca", "rabun", "mata", "lupa"],

  // Dapur, makanan & kopi
  ["kopi", "kopi hitam", "kopi tubruk", "cangkir", "ampas", "seduhan", "pahit", "ngopi"],
  ["teh", "teh panas", "teh hangat", "manis", "gula"],
  ["gorengan", "pisang goreng", "bakwan", "tempe", "tahu", "cabai", "rawit", "pedas"],
  ["nasi", "butir nasi", "lauk", "sayur", "piring", "mangkuk", "sendok", "meja makan", "hidangan"],
  ["buah", "semangka", "mangga", "jeruk", "pisang", "pepaya"],
  ["puasa", "berpuasa", "sahur", "buka puasa", "ramadan", "lebaran"],

  // Keluarga, rumah tangga & pergaulan
  ["bapak", "ayah", "bokap", "abi", "pak abi", "orang tua"],
  ["ibu", "emak", "nyokap", "bunda", "istri", "mamah", "titah ibu"],
  ["terserah", "diam", "ngambek", "marah", "sabar", "mengalah", "maaf", "memaafkan"],
  ["anak", "raka", "dinda", "bima", "sulung", "bungsu", "kakak", "adik", "saudara", "keluarga"],
  ["rantau", "merantau", "perantau", "anak rantau", "kos", "indekos", "kampung halaman", "pulang", "telepon rumah"],
  ["tetangga", "warga", "rukun tetangga", "rt", "rw", "kampung", "kompleks"],
  ["ronda", "pos ronda", "iskamling", "kerja bakti", "gotong royong", "pinjam barang"],
  ["catur", "domino", "gaple", "skak", "pion", "strategi"],
  ["bola", "sepak bola", "wasit", "pengadil lapangan", "penalti", "tendangan penentu", "komentator", "gol"],
  ["burung", "perkutut", "burung kicau", "sangkar", "ikan", "akuarium", "kucing", "ayam", "unggas", "peliharaan"],
  ["mancing", "memancing", "kail", "umpan", "joran", "kolam", "sungai"],

  // Pakaian & penampilan
  ["sepatu", "alas kaki", "penopang hidup", "sandal", "terompah", "semir"],
  ["baju", "kaos", "kaos kerah", "kemeja", "sarung", "celana", "saku", "kantong"],
  ["potong rambut", "cukur", "rambut", "uban", "rapi", "sisir"],

  // Dokumen & urusan
  ["ktp", "tanda penduduk", "kk", "kartu keluarga", "fotokopi", "salinan kertas", "surat", "dokumen", "map"],
  ["paket", "kurir", "pengantar bungkusan", "kiriman bungkusan", "belanja online", "cod"],
  ["sekolah", "kampus", "kuliah", "bangku perguruan", "majelis ilmu", "belajar", "guru", "ilmu"],
  ["kerja", "kantor", "pekerjaan", "disiplin", "terlambat", "telat", "pagi", "jam", "waktu"],
  ["gengsi", "angkuh", "sombong", "pamer", "rendah hati", "ilmu padi", "syukur", "cukup", "ikhlas", "jujur", "harga diri", "warisan"],
];

/** Normalise text for indexing and matching: lowercase, strip diacritics & punctuation, collapse whitespace. */
export function normaliseSearchText(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[*_`"“”‘’'()[\]{}.,!?;:—–\-/\\]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

// Build a fast lookup map from each normalised term (single word or multi-word phrase) to all related terms in its group(s).
const synonymMap = new Map<string, Set<string>>();

for (const group of SYNONYM_GROUPS) {
  const normGroup = group.map(normaliseSearchText).filter(Boolean);
  for (const term of normGroup) {
    let set = synonymMap.get(term);
    if (!set) {
      set = new Set<string>();
      synonymMap.set(term, set);
    }
    for (const other of normGroup) {
      if (other !== term) {
        set.add(other);
        // Also add individual tokens of multi-word synonyms so single-word index lookup finds them
        for (const tok of other.split(" ")) {
          if (tok.length >= 2 && tok !== term) set.add(tok);
        }
      }
    }
  }
}

/**
 * Given a normalised query token or phrase, returns related synonym tokens/phrases.
 */
export function expandSynonyms(term: string): string[] {
  const norm = normaliseSearchText(term);
  const out = new Set<string>();
  const direct = synonymMap.get(norm);
  if (direct) {
    for (const s of direct) out.add(s);
  }
  return [...out];
}
