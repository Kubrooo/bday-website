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
    targetDate: string; // YYYY-MM-DD format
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
  nickname: "Tuti",
  subTitle: "Halaman ini dibuat khusus untukmu.",
  introText: "Hari ini hari spesialmu. Aku membuat sesuatu yang sederhana, semoga bisa menemanimu sebentar hari ini.",
  openingLetter: {
    paragraphs: [
      "Hai Tuti,",
      "Selamat ulang tahun ya. Hari ini adalah harimu, dan aku cuma pengen ngasih sesuatu yang sedikit berbeda dari sekadar ucapan selamat biasa. Semoga ini nggak terasa terlalu berlebihan buatmu.",
      "Tahun ini mungkin berjalan dengan banyak cerita buatmu. Ada hari-hari yang menyenangkan, tapi aku yakin ada juga hari-hari yang melelahkan yang harus kamu lewati sendirian.",
      "Lewat tulisan-tulisan di halaman ini, aku cuma pengen mengingatkanmu tentang hal-hal baik yang ada di dalam dirimu. Hal-hal yang mungkin sering kamu lupakan saat kamu sedang sibuk atau merasa lelah.",
      "Scroll pelan-pelan ya. Anggap ini kado kecil dari aku yang bisa kamu buka kapan saja kamu butuh diingatkan bahwa kamu berharga."
    ]
  },
  admirations: [
    {
      title: "Caramu Tersenyum",
      desc: "Senyum yang tulus dan selalu berhasil bikin hari yang berantakan terasa jauh lebih tenang saat melihatnya."
    },
    {
      title: "Kesabaranmu",
      desc: "Bagaimana kamu mendengarkan orang lain dengan penuh perhatian, mencoba memahami tanpa buru-buru menghakimi."
    },
    {
      title: "Ketulusanmu",
      desc: "Kamu selalu peduli tanpa menuntut balasan. Itu terlihat dari bagaimana kamu memperlakukan orang-orang di sekitarmu."
    },
    {
      title: "Kerja Kerasmu",
      desc: "Melihatmu berjuang demi hal-hal yang kamu impikan. Kamu jarang mengeluh, tapi selalu menyelesaikannya dengan baik."
    },
    {
      title: "Suara Tawamu",
      desc: "Tawa yang renyah dan jujur. Suara yang selalu menyenangkan untuk didengar setelah hari panjang yang melelahkan."
    },
    {
      title: "Caramu Peduli",
      desc: "Hal-hal kecil seperti menanyakan kabar dengan tulus, remembering cerita-cerita kecil, dan selalu ada saat dibutuhkan."
    }
  ],
  secretLetters: [
    {
      title: "Tentang hari biasa...",
      text: "Sebenarnya, ada hari-hari di mana aku cuma ingin kirim pesan nanya kamu lagi ngapain, tapi aku urungkan karena takut mengganggu kesibukanmu. Aku cuma ingin tahu kalau kamu baik-baik saja dan harimu berjalan lancar."
    },
    {
      title: "Saat kamu merasa lelah...",
      text: "Aku sering lihat kamu kelihatan capek tapi tetap memaksakan diri untuk tersenyum dan membantu orang lain. Di saat-saat seperti itu, aku cuma ingin bilang kalau kamu boleh istirahat, kamu boleh mengeluh, dan kamu nggak harus selalu kuat."
    },
    {
      title: "Sebuah terima kasih...",
      text: "Terima kasih ya, sudah menjadi bagian dari hidup ini. Kehadiranmu, meskipun kadang lewat obrolan-obrolan singkat yang tidak seberapa, punya arti yang sangat besar buat aku. Semoga kehadiran website kecil ini bisa membuatmu tersenyum hari ini."
    }
  ],
  reasons: [
    "Caramu menyapa orang dengan ramah.",
    "Selalu membawa aura positif bahkan saat harimu sendiri sedang tidak mudah.",
    "Binar matamu saat membicarakan hal-hal yang benar-benar kamu sukai.",
    "Kamu adalah pendengar yang luar biasa menenangkan.",
    "Selera humormu yang kadang sederhana tapi selalu berhasil mencairkan suasana.",
    "Caramu mengingat hal-hal kecil yang pernah diceritakan orang lain.",
    "Nggak pernah ragu buat mengulurkan tangan kalau ada yang kesulitan.",
    "Bagaimana kamu menghargai setiap kebaikan kecil yang kamu terima.",
    "Kamu selalu jujur dengan apa yang kamu rasakan.",
    "Caramu meminta maaf dengan dewasa dan memaafkan dengan tulus.",
    "Semangatmu yang tidak mudah goyah oleh kegagalan kecil.",
    "Kamu memiliki selera musik yang hangat dan menenangkan.",
    "Bagaimana kamu bisa membuat orang di sekitarmu merasa dihargai.",
    "Kamu selalu berusaha melihat sisi baik dari setiap kejadian.",
    "Kehadiranmu yang secara alami membuat suasana terasa lebih damai.",
    "Caramu memberikan semangat tanpa terasa menggurui.",
    "Kamu mandiri, tapi tidak pernah sungkan meminta bantuan saat memang butuh.",
    "Cara berpakaianmu yang simpel namun selalu tampak rapi dan pas.",
    "Kamu adalah tempat bercerita yang paling aman dan bisa dipercaya.",
    "Karena kamu adalah kamu, dengan segala keunikan yang membuatmu istimewa."
  ],
  wishes: [
    "Semoga tidurmu malam ini dan malam-malam berikutnya selalu nyenyak.",
    "Semoga kamu dikelilingi oleh orang-orang yang tulus menyayangimu apa adanya.",
    "Semoga kamu nggak lupa untuk makan tepat waktu, sesibuk apa pun harimu.",
    "Semoga kamu menemukan alasan untuk tersenyum di setiap harinya, sekecil apa pun itu.",
    "Semoga semua kekhawatiran yang ada di kepalamu perlahan-lahan memudar.",
    "Semoga kamu selalu bangga dengan dirimu sendiri atas semua perjuangan yang sudah kamu lewati.",
    "Semoga jalan yang kamu pilih di depan sana terasa lebih lapang dan menyenangkan."
  ],
  timeCapsule: {
    targetDate: "2027-07-28", // Next birthday based on current system time (July 2026 -> July 2027)
    message: "Hai Tuti di masa depan. Semoga saat kamu membuka surat ini setahun kemudian, kamu sudah berada di tempat yang lebih baik, lebih damai dengan dirimu sendiri, dan sudah mencapai beberapa hal yang kamu impikan hari ini. Ingatlah bahwa kamu yang hari ini sedang berusaha keras demi masa depanmu itu."
  },
  stars: [
    "Kamu hebat.",
    "Nggak apa-apa kalau lagi lelah.",
    "Kamu sudah berjuang dengan sangat baik.",
    "Terima kasih ya sudah bertahan sampai sekarang.",
    "Aku di sini, selalu mendukungmu.",
    "Kamu berharga, jangan pernah lupakan itu.",
    "Semua akan membaik perlahan-lahan.",
    "Jangan lupa senyum hari ini ya.",
    "Kamu cukup, apa adanya dirimu.",
    "Jaga kesehatanmu baik-baik ya.",
    "Aku bangga banget sama kamu.",
    "Hari ini cuacanya menyenangkan, kan?",
    "Semoga harimu dipenuhi hal-hal baik.",
    "Kamu nggak pernah sendirian.",
    "Terima kasih atas senyum yang selalu kamu bagikan.",
    "Istirahatlah sebentar kalau semuanya terasa berat.",
    "Semesta punya banyak cara untuk membahagiakanmu.",
    "Kehadiranmu membawa kebahagiaan buat orang lain.",
    "Ada banyak hal menyenangkan yang sedang menantimu.",
    "Percayalah pada langkah yang sedang kamu ambil.",
    "Tidur yang nyenyak ya malam ini.",
    "Lakukan saja apa yang kamu bisa hari ini.",
    "Kamu dicintai, lebih dari yang kamu tahu.",
    "Bernapaslah dengan lega, semua akan baik-baik saja.",
    "Nggak apa-apa sesekali menangis untuk melepaskan penat.",
    "Hari esok selalu membawa harapan baru.",
    "Fokuslah pada hal-hal baik yang ada di depanmu.",
    "Aku selalu ada di pihakmu.",
    "Kamu adalah kado terindah bagi orang-orang terdekatmu.",
    "Sekali lagi, selamat ulang tahun ya."
  ],
  symbolicGifts: [
    {
      name: "Kesehatan",
      icon: "Heart",
      desc: "Agar langkahmu selalu ringan dan tubuhmu selalu kuat menjalani hari-hari yang panjang."
    },
    {
      name: "Kedamaian",
      icon: "Shield",
      desc: "Ketenangan hati di tengah segala kebisingan dunia, agar kepalamu tidak terlalu penuh dengan kekhawatiran."
    },
    {
      name: "Kebahagiaan",
      icon: "Smile",
      desc: "Tawa-tawa kecil yang tulus, baik saat kamu sedang sendirian menikmati harimu maupun saat bersama orang tersayang."
    },
    {
      name: "Keberanian",
      icon: "Compass",
      desc: "Untuk terus melangkah ke depan tanpa takut akan ketidakpastian, karena kamu tahu kamu selalu bisa melewatinya."
    },
    {
      name: "Kasih Sayang",
      icon: "Sparkles",
      desc: "Kehangatan tulus yang selalu mendekapmu erat di hari-hari yang mungkin terasa dingin atau sepi."
    },
    {
      name: "Harapan",
      icon: "Sun",
      desc: "Cahaya kecil yang tidak pernah padam di dalam dadamu, yang akan memandu jalanmu keluar saat semuanya tampak gelap."
    }
  ],
  finalMessage: {
    cakePrompt: "Ketuk lilinnya untuk meniup dan membuat permohonan...",
    subText: "Terima kasih sudah ada di dunia ini. Aku harap tahun ini memperlakukanmu dengan lebih lembut daripada tahun lalu. Selamat Ulang Tahun, Tuti Rahmawati."
  }
};
