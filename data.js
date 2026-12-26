(function () {
  'use strict';

  const FUR_PRESETS = {
    classic: { label: 'Bal', main: '#b06d3b', dark: '#8c4f24', snout: '#f5d7b2', innerEar: '#f9a8d4', panda: false },
    polar: { label: 'Kutup', main: '#f1f5f9', dark: '#94a3b8', snout: '#ffffff', innerEar: '#fda4af', panda: false },
    panda: { label: 'Panda', main: '#f8fafc', dark: '#334155', snout: '#ffffff', innerEar: '#475569', panda: true, patch: '#1e293b' },
    cocoa: { label: 'Kakao', main: '#6d4c3d', dark: '#4e342e', snout: '#d7b49e', innerEar: '#f48fb1', panda: false },
    berry: { label: 'Çilek', main: '#f9a8d4', dark: '#db2777', snout: '#fce7f3', innerEar: '#fdf2f8', panda: false },
    lavender: { label: 'Lavanta', main: '#c4b5fd', dark: '#7c3aed', snout: '#ede9fe', innerEar: '#f5d0fe', panda: false }
  };

  const CHEEK_PRESETS = [
    { id: 'blush', label: '😊 Allık' },
    { id: 'stars', label: '✨ Yıldız' },
    { id: 'hearts', label: '💖 Kalp' },
    { id: 'freckles', label: '•• Çil' }
  ];

  const OUTFIT_STYLES = [
    { id: 'jersey', label: 'Forma' },
    { id: 'hoodie', label: 'Kapüşon' },
    { id: 'hero', label: 'Süper' },
    { id: 'royal', label: 'Kraliyet' },
    { id: 'overalls', label: 'Tulum' },
    { id: 'astro', label: 'Astronot' }
  ];

  const OUTFIT_COLORS = {
    orange: { label: 'Turuncu', main: '#f97316', dark: '#c2410c', light: '#ffedd5', accent: '#ef4444' },
    sky: { label: 'Mavi', main: '#0ea5e9', dark: '#0369a1', light: '#e0f2fe', accent: '#0284c7' },
    pink: { label: 'Pembe', main: '#ec4899', dark: '#be185d', light: '#fce7f3', accent: '#f43f5e' },
    emerald: { label: 'Yeşil', main: '#10b981', dark: '#047857', light: '#d1fae5', accent: '#059669' },
    purple: { label: 'Mor', main: '#8b5cf6', dark: '#6d28d9', light: '#ede9fe', accent: '#7c3aed' },
    yellow: { label: 'Sarı', main: '#eab308', dark: '#a16207', light: '#fef9c3', accent: '#f97316' },
    navy: { label: 'Lacivert', main: '#334155', dark: '#0f172a', light: '#e2e8f0', accent: '#ef4444' }
  };

  const HAT_OPTIONS = [
    { id: 'headband', label: 'Bant' },
    { id: 'crown', label: '👑 Taç' },
    { id: 'cap', label: '🧢 Şapka' },
    { id: 'bow', label: '🎀 Fiyonk' },
    { id: 'flower', label: '🌸 Çiçek' },
    { id: 'none', label: 'Yok' }
  ];

  const GLASSES_OPTIONS = [
    { id: 'none', label: 'Yok' },
    { id: 'shades', label: '🕶 Güneş' },
    { id: 'stars', label: '⭐ Yıldız' },
    { id: 'round', label: '👓 Yuvarlak' }
  ];

  const BALL_OPTIONS = [
    { id: 'beach', label: 'Plaj' },
    { id: 'rainbow', label: 'Gökkuşağı' },
    { id: 'watermelon', label: 'Karpuz' },
    { id: 'galaxy', label: 'Galaksi' },
    { id: 'gold', label: 'Altın' },
    { id: 'paw', label: 'Pati' }
  ];

  const TRAIL_OPTIONS = [
    { id: 'classic', label: 'Klasik' },
    { id: 'rainbow', label: 'Renkli' },
    { id: 'stardust', label: 'Yıldız' },
    { id: 'hearts', label: 'Kalp' }
  ];

  const ARENA_OPTIONS = [
    { id: 'beach', label: '🏖 Plaj' },
    { id: 'park', label: '🌳 Park' },
    { id: 'space', label: '🚀 Uzay' },
    { id: 'candy', label: '🍬 Şeker' },
    { id: 'snow', label: '❄️ Kar' },
    { id: 'gym', label: '🏟 Salon' }
  ];

  const ATMOSPHERE_OPTIONS = [
    { id: 'auto', label: 'Doğal' },
    { id: 'sunset', label: 'Gün Bat.' },
    { id: 'night', label: 'Gece' },
    { id: 'festive', label: 'Şenlik' }
  ];

  const HIT_EFFECT_OPTIONS = [
    { id: 'stars', label: '✨ Yıldız' },
    { id: 'hearts', label: '💖 Kalp' },
    { id: 'rainbow', label: '🌈 Konfeti' },
    { id: 'bubbles', label: '🫧 Balon' }
  ];

  const SPEED_OPTIONS = [
    { id: 'chill', label: '🐢 Rahat', minG: 420, maxG: 1050, ramp: 16, perfectDist: 28, goodDist: 68 },
    { id: 'normal', label: '🐻 Normal', minG: 500, maxG: 1380, ramp: 22, perfectDist: 22, goodDist: 56 },
    { id: 'fast', label: '⚡ Hızlı', minG: 620, maxG: 1700, ramp: 28, perfectDist: 19, goodDist: 50 }
  ];

  const DEFAULT_CUSTOM = {
    fur: 'classic',
    cheeks: 'blush',
    playerName: 'Ala',
    outfit: 'jersey',
    outfitColor: 'orange',
    hat: 'headband',
    glasses: 'none',
    ballStyle: 'beach',
    ballTrail: 'classic',
    arena: 'beach',
    atmosphere: 'auto',
    hitEffect: 'stars',
    speed: 'normal'
  };

  const STARTER_UNLOCKS = {
    fur: ['classic'],
    cheeks: ['blush'],
    outfit: ['jersey'],
    outfitColor: ['orange', 'sky', 'pink'],
    hat: ['headband', 'none'],
    glasses: ['none'],
    ballStyle: ['beach'],
    ballTrail: ['classic'],
    arena: ['beach'],
    atmosphere: ['auto'],
    hitEffect: ['stars'],
    speed: ['chill', 'normal', 'fast']
  };

  // 16 rewarding milestones covering 100% of remaining customization items
  const REWARDS = [
    {
      id: 'score_3',
      title: 'İlk Kıvılcım',
      emoji: '🧢',
      type: 'bestScore',
      target: 3,
      reqLabel: '3 Skor',
      unlocks: [
        { key: 'hat', value: 'cap', label: '🧢 Şapka' },
        { key: 'outfitColor', value: 'yellow', label: '🟡 Sarı Renk' }
      ]
    },
    {
      id: 'score_5',
      title: 'Park Şampiyonu',
      emoji: '🌳',
      type: 'bestScore',
      target: 5,
      reqLabel: '5 Skor',
      unlocks: [
        { key: 'arena', value: 'park', label: '🌳 Park Sahası' },
        { key: 'outfitColor', value: 'emerald', label: '🟢 Yeşil Renk' }
      ]
    },
    {
      id: 'score_8',
      title: 'Karpuz Partisi',
      emoji: '🍉',
      type: 'bestScore',
      target: 8,
      reqLabel: '8 Skor',
      unlocks: [
        { key: 'ballStyle', value: 'watermelon', label: '🍉 Karpuz Top' },
        { key: 'cheeks', value: 'stars', label: '✨ Yıldız Yanak' }
      ]
    },
    {
      id: 'score_10',
      title: 'Altın Taç!',
      emoji: '👑',
      type: 'bestScore',
      target: 10,
      reqLabel: '10 Skor',
      unlocks: [
        { key: 'hat', value: 'crown', label: '👑 Altın Taç' },
        { key: 'outfit', value: 'hoodie', label: '🧥 Kapüşonlu' },
        { key: 'outfitColor', value: 'purple', label: '🟣 Mor Renk' }
      ]
    },
    {
      id: 'total_15',
      title: 'Tatlı Pati',
      emoji: '🎀',
      type: 'totalHits',
      target: 15,
      reqLabel: '15 Toplam Pas',
      unlocks: [
        { key: 'hat', value: 'bow', label: '🎀 Fiyonk' },
        { key: 'cheeks', value: 'hearts', label: '💖 Kalp Yanak' }
      ]
    },
    {
      id: 'score_12',
      title: 'Havalı Oyuncu',
      emoji: '🕶',
      type: 'bestScore',
      target: 12,
      reqLabel: '12 Skor',
      unlocks: [
        { key: 'glasses', value: 'shades', label: '🕶 Güneş Gözlüğü' },
        { key: 'ballTrail', value: 'rainbow', label: '🌈 Renkli İz' }
      ]
    },
    {
      id: 'score_15',
      title: 'Panda & Şeker!',
      emoji: '🐼',
      type: 'bestScore',
      target: 15,
      reqLabel: '15 Skor',
      unlocks: [
        { key: 'fur', value: 'panda', label: '🐼 Panda Bobi' },
        { key: 'arena', value: 'candy', label: '🍬 Şeker Sahası' }
      ]
    },
    {
      id: 'total_30',
      title: 'Çilek Sever',
      emoji: '🍓',
      type: 'totalHits',
      target: 30,
      reqLabel: '30 Toplam Pas',
      unlocks: [
        { key: 'fur', value: 'berry', label: '🍓 Çilek Kürk' },
        { key: 'ballStyle', value: 'paw', label: '🐾 Pati Top' },
        { key: 'ballTrail', value: 'hearts', label: '💗 Kalp İzi' }
      ]
    },
    {
      id: 'score_18',
      title: 'Gökkuşağı Yıldızı',
      emoji: '🌈',
      type: 'bestScore',
      target: 18,
      reqLabel: '18 Skor',
      unlocks: [
        { key: 'ballStyle', value: 'rainbow', label: '🌈 Gökkuşağı Top' },
        { key: 'hitEffect', value: 'hearts', label: '💖 Kalp Efekti' }
      ]
    },
    {
      id: 'score_20',
      title: 'Süper Kahraman',
      emoji: '🦸',
      type: 'bestScore',
      target: 20,
      reqLabel: '20 Skor',
      unlocks: [
        { key: 'outfit', value: 'hero', label: '🦸 Süper Kıyafet' },
        { key: 'atmosphere', value: 'sunset', label: '🌅 Gün Batımı' },
        { key: 'outfitColor', value: 'navy', label: '🔵 Lacivert Renk' }
      ]
    },
    {
      id: 'perfect_3',
      title: 'Tam İsabet Ustası',
      emoji: '🎯',
      type: 'bestPerfectStreak',
      target: 3,
      reqLabel: '3 Mükemmel Seri',
      unlocks: [
        { key: 'fur', value: 'cocoa', label: '🍫 Kakao Kürk' },
        { key: 'glasses', value: 'round', label: '👓 Yuvarlak Gözlük' },
        { key: 'cheeks', value: 'freckles', label: '•• Çil Yanak' }
      ]
    },
    {
      id: 'total_50',
      title: 'Bahçe Dostu',
      emoji: '🌸',
      type: 'totalHits',
      target: 50,
      reqLabel: '50 Toplam Pas',
      unlocks: [
        { key: 'outfit', value: 'overalls', label: '👖 Tulum' },
        { key: 'hat', value: 'flower', label: '🌸 Çiçek Tacı' },
        { key: 'hitEffect', value: 'bubbles', label: '🫧 Balon Efekti' }
      ]
    },
    {
      id: 'score_25',
      title: 'Kutup Macerası',
      emoji: '❄️',
      type: 'bestScore',
      target: 25,
      reqLabel: '25 Skor',
      unlocks: [
        { key: 'fur', value: 'polar', label: '🐻‍❄️ Kutup Ayısı' },
        { key: 'arena', value: 'snow', label: '❄️ Kar Sahası' },
        { key: 'atmosphere', value: 'night', label: '🌙 Gece' }
      ]
    },
    {
      id: 'total_80',
      title: 'Lavanta Rüyası',
      emoji: '💜',
      type: 'totalHits',
      target: 80,
      reqLabel: '80 Toplam Pas',
      unlocks: [
        { key: 'fur', value: 'lavender', label: '💜 Lavanta Kürk' },
        { key: 'glasses', value: 'stars', label: '⭐ Yıldız Gözlük' },
        { key: 'ballTrail', value: 'stardust', label: '✨ Yıldız Tozu İzi' }
      ]
    },
    {
      id: 'score_30',
      title: 'Uzay Kaşifi',
      emoji: '🚀',
      type: 'bestScore',
      target: 30,
      reqLabel: '30 Skor',
      unlocks: [
        { key: 'arena', value: 'space', label: '🚀 Uzay Sahası' },
        { key: 'outfit', value: 'astro', label: '👨‍🚀 Astronot' },
        { key: 'ballStyle', value: 'galaxy', label: '🪐 Galaksi Top' }
      ]
    },
    {
      id: 'champion',
      title: 'Büyük Şampiyon',
      emoji: '🏆',
      type: 'bestScoreOrTotal',
      targetScore: 40,
      targetTotal: 120,
      reqLabel: '40 Skor veya 120 Pas',
      unlocks: [
        { key: 'ballStyle', value: 'gold', label: '🥇 Altın Top' },
        { key: 'arena', value: 'gym', label: '🏟 Salon Sahası' },
        { key: 'outfit', value: 'royal', label: '🤴 Kraliyet' },
        { key: 'atmosphere', value: 'festive', label: '🎊 Şenlik' },
        { key: 'hitEffect', value: 'rainbow', label: '🌈 Konfeti Efekti' }
      ]
    }
  ];

  const DAILY_MISSIONS_POOL = [
    { id: 'd_score_10', label: 'Tek oyunda 10 skor yap', metric: 'bestScoreToday', target: 10, emoji: '🏐' },
    { id: 'd_hits_25', label: 'Bugün toplam 25 pas at', metric: 'hitsToday', target: 25, emoji: '🐾' },
    { id: 'd_perf_3', label: 'Bugün 3 Mükemmel vuruş yap', metric: 'perfectsToday', target: 3, emoji: '✨' }
  ];

  const DIALOGUE = {
    ready: [
      'Merhaba {{name}}! Voleybol oynayalım mı? 🐻',
      'Hazır mısın {{name}}? Ekrana bas, başlıyoruz! 🏐'
    ],
    welcomeBack: [
      'Hoş geldin {{name}}! Bugün {{streak}}. günün! 🔥',
      'Seni çok özledim {{name}}! Yeni ödüllere hazır mısın? 🎁'
    ],
    start: [
      'Hadi başlayalım {{name}}! Sen harikasın! ✨',
      'Top havada {{name}}, tam elime gelince bas! 🏐'
    ],
    perfect: [
      'Mükemmel vuruş {{name}}! Tam elime geldi! 🌟',
      'Vay canına {{name}}! Voleybol yıldızısın! ✨',
      'İşte bu {{name}}! Çok tatlı bir pas! 💛',
      'Bravo {{name}}! Harika zamanlama! 🐻🎉',
      'Süpersin {{name}}! Kimse tutamaz seni! ⭐',
      'Tam isabet {{name}}! Patilerim bayıldı buna! 🐾'
    ],
    good: [
      '{{name}}, daha iyisini yapabilirsin! 💪',
      'Aferin {{name}}! Ama daha iyisini yapabilirsin! 💛',
      'Çok güzel {{name}}, devam et! 🏐',
      'Harika gidiyorsun {{name}}! Biraz daha odak! 🐻',
      'Tatlı bir vuruş {{name}}! Daha yükseğe! ✨',
      'İyi yakaladın {{name}}! Yeni rekor yakın! 🌟'
    ],
    milestone: [
      'Harikasın {{name}}! {{score}} oldu, durmak yok! 🔥',
      'Bobi seninle çok gurur duyuyor {{name}}! 🐻💖',
      'Efsanesin {{name}}! Bulutlara çıkıyoruz! ☁️✨'
    ],
    unlock: [
      'YAŞASIN {{name}}! "{{reward}}" ödülü açıldı! 🎁🎉',
      'Harikasın {{name}}! Yeni sürpriz: {{reward}}! ✨'
    ],
    locked: [
      'Bu ödül için {{req}} gerekiyor {{name}}! Kolayca yaparsın! 💪🐻',
      'Çok az kaldı {{name}}! {{req}} yapınca hemen açılır! 🎁✨'
    ],
    early: [
      'Biraz erken oldu {{name}}, elime gelsin! 🐾',
      'Azıcık daha bekle {{name}}, yakalayacaksın! 🐻',
      'Sabırlı ol {{name}}, top aşağı iniyor! 🏐'
    ],
    gameover: [
      'Olsun {{name}}! Daha iyisini yapabilirsin! 💛',
      'Üzülme {{name}}, bir dahakine rekor kırarsın! 🐻✨',
      'Çok yakındı {{name}}! Hadi tekrar deneyelim! 🏐',
      'Harika denemeydi {{name}}, daha iyisi geliyor! 🌟',
      'Bobi hep yanında {{name}}, yeniden başlayalım! 💖'
    ],
    newBest: [
      'YENİ REKOR {{name}}!! Seninle gurur duyuyorum! 🏆🎉'
    ],
    reactBear: [
      'Ayna karşısında pek tatlı oldum {{name}}! 🐻',
      'Bu halimle çok şirinim değil mi {{name}}? ✨'
    ],
    reactOutfit: [
      'Vay {{name}}, bu kıyafet bana çok yakıştı! 👕💛',
      'Modaya uyduk {{name}}! Hazırım! 🌟'
    ],
    reactAcc: [
      'Şıklığıma bak {{name}}! Çok havalıyım! 😎',
      'Bu süs tam benlik oldu {{name}}! 🎀✨'
    ],
    reactBall: [
      'Bu topa bayıldım {{name}}! 🏐🌟',
      'Hadi bu yeni topla rekor kıralım {{name}}! ✨'
    ],
    reactArena: [
      'Yeni sahamız harika {{name}}! 🏟️✨',
      'Bu ortamda oynamak çok keyifli {{name}}! 🌈'
    ],
    reactFx: [
      'Efektler göz kamaştırıyor {{name}}! ✨',
      'Her vuruş şenlik gibi olacak {{name}}! 🎉'
    ],
    reactRandom: [
      'Sürpriz kombin efsane oldu {{name}}! 🎲🌟'
    ]
  };

  window.BOBI_DATA = {
    FUR_PRESETS,
    CHEEK_PRESETS,
    OUTFIT_STYLES,
    OUTFIT_COLORS,
    HAT_OPTIONS,
    GLASSES_OPTIONS,
    BALL_OPTIONS,
    TRAIL_OPTIONS,
    ARENA_OPTIONS,
    ATMOSPHERE_OPTIONS,
    HIT_EFFECT_OPTIONS,
    SPEED_OPTIONS,
    DEFAULT_CUSTOM,
    STARTER_UNLOCKS,
    REWARDS,
    DAILY_MISSIONS_POOL,
    DIALOGUE
  };
})();
