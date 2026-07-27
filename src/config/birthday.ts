export interface AdmirationItem {
  title: string;
  desc: string;
}

export interface SecretLetter {
  title: string;
  text: string;
}

export interface SymbolicGift {
  name: string;
  icon: 'Heart' | 'Shield' | 'Smile' | 'Compass' | 'Sparkles' | 'Sun';
  desc: string;
}

export interface BirthdayConfig {
  name: string;
  nickname: string;
  subTitle: string;
  introText: string;
  openingLetter: {
    paragraphs: string[];
  };
  admirations: AdmirationItem[];
  secretLetters: SecretLetter[];
  reasons: string[];
  wishes: string[];
  timeCapsule: {
    targetDate: string;
    message: string;
  };
  stars: string[];
  symbolicGifts: SymbolicGift[];
  finalMessage: {
    cakePrompt: string;
    subText: string;
  };
}

export const birthdayConfig: BirthdayConfig = {
  name: "Tuti Rahmawati",
  nickname: "Rahma",

  subTitle: "halaman ini cuma dibuat buat kamu.",

  introText:
    "semoga hari ini kamu lebih banyak senyum.\nsisanya... biar halaman ini yang cerita.",

  openingLetter: {
    paragraphs: [
      "haiii, rahma. 🤍",

      "selamat ulang tahun yaa. akhirnya hari ini datang juga. aku udah nyiapin sesuatu buat kamu. semoga kamu suka",
      "nggak panjang kok. cuma beberapa hal yang pengen aku sampaikan. pelan-pelan aja bacanya ya. 🤍",

      "kalau akhir-akhir ini kamu lagi capek, lagi banyak pikiran, atau lagi ngerasa semuanya berat... semoga hari ini bisa jadi jeda sebentar buat kamu buat tarik napas dan senyum lagi.",

      "pelan-pelan aja bacanya ya. nggak usah buru-buru. anggap aja aku lagi nemenin kamu ngobrol sebentar di hari ulang tahunmu."
    ]
  },

  admirations: [
    {
      title: "Senyummu",
      desc: "entah kenapa, senyummu tuh gampang banget nular. bikin suasana jadi lebih ringan."
    },
    {
      title: "Caramu Peduli",
      desc: "hal-hal kecil yang mungkin menurutmu biasa aja, ternyata cukup berarti buat orang lain."
    },
    {
      title: "Kesabaranmu",
      desc: "nggak semua orang bisa setenang kamu waktu menghadapi sesuatu."
    },
    {
      title: "Ketulusanmu",
      desc: "kamu baik tanpa harus nunjukin kalau kamu baik."
    },
    {
      title: "Kerja Kerasmu",
      desc: "aku tahu nggak semua prosesmu gampang. tapi kamu tetap jalan terus."
    },
    {
      title: "Tawamu",
      desc: "jujur aja... ketawamu enak didenger."
    }
  ],

  secretLetters: [
    {
      title: "kadang kepikiran...",
      text: "kadang aku pengen nanya, 'hari ini gimana?' tapi ujung-ujungnya cuma ngetik terus dihapus lagi. takut ganggu aja. semoga hari ini berjalan baik buat kamu."
    },
    {
      title: "buat hari-hari yang capek",
      text: "kamu nggak harus selalu kuat kok. kalau lagi capek ya istirahat dulu. dunia nggak bakal marah cuma karena kamu berhenti sebentar."
    },
    {
      title: "makasih ya.",
      text: "makasih udah jadi diri kamu sendiri. mungkin kamu nggak sadar, tapi kehadiranmu bikin hari beberapa orang jadi lebih baik. termasuk aku."
    }
  ],

  reasons: [
    "karena senyummu manis.",
    "karena kamu selalu berusaha walaupun capek.",
    "karena kamu lucu tanpa sadar.",
    "karena kamu bikin orang nyaman.",
    "karena kamu nggak jaim kalau lagi ketawa.",
    "karena kamu perhatian sama hal-hal kecil.",
    "karena kamu selalu punya niat baik.",
    "karena ngobrol sama kamu nggak pernah bikin bosen.",
    "karena kamu lebih kuat dari yang kamu kira.",
    "karena kamu selalu mau belajar hal baru.",
    "karena kamu tulus.",
    "karena kamu bikin orang ngerasa didenger.",
    "karena kamu nggak gampang nyerah.",
    "karena kamu punya hati yang baik.",
    "karena kamu bikin suasana jadi lebih hidup.",
    "karena kamu layak disayang.",
    "karena kamu selalu berusaha jadi versi terbaik dirimu.",
    "karena kamu adalah rumah buat beberapa orang.",
    "karena kamu itu... ya kamu.",
    "dan itu udah lebih dari cukup."
  ],

  wishes: [
    "semoga tahun ini kamu lebih sering ketawa daripada overthinking.",
    "semoga tidurmu selalu nyenyak.",
    "semoga orang-orang baik terus datang ke hidupmu.",
    "semoga semua yang lagi kamu usahain pelan-pelan mulai kelihatan hasilnya.",
    "semoga kamu nggak terlalu keras sama diri sendiri.",
    "semoga selalu ada alasan kecil buat senyum setiap hari.",
    "semoga kesehatan selalu nemenin kamu.",
    "semoga hari-hari yang berat cepat lewat.",
    "semoga kamu makin bangga sama diri sendiri.",
    "dan semoga... tahun ini jadi salah satu tahun terbaik yang pernah kamu punya."
  ],

  timeCapsule: {
    targetDate: "2027-07-28",
    message:
      "hai, rahma setahun kemudian. gimana kabarnya? semoga sekarang kamu lagi ada di titik yang dulu cuma bisa kamu bayangin. kalau ternyata belum juga, nggak apa-apa. yang penting kamu masih jalan terus. semoga pas baca ini kamu bisa senyum dan bilang, 'ternyata aku udah sejauh ini ya.'"
  },

  stars: [
    "kamu hebat.",
    "hari ini jangan lupa senyum ya.",
    "minum air putih dulu.",
    "makasih ya udah bertahan sampai hari ini.",
    "kamu nggak sendirian kok.",
    "istirahat juga nggak apa-apa.",
    "aku bangga sama kamu.",
    "semoga besok lebih ringan.",
    "jangan lupa makan ya.",
    "kamu cukup.",
    "semuanya bakal baik-baik aja.",
    "peluk virtual. 🤍",
    "jangan begadang terus.",
    "tetap jadi diri kamu sendiri ya.",
    "hari ini kamu keren.",
    "masih banyak hal baik yang nunggu kamu.",
    "nggak semua hal harus kamu pikirin sendiri.",
    "tarik napas dulu.",
    "kamu layak bahagia.",
    "terima kasih udah jadi kamu.",
    "semoga harimu menyenangkan.",
    "percaya sama dirimu sendiri ya.",
    "sedikit demi sedikit juga tetap maju.",
    "kamu lebih kuat dari yang kamu kira.",
    "boleh capek, tapi jangan nyerah.",
    "aku selalu doain yang baik-baik buat kamu.",
    "semoga semua mimpimu nemu jalannya.",
    "hari ini spesial, sama kayak kamu.",
    "senyum lagi dong. 😊",
    "sekali lagi... selamat ulang tahun."
  ],

  symbolicGifts: [
    {
      name: "Kesehatan",
      icon: "Heart",
      desc: "biar badanmu tetap kuat dan kamu bisa menikmati banyak hal seru di depan nanti."
    },
    {
      name: "Ketenangan",
      icon: "Shield",
      desc: "buat hari-hari ketika isi kepala lagi rame dan kamu cuma butuh sedikit jeda."
    },
    {
      name: "Kebahagiaan",
      icon: "Smile",
      desc: "semoga ada lebih banyak tawa kecil yang datang tanpa perlu dicari."
    },
    {
      name: "Keberanian",
      icon: "Compass",
      desc: "buat melangkah ke tempat-tempat baru tanpa terlalu takut sama apa yang belum terjadi."
    },
    {
      name: "Kasih Sayang",
      icon: "Sparkles",
      desc: "semoga kamu selalu dikelilingi orang-orang yang tulus sayang sama kamu."
    },
    {
      name: "Harapan",
      icon: "Sun",
      desc: "biar selalu ada alasan buat bangun dan percaya kalau besok bisa lebih baik."
    }
  ],

  finalMessage: {
    cakePrompt:
      "tiup lilinnya dulu ya... siapa tahu doa yang kamu simpan hari ini pelan-pelan jadi kenyataan. 🎂",

    subText:
      "makasih ya, udah baca semuanya sampai akhir. semoga halaman kecil ini bisa jadi salah satu hal yang bikin kamu senyum hari ini. sekali lagi... selamat ulang tahun, rahma. 🤍"
  }
};