/* ==========================================================================
   Gintama Profiles — Lore, Series Stats, Story Arcs, Factions & Trivia Quiz
   Zero-CORS client-side data module
   ========================================================================== */

(function () {
  "use strict";

  window.GintamaData = window.GintamaData || {};

  window.GintamaData.seriesStats = [
    { label: "Manga Serialization", value: "2003–2019", detail: "Weekly Shonen Jump" },
    { label: "Manga Chapters", value: "704", detail: "77 Collected Volumes" },
    { label: "Anime Episodes", value: "367", detail: "Plus Movies & OVAs" },
    { label: "Featured Profiles", value: "13", detail: "Across 5 Edo Factions" }
  ];

  window.GintamaData.factions = [
    {
      id: "yorozuya",
      name: "Yorozuya Gin-chan",
      japaneseName: "万事屋銀ちゃん",
      motto: "We'll do anything for the right price (rent overdue).",
      description: "Gintoki Sakata's odd-jobs agency perched above Otose's Snack House in Kabukicho. Chaotic, perpetually broke, and unstoppable whenever someone they care about is in trouble.",
      color: "#38d9a9"
    },
    {
      id: "shinsengumi",
      name: "Shinsengumi",
      japaneseName: "真選組",
      motto: "Sworn Wolves of Mibu — Protectors of Edo's Peace.",
      description: "The Bakufu's elite special police force led by Commander Kondo, Vice-Commander Hijikata, and Captain Okita. Half deadly samurai squad, half mayonnaise-and-bazooka comedy troupe.",
      color: "#f4c46b"
    },
    {
      id: "jouishishi",
      name: "Jouishishi & Kaientai",
      japaneseName: "攘夷志士・快援隊",
      motto: "Reforming Edo through conviction, disguises, and galactic trade.",
      description: "Former Joui War patriots walking divergent paths—from Katsura's eccentric underground movement with Elizabeth to Sakamoto's interstellar Kaientai merchant fleet.",
      color: "#2dd4bf"
    },
    {
      id: "kiheitai",
      name: "Kiheitai",
      japaneseName: "鬼兵隊",
      motto: "Burn down the rotten world to avenge what was lost.",
      description: "Shinsuke Takasugi's radical, razor-focused rebel militia operating in the shadows of Edo and space, relentlessly challenging the corrupt Bakufu and the Tendoshu.",
      color: "#c084fc"
    },
    {
      id: "kabukicho",
      name: "Kabukicho & Yoshiwara",
      japaneseName: "かぶき町・吉原",
      motto: "The beating heart of Edo's streets and hidden quarters.",
      description: "The resilient neighbors, guardians, dojo heirs, Hyakka protectors, and lovable misfits who turn Kabukicho and Yoshiwara into a home worth fighting for.",
      color: "#f472b6"
    }
  ];

  window.GintamaData.arcs = [
    {
      id: "benizakura",
      title: "Benizakura Arc",
      episodes: "Episodes 58–61",
      category: "serious",
      summary: "Gintama's first full-scale serious arc introduces the cursed bio-mechanical sword Benizakura, reuniting Gintoki and Katsura against Takasugi's Kiheitai.",
      featuredCharacters: ["gintoki", "katsura", "takasugi", "kagura", "shinpachi"]
    },
    {
      id: "yagyu",
      title: "Yagyu Arc",
      episodes: "Episodes 76–81",
      category: "hybrid",
      summary: "When Otae is whisked away to the prestigious Yagyu estate, Yorozuya and the Shinsengumi team up for a wild clash combining sword duels with the legendary toilet-paper standoff.",
      featuredCharacters: ["otae", "shinpachi", "gintoki", "kondo", "hijikata", "okita"]
    },
    {
      id: "mitsuba",
      title: "Mitsuba Arc",
      episodes: "Episodes 86–87",
      category: "serious",
      summary: "A brief yet devastatingly heartfelt two-episode masterpiece exploring Sougo Okita's elder sister Mitsuba and the unspoken devotion of Toshiro Hijikata.",
      featuredCharacters: ["hijikata", "okita", "kondo", "gintoki"]
    },
    {
      id: "shinsengumi-crisis",
      title: "Shinsengumi Crisis Arc",
      episodes: "Episodes 101–105",
      category: "hybrid",
      summary: "A cursed blade turns Hijikata into otaku 'Tosshi' just as advisor Ito Kamotaro plots a coup inside the Shinsengumi—culminating in an unforgettable train showdown.",
      featuredCharacters: ["hijikata", "kondo", "okita", "gintoki", "takasugi"]
    },
    {
      id: "yoshiwara",
      title: "Yoshiwara in Flames Arc",
      episodes: "Episodes 139–146",
      category: "serious",
      summary: "Yorozuya descends into the sunless underground city of Yoshiwara alongside Tsukuyo to confront Night King Hosen and Kagura's ruthless brother Kamui.",
      featuredCharacters: ["gintoki", "kagura", "shinpachi", "tsukuyo"]
    },
    {
      id: "popularity-poll",
      title: "Character Popularity Poll Arc",
      episodes: "Episodes 182–184",
      category: "comedy",
      summary: "Pure fourth-wall anarchy: the cast goes to war over their real-life Shonen Jump popularity rankings, complete with Microsoft Paint openings and Shinpachi forever stuck at #8.",
      featuredCharacters: ["shinpachi", "gintoki", "kagura", "otae", "tsukuyo", "hasegawa"]
    },
    {
      id: "four-devas",
      title: "Kabukicho Four Devas Arc",
      episodes: "Episodes 210–214",
      category: "serious",
      summary: "A brutal turf war erupts across Kabukicho after an attack on Otose, forcing Gintoki to confront his past oath while the entire district rallies together.",
      featuredCharacters: ["gintoki", "kagura", "shinpachi", "otae", "hasegawa"]
    },
    {
      id: "courtesan",
      title: "Courtesan of a Nation Arc",
      episodes: "Episodes 257–261",
      category: "serious",
      summary: "A promise kept beneath a winter moon drags Yorozuya, Tsukuyo, and the Shinsengumi into a palace conspiracy that exposes the shadow masters of Edo.",
      featuredCharacters: ["gintoki", "tsukuyo", "kagura", "shinpachi", "hijikata"]
    },
    {
      id: "shogun-assassination",
      title: "Shogun Assassination Arc",
      episodes: "Episodes 300–307",
      category: "serious",
      summary: "The turning point of the entire series: Yorozuya, the Shinsengumi, and ninja allies escort the Shogun out of Edo, culminating in the iconic Gintoki vs. Takasugi duel.",
      featuredCharacters: ["gintoki", "takasugi", "kagura", "okita", "hijikata"]
    },
    {
      id: "silver-soul",
      title: "Farewell Shinsengumi & Silver Soul Arcs",
      episodes: "Episodes 308–367",
      category: "serious",
      summary: "All factions of Edo—Yorozuya, Shinsengumi, Jouishishi, Kaientai, Kiheitai, and Kabukicho—unite for the grand, hilarious, and tear-jerking final battle for Earth.",
      featuredCharacters: ["gintoki", "kagura", "shinpachi", "sadaharu", "kondo", "hijikata", "katsura", "sakamoto", "takasugi"]
    }
  ];

  window.GintamaData.quiz = [
    {
      id: "qz-1",
      question: "What is engraved on Gintoki Sakata's signature wooden sword (bokuto)?",
      options: ["Mount Fuji", "Lake Toya", "Silver Soul", "Kabukicho"],
      answerIndex: 1,
      explanation: "Gintoki's wooden sword is famously engraved with 'Lake Toya' (洞爺湖), a Hokkaido souvenir he replaces via TV shopping."
    },
    {
      id: "qz-2",
      question: "Which snack is Kagura famously obsessed with eating throughout the series?",
      options: ["Mayonnaise on rice", "Sukonbu (pickled seaweed)", "Red bean soup", "Otae's tamagoyaki"],
      answerIndex: 1,
      explanation: "Kagura practically lives on sukonbu (pickled kelp/seaweed) alongside massive bowls of rice."
    },
    {
      id: "qz-3",
      question: "According to Gintama's longest-running joke, what makes up 95% of Shinpachi Shimura?",
      options: ["His wooden shinai", "Otsu-chan merch", "His pair of glasses", "His dojo uniform"],
      answerIndex: 2,
      explanation: "The cast constantly jokes that Shinpachi is 95% glasses and that the human body is merely a glasses stand!"
    },
    {
      id: "qz-4",
      question: "What does Kotaro Katsura immediately shout whenever someone calls him 'Zura'?",
      options: [
        "\"Zura ja nai, Elizabeth da!\"",
        "\"Zura ja nai, Katsura da!\"",
        "\"Runaway Kotaro has arrived!\"",
        "\"I'm only on standby!\""
      ],
      answerIndex: 1,
      explanation: "'Zura ja nai, Katsura da!' ('It's not Zura, it's Katsura!') is his iconic reflex catchphrase."
    },
    {
      id: "qz-5",
      question: "What bizarre condiment does Shinsengumi Vice-Commander Hijikata pile onto every meal?",
      options: ["Tabasco sauce", "Wasabi paste", "Mayonnaise", "Sweet soy glaze"],
      answerIndex: 2,
      explanation: "The legendary 'Hijikata Special' is an entire mountain of mayonnaise squeezed onto plain white rice."
    },
    {
      id: "qz-6",
      question: "What triggers Sadaharu to transform into his giant, red-eyed Inugami form?",
      options: ["Eating sukonbu", "Drinking strawberry milk", "Hearing a police siren", "Smelling mayonnaise"],
      answerIndex: 1,
      explanation: "Giving Sadaharu strawberry milk awakens his colossal, terrifying guardian deity form!"
    },
    {
      id: "qz-7",
      question: "Who is the mangaka who created Gintama?",
      options: ["Eiichiro Oda", "Hideaki Sorachi", "Tite Kubo", "Akira Toriyama"],
      answerIndex: 1,
      explanation: "Hideaki Sorachi—often self-depicted as a lovable cheesecake-eating gorilla—created Gintama in 2003."
    },
    {
      id: "qz-8",
      question: "What happens whenever Tsukuyo consumes even a tiny amount of alcohol?",
      options: [
        "She falls peacefully asleep",
        "She becomes wildly chaotic and destructive",
        "She starts speaking fluent English",
        "She challenges Hijikata to a mayo contest"
      ],
      answerIndex: 1,
      explanation: "Tsukuyo has zero alcohol tolerance—even a single whiskey bonbon turns the composed Hyakka leader into a comedic hurricane."
    }
  ];

  window.GintamaData.quizRanks = [
    {
      minScore: 0,
      maxScore: 2,
      rank: "Cardboard Box MADAO",
      comment: "Don't worry—even Madao blooms eventually! Revisit the Profiles page and try again."
    },
    {
      minScore: 3,
      maxScore: 5,
      rank: "Shinpachi's Spare Glasses",
      comment: "Solid Kabukicho street smarts! You've definitely survived a few Yorozuya odd jobs."
    },
    {
      minScore: 6,
      maxScore: 7,
      rank: "Shinsengumi Division Captain",
      comment: "Impressive! Hijikata approves (as long as you add extra mayonnaise)."
    },
    {
      minScore: 8,
      maxScore: 8,
      rank: "Shiroyasha — Silver Soul Legend",
      comment: "100% perfection! Hideaki Sorachi himself would toss you a strawberry parfait."
    }
  ];
})();
