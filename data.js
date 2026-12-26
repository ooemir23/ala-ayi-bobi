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
    { id: 'blush', label: 'Allık', emoji: '😊' },
    { id: 'stars', label: 'Yıldız', emoji: '✨' },
    { id: 'hearts', label: 'Kalp', emoji: '💖' },
    { id: 'freckles', label: 'Çil', emoji: '••' }
  ];

  const OUTFIT_STYLES = [
    { id: 'jersey', label: 'Forma', emoji: '👕' },
    { id: 'hoodie', label: 'Kapüşon', emoji: '🧥' },
    { id: 'hero', label: 'Süper', emoji: '🦸' },
    { id: 'royal', label: 'Kraliyet', emoji: '🤴' },
    { id: 'overalls', label: 'Tulum', emoji: '👖' },
    { id: 'astro', label: 'Astronot', emoji: '👨‍🚀' }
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
    { id: 'headband', label: 'Bant', emoji: '🎗️' },
    { id: 'crown', label: 'Altın Taç', emoji: '👑' },
    { id: 'cap', label: 'Şapka', emoji: '🧢' },
    { id: 'bow', label: 'Fiyonk', emoji: '🎀' },
    { id: 'flower', label: 'Çiçek', emoji: '🌸' },
    { id: 'none', label: 'Yok', emoji: '🐻' }
  ];

  const GLASSES_OPTIONS = [
    { id: 'none', label: 'Yok', emoji: '🙂' },
    { id: 'shades', label: 'Güneş', emoji: '🕶' },
    { id: 'stars', label: 'Yıldız', emoji: '⭐' },
    { id: 'round', label: 'Yuvarlak', emoji: '👓' }
  ];

  const BALL_OPTIONS = [
    { id: 'beach', label: 'Plaj', emoji: '🏐' },
    { id: 'rainbow', label: 'Gökkuşağı', emoji: '🌈' },
    { id: 'watermelon', label: 'Karpuz', emoji: '🍉' },
    { id: 'galaxy', label: 'Galaksi', emoji: '🪐' },
    { id: 'gold', label: 'Altın', emoji: '🥇' },
    { id: 'paw', label: 'Pati', emoji: '🐾' }
  ];

  const TRAIL_OPTIONS = [
    { id: 'classic', label: 'Klasik', emoji: '⚪' },
    { id: 'rainbow', label: 'Renkli', emoji: '🌈' },
    { id: 'stardust', label: 'Yıldız Tozu', emoji: '✨' },
    { id: 'hearts', label: 'Kalp', emoji: '💗' }
  ];

  const ARENA_OPTIONS = [
    { id: 'beach', label: 'Plaj', emoji: '🏖' },
    { id: 'park', label: 'Park', emoji: '🌳' },
    { id: 'space', label: 'Uzay', emoji: '🚀' },
    { id: 'candy', label: 'Şeker', emoji: '🍬' },
    { id: 'snow', label: 'Kar', emoji: '❄️' },
    { id: 'gym', label: 'Salon', emoji: '🏟' }
  ];

  const ATMOSPHERE_OPTIONS = [
    { id: 'auto', label: 'Doğal', emoji: '☀️' },
    { id: 'sunset', label: 'Gün Bat.', emoji: '🌅' },
    { id: 'night', label: 'Gece', emoji: '🌙' },
    { id: 'festive', label: 'Şenlik', emoji: '🎊' }
  ];

  const HIT_EFFECT_OPTIONS = [
    { id: 'stars', label: 'Yıldız', emoji: '✨' },
    { id: 'hearts', label: 'Kalp', emoji: '💖' },
    { id: 'rainbow', label: 'Konfeti', emoji: '🌈' },
    { id: 'bubbles', label: 'Balon', emoji: '🫧' }
  ];

  const SPEED_OPTIONS = [
    { id: 'chill', label: 'Rahat', emoji: '🐢', minG: 420, maxG: 1050, ramp: 16, perfectDist: 28, goodDist: 68 },
    { id: 'normal', label: 'Normal', emoji: '🐻', minG: 500, maxG: 1380, ramp: 22, perfectDist: 22, goodDist: 56 },
    { id: 'fast', label: 'Hızlı', emoji: '⚡', minG: 620, maxG: 1700, ramp: 28, perfectDist: 19, goodDist: 50 }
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

  // Rebalanced challenging reward curve calibrated to +1/+2/+3/+4/+5 scoring
  const REWARDS = [
    {
      id: 'score_15',
      title: 'İlk Kıvılcım',
      emoji: '🧢',
      type: 'bestScore',
      target: 15,
      reqLabel: '15 Skor',
      unlocks: [
        { key: 'hat', value: 'cap', label: '🧢 Şapka' },
        { key: 'outfitColor', value: 'yellow', label: '🟡 Sarı Renk' }
      ]
    },
    {
      id: 'score_30',
      title: 'Park Şampiyonu',
      emoji: '🌳',
      type: 'bestScore',
      target: 30,
      reqLabel: '30 Skor',
      unlocks: [
        { key: 'arena', value: 'park', label: '🌳 Park Sahası' },
        { key: 'outfitColor', value: 'emerald', label: '🟢 Yeşil Renk' }
      ]
    },
    {
      id: 'total_40',
      title: 'Tatlı Pati',
      emoji: '🎀',
      type: 'totalHits',
      target: 40,
      reqLabel: '40 Toplam Pas',
      unlocks: [
        { key: 'hat', value: 'bow', label: '🎀 Fiyonk' },
        { key: 'cheeks', value: 'hearts', label: '💖 Kalp Yanak' }
      ]
    },
    {
      id: 'score_50',
      title: 'Karpuz Partisi',
      emoji: '🍉',
      type: 'bestScore',
      target: 50,
      reqLabel: '50 Skor',
      unlocks: [
        { key: 'ballStyle', value: 'watermelon', label: '🍉 Karpuz Top' },
        { key: 'cheeks', value: 'stars', label: '✨ Yıldız Yanak' }
      ]
    },
    {
      id: 'score_75',
      title: 'Altın Taç!',
      emoji: '👑',
      type: 'bestScore',
      target: 75,
      reqLabel: '75 Skor',
      unlocks: [
        { key: 'hat', value: 'crown', label: '👑 Altın Taç' },
        { key: 'outfit', value: 'hoodie', label: '🧥 Kapüşonlu' },
        { key: 'outfitColor', value: 'purple', label: '🟣 Mor Renk' }
      ]
    },
    {
      id: 'total_100',
      title: 'Çilek Sever',
      emoji: '🍓',
      type: 'totalHits',
      target: 100,
      reqLabel: '100 Toplam Pas',
      unlocks: [
        { key: 'fur', value: 'berry', label: '🍓 Çilek Kürk' },
        { key: 'ballStyle', value: 'paw', label: '🐾 Pati Top' },
        { key: 'ballTrail', value: 'hearts', label: '💗 Kalp İzi' }
      ]
    },
    {
      id: 'score_100',
      title: 'Havalı Oyuncu',
      emoji: '🕶',
      type: 'bestScore',
      target: 100,
      reqLabel: '100 Skor',
      unlocks: [
        { key: 'glasses', value: 'shades', label: '🕶 Güneş Gözlüğü' },
        { key: 'ballTrail', value: 'rainbow', label: '🌈 Renkli İz' }
      ]
    },
    {
      id: 'perfect_5',
      title: 'Tam İsabet Ustası',
      emoji: '🎯',
      type: 'bestPerfectStreak',
      target: 5,
      reqLabel: '5 Mükemmel Seri',
      unlocks: [
        { key: 'fur', value: 'cocoa', label: '🍫 Kakao Kürk' },
        { key: 'glasses', value: 'round', label: '👓 Yuvarlak Gözlük' },
        { key: 'cheeks', value: 'freckles', label: '•• Çil Yanak' }
      ]
    },
    {
      id: 'score_135',
      title: 'Panda & Şeker!',
      emoji: '🐼',
      type: 'bestScore',
      target: 135,
      reqLabel: '135 Skor',
      unlocks: [
        { key: 'fur', value: 'panda', label: '🐼 Panda Bobi' },
        { key: 'arena', value: 'candy', label: '🍬 Şeker Sahası' }
      ]
    },
    {
      id: 'total_200',
      title: 'Bahçe Dostu',
      emoji: '🌸',
      type: 'totalHits',
      target: 200,
      reqLabel: '200 Toplam Pas',
      unlocks: [
        { key: 'outfit', value: 'overalls', label: '👖 Tulum' },
        { key: 'hat', value: 'flower', label: '🌸 Çiçek Tacı' },
        { key: 'hitEffect', value: 'bubbles', label: '🫧 Balon Efekti' }
      ]
    },
    {
      id: 'score_175',
      title: 'Gökkuşağı Yıldızı',
      emoji: '🌈',
      type: 'bestScore',
      target: 175,
      reqLabel: '175 Skor',
      unlocks: [
        { key: 'ballStyle', value: 'rainbow', label: '🌈 Gökkuşağı Top' },
        { key: 'hitEffect', value: 'hearts', label: '💖 Kalp Efekti' }
      ]
    },
    {
      id: 'score_220',
      title: 'Süper Kahraman',
      emoji: '🦸',
      type: 'bestScore',
      target: 220,
      reqLabel: '220 Skor',
      unlocks: [
        { key: 'outfit', value: 'hero', label: '🦸 Süper Kıyafet' },
        { key: 'atmosphere', value: 'sunset', label: '🌅 Gün Batımı' },
        { key: 'outfitColor', value: 'navy', label: '🔵 Lacivert Renk' }
      ]
    },
    {
      id: 'total_350',
      title: 'Lavanta Rüyası',
      emoji: '💜',
      type: 'totalHits',
      target: 350,
      reqLabel: '350 Toplam Pas',
      unlocks: [
        { key: 'fur', value: 'lavender', label: '💜 Lavanta Kürk' },
        { key: 'glasses', value: 'stars', label: '⭐ Yıldız Gözlük' },
        { key: 'ballTrail', value: 'stardust', label: '✨ Yıldız Tozu İzi' }
      ]
    },
    {
      id: 'score_275',
      title: 'Kutup Macerası',
      emoji: '❄️',
      type: 'bestScore',
      target: 275,
      reqLabel: '275 Skor',
      unlocks: [
        { key: 'fur', value: 'polar', label: '🐻‍❄️ Kutup Ayısı' },
        { key: 'arena', value: 'snow', label: '❄️ Kar Sahası' },
        { key: 'atmosphere', value: 'night', label: '🌙 Gece' }
      ]
    },
    {
      id: 'score_350',
      title: 'Uzay Kaşifi',
      emoji: '🚀',
      type: 'bestScore',
      target: 350,
      reqLabel: '350 Skor',
      unlocks: [
        { key: 'arena', value: 'space', label: '🚀 Uzay Sahası' },
        { key: 'outfit', value: 'astro', label: '👨‍🚀 Astronot' },
        { key: 'ballStyle', value: 'galaxy', label: '🪐 Galaksi Top' }
      ]
    },
    {
      id: 'champion_500',
      title: 'Büyük Şampiyon',
      emoji: '🏆',
      type: 'bestScoreOrTotal',
      targetScore: 500,
      targetTotal: 600,
      reqLabel: '500 Skor veya 600 Pas',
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
    { id: 'd_score_40', label: 'Tek oyunda 40 skor yap', metric: 'bestScoreToday', target: 40, emoji: '🏐' },
    { id: 'd_hits_60', label: 'Bugün toplam 60 pas at', metric: 'hitsToday', target: 60, emoji: '🐾' },
    { id: 'd_perf_8', label: 'Bugün 8 Mükemmel vuruş yap', metric: 'perfectsToday', target: 8, emoji: '✨' }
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
