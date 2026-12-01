/* ==========================================================================
   Gintama Profiles — Character Roster & Bespoke SVG Portrait Generator
   Zero-CORS client-side data module (works identically over file:// & HTTP)
   ========================================================================== */

(function () {
  "use strict";

  window.GintamaData = window.GintamaData || {};

  let svgInstanceCounter = 0;

  function escapeXml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function renderSymbolArtwork(symbol, accent, secondary) {
    switch (symbol) {
      case "bokuto":
        // Lake Toya wooden sword + silver wave aura
        return (
          '<g transform="translate(270 115)" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="0" cy="0" r="64" fill="none" stroke="' + accent + '" stroke-opacity="0.28" stroke-width="2" stroke-dasharray="6 6"/>' +
          '<path d="M-48 44 L44 -48" stroke="#f8fafc" stroke-width="11" opacity="0.95"/>' +
          '<path d="M-48 44 L44 -48" stroke="' + accent + '" stroke-width="5"/>' +
          '<path d="M-26 10 L-10 26" stroke="#f4c46b" stroke-width="7"/>' +
          '<path d="M-46 42 L-22 18" stroke="#1e293b" stroke-width="8"/>' +
          '<path d="M-54 -10 C-30 -28, -10 -28, 12 -10 C32 6, 48 6, 62 -10" fill="none" stroke="' + accent + '" stroke-width="2.5" opacity="0.65"/>' +
          "</g>"
        );
      case "umbrella":
        // Yato violet-crimson parasol
        return (
          '<g transform="translate(270 118)" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M-64 6 C-56 -48, 56 -48, 64 6 Q32 -8 0 6 Q-32 -8 -64 6 Z" fill="' + accent + '" fill-opacity="0.88" stroke="#fff1f2" stroke-width="2.5"/>' +
          '<path d="M0 -42 L0 54 C0 64, -14 66, -16 56" fill="none" stroke="#f4c46b" stroke-width="4.5"/>' +
          '<path d="M0 -42 L-30 2 M0 -42 L30 2" stroke="#fff1f2" stroke-width="1.6" opacity="0.65"/>' +
          '<circle cx="0" cy="-45" r="4" fill="#f4c46b"/>' +
          "</g>"
        );
      case "glasses":
        // Shinpachi's iconic glasses (95% of his body)
        return (
          '<g transform="translate(270 116)" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="-66" y="-20" width="54" height="36" rx="10" fill="' + secondary + '" fill-opacity="0.35" stroke="#f8fafc" stroke-width="4"/>' +
          '<rect x="12" y="-20" width="54" height="36" rx="10" fill="' + secondary + '" fill-opacity="0.35" stroke="#f8fafc" stroke-width="4"/>' +
          '<path d="M-12 -4 Q0 -12 12 -4" fill="none" stroke="#f8fafc" stroke-width="4"/>' +
          '<path d="M-54 -10 L-38 6 M24 -10 L40 6" stroke="' + accent + '" stroke-width="3" opacity="0.8"/>' +
          '<path d="M-76 -12 L-66 -12 M66 -12 L76 -12" stroke="#f8fafc" stroke-width="3.5"/>' +
          "</g>"
        );
      case "paw":
        // Sadaharu inugami paw & red collar bells
        return (
          '<g transform="translate(270 118)">' +
          '<ellipse cx="0" cy="18" rx="30" ry="24" fill="#f8fafc" opacity="0.92"/>' +
          '<circle cx="-30" cy="-12" r="13" fill="#f8fafc" opacity="0.92"/>' +
          '<circle cx="-10" cy="-26" r="13" fill="#f8fafc" opacity="0.92"/>' +
          '<circle cx="14" cy="-26" r="13" fill="#f8fafc" opacity="0.92"/>' +
          '<circle cx="32" cy="-10" r="13" fill="#f8fafc" opacity="0.92"/>' +
          '<ellipse cx="0" cy="20" rx="18" ry="13" fill="' + accent + '" opacity="0.85"/>' +
          '<circle cx="0" cy="54" r="7" fill="#f4c46b"/>' +
          "</g>"
        );
      case "mayo":
        // Shinsengumi V-crest + mayonnaise bottle silhouette
        return (
          '<g transform="translate(270 115)" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M-58 -36 L0 42 L58 -36" fill="none" stroke="#f4c46b" stroke-width="4" opacity="0.5"/>' +
          '<rect x="-22" y="-14" width="44" height="62" rx="14" fill="#fef3c7" stroke="#f4c46b" stroke-width="3"/>' +
          '<path d="M-12 -14 L-6 -34 L6 -34 L12 -14 Z" fill="#dc2626"/>' +
          '<path d="M-12 10 L12 10 M-12 22 L12 22" stroke="' + accent + '" stroke-width="3.5"/>' +
          '<circle cx="0" cy="-42" r="5" fill="#fef3c7"/>' +
          "</g>"
        );
      case "bazooka":
        // Okita's red sleep mask eyes & bazooka emblem
        return (
          '<g transform="translate(270 116)" stroke-linecap="round" stroke-linejoin="round">' +
          '<rect x="-64" y="-26" width="128" height="52" rx="24" fill="#dc2626" stroke="#f4c46b" stroke-width="3"/>' +
          '<circle cx="-26" cy="0" r="15" fill="#fff7ed" stroke="#1e293b" stroke-width="3"/>' +
          '<circle cx="26" cy="0" r="15" fill="#fff7ed" stroke="#1e293b" stroke-width="3"/>' +
          '<circle cx="-26" cy="0" r="6" fill="#1e293b"/>' +
          '<circle cx="26" cy="0" r="6" fill="#1e293b"/>' +
          '<path d="M-40 -14 L-12 -6 M12 -6 L40 -14" stroke="#1e293b" stroke-width="3"/>' +
          "</g>"
        );
      case "blade":
        // Shinsengumi commander's crest & crossed katana
        return (
          '<g transform="translate(270 116)" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M-54 42 L54 -42 M54 42 L-54 -42" stroke="#f8fafc" stroke-width="6.5"/>' +
          '<path d="M-54 42 L54 -42 M54 42 L-54 -42" stroke="' + accent + '" stroke-width="2.5"/>' +
          '<circle cx="0" cy="0" r="24" fill="#0f172a" stroke="#f4c46b" stroke-width="3.5"/>' +
          '<text x="0" y="9" text-anchor="middle" fill="#f4c46b" font-size="24" font-weight="700" font-family="serif">誠</text>' +
          "</g>"
        );
      case "bomb":
        // Katsura's round Joui bomb + Elizabeth sign vibe
        return (
          '<g transform="translate(270 120)" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="0" cy="10" r="38" fill="#1e293b" stroke="' + accent + '" stroke-width="3.5"/>' +
          '<rect x="-12" y="-34" width="24" height="10" rx="3" fill="#475569"/>' +
          '<path d="M0 -34 C6 -50, 26 -50, 34 -40" fill="none" stroke="#f4c46b" stroke-width="3.5"/>' +
          '<path d="M36 -48 L42 -36 M30 -36 L44 -42" stroke="#fb923c" stroke-width="3"/>' +
          '<circle cx="-12" cy="0" r="8" fill="#ffffff" opacity="0.18"/>' +
          "</g>"
        );
      case "butterfly":
        // Takasugi's golden butterfly & crescent moon
        return (
          '<g transform="translate(270 116)" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M22 -46 A42 42 0 1 0 22 46 A32 32 0 1 1 22 -46 Z" fill="#f4c46b" opacity="0.28"/>' +
          '<path d="M0 4 C-18 -36, -62 -28, -52 6 C-44 30, -14 26, 0 10 Z" fill="' + accent + '" fill-opacity="0.88" stroke="#f4c46b" stroke-width="2"/>' +
          '<path d="M0 4 C18 -36, 62 -28, 52 6 C44 30, 14 26, 0 10 Z" fill="' + accent + '" fill-opacity="0.88" stroke="#f4c46b" stroke-width="2"/>' +
          '<path d="M0 8 C-14 14, -36 42, -16 46 C-2 48, -2 24, 0 14 Z" fill="#f4c46b" opacity="0.85"/>' +
          '<path d="M0 8 C14 14, 36 42, 16 46 C2 48, 2 24, 0 14 Z" fill="#f4c46b" opacity="0.85"/>' +
          '<line x1="0" y1="-16" x2="0" y2="28" stroke="#fef3c7" stroke-width="3"/>' +
          "</g>"
        );
      case "ship":
        // Sakamoto's Kaientai starship & tinted shades
        return (
          '<g transform="translate(270 116)" stroke-linecap="round" stroke-linejoin="round">' +
          '<ellipse cx="0" cy="4" rx="64" ry="22" fill="none" stroke="' + accent + '" stroke-width="2.5" stroke-dasharray="5 5"/>' +
          '<path d="M-46 14 L0 -36 L46 14 L18 14 L0 36 L-18 14 Z" fill="' + accent + '" fill-opacity="0.85" stroke="#fef3c7" stroke-width="2.5"/>' +
          '<circle cx="0" cy="-2" r="10" fill="#fef3c7"/>' +
          '<circle cx="-54" cy="-24" r="3" fill="#f4c46b"/>' +
          '<circle cx="52" cy="-28" r="2.5" fill="#f4c46b"/>' +
          "</g>"
        );
      case "naginata":
        // Otae's fierce sakura blossom & dojo naginata
        return (
          '<g transform="translate(270 116)" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M-54 44 L48 -42" stroke="#f4c46b" stroke-width="5"/>' +
          '<path d="M38 -34 C54 -52, 68 -48, 56 -24 Z" fill="#f8fafc"/>' +
          '<circle cx="0" cy="0" r="28" fill="' + accent + '" fill-opacity="0.32" stroke="' + accent + '" stroke-width="2.5"/>' +
          '<circle cx="0" cy="0" r="10" fill="#fbcfe8"/>' +
          "</g>"
        );
      case "kunai":
        // Tsukuyo's crossed kunai & Yoshiwara full moon
        return (
          '<g transform="translate(270 116)" stroke-linecap="round" stroke-linejoin="round">' +
          '<circle cx="0" cy="0" r="46" fill="#fef3c7" opacity="0.22" stroke="#f4c46b" stroke-width="2"/>' +
          '<path d="M-38 38 L22 -22 L38 -38 L22 -22 L12 -32 L38 -38 L32 -12 L22 -22" fill="' + accent + '" stroke="#f8fafc" stroke-width="2.5"/>' +
          '<path d="M38 38 L-22 -22 L-38 -38 L-22 -22 L-12 -32 L-38 -38 L-32 -12 L-22 -22" fill="' + accent + '" stroke="#f8fafc" stroke-width="2.5"/>' +
          '<circle cx="-42" cy="42" r="7" fill="none" stroke="#f4c46b" stroke-width="3"/>' +
          '<circle cx="42" cy="42" r="7" fill="none" stroke="#f4c46b" stroke-width="3"/>' +
          "</g>"
        );
      case "sunglasses":
      default:
        // MADAO's iconic dark sunglasses
        return (
          '<g transform="translate(270 116)" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M-68 -16 H-12 L-18 18 H-62 Z" fill="#0f172a" stroke="' + accent + '" stroke-width="3.5"/>' +
          '<path d="M12 -16 H68 L62 18 H18 Z" fill="#0f172a" stroke="' + accent + '" stroke-width="3.5"/>' +
          '<path d="M-12 -10 H12" stroke="' + accent + '" stroke-width="4"/>' +
          '<path d="M-56 -8 L-42 8 M24 -8 L38 8" stroke="#f8fafc" stroke-width="2.5" opacity="0.65"/>' +
          "</g>"
        );
    }
  }

  function buildPortraitSvg(character, variantSuffix) {
    if (!character) return "";
    svgInstanceCounter += 1;
    const safeId = escapeXml((character.id || "char").replace(/[^a-zA-Z0-9_-]/g, ""));
    const suffix = variantSuffix ? "-" + escapeXml(String(variantSuffix).replace(/[^a-zA-Z0-9_-]/g, "")) : "";
    const uid = safeId + suffix + "-" + svgInstanceCounter;

    const palette = character.palette || { primary: "#1b2838", secondary: "#2c3e50", accent: "#1abc9c" };
    const primary = escapeXml(palette.primary);
    const secondary = escapeXml(palette.secondary);
    const accent = escapeXml(palette.accent);
    const jp = escapeXml(character.japaneseName || "");
    const factionLabel = escapeXml(character.factionLabel || "");
    const epithet = escapeXml(character.epithet || "");
    const name = escapeXml(character.name || "");

    const motif = renderSymbolArtwork(character.symbol, accent, secondary);
    const pillWidth = Math.max(148, Math.min(248, Math.round(factionLabel.length * 8.6 + 34)));
    const pillCenterX = 24 + Math.round(pillWidth / 2);

    return (
      '<svg class="portrait-svg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 240" role="img" aria-label="' +
      name +
      ' — ' +
      epithet +
      '">' +
      "<defs>" +
      '<linearGradient id="bg-' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%">' +
      '<stop offset="0%" stop-color="' + primary + '"/>' +
      '<stop offset="55%" stop-color="' + secondary + '"/>' +
      '<stop offset="100%" stop-color="#0d1520"/>' +
      "</linearGradient>" +
      '<radialGradient id="glow-' + uid + '" cx="50%" cy="48%" r="52%">' +
      '<stop offset="0%" stop-color="' + accent + '" stop-opacity="0.34"/>' +
      '<stop offset="100%" stop-color="' + accent + '" stop-opacity="0"/>' +
      "</radialGradient>" +
      '<pattern id="wave-' + uid + '" width="48" height="24" patternUnits="userSpaceOnUse">' +
      '<path d="M0 24a24 24 0 0 1 48 0M12 24a12 12 0 0 1 24 0" fill="none" stroke="#ffffff" stroke-opacity="0.06" stroke-width="1"/>' +
      "</pattern>" +
      "</defs>" +
      '<rect width="540" height="240" fill="url(#bg-' + uid + ')"/>' +
      '<rect width="540" height="240" fill="url(#wave-' + uid + ')"/>' +
      '<rect width="540" height="240" fill="url(#glow-' + uid + ')"/>' +
      // Subtle Edo frame accent
      '<rect x="12" y="12" width="516" height="216" rx="14" fill="none" stroke="' + accent + '" stroke-opacity="0.28" stroke-width="1.5"/>' +
      // Large decorative Kanji watermark
      '<text x="34" y="148" fill="#ffffff" fill-opacity="0.09" font-size="68" font-weight="800" font-family="serif">' + jp + "</text>" +
      // Center bespoke motif
      motif +
      // Top-left faction pill (dynamically sized for long faction names)
      '<rect x="24" y="24" width="' + pillWidth + '" height="26" rx="13" fill="#0b121b" fill-opacity="0.65" stroke="' + accent + '" stroke-opacity="0.55" stroke-width="1"/>' +
      '<text x="' + pillCenterX + '" y="41" text-anchor="middle" fill="#f1f5f9" font-size="11.5" font-weight="700" letter-spacing="1.1" font-family="system-ui, sans-serif">' +
      factionLabel.toUpperCase() +
      "</text>" +
      // Top-right Japanese name badge (inset left of corner favorite button)
      '<text x="456" y="42" text-anchor="end" fill="#e2e8f0" fill-opacity="0.92" font-size="16" font-weight="700" font-family="serif">' +
      jp +
      "</text>" +
      // Bottom epithet ribbon
      '<rect x="24" y="192" width="492" height="28" rx="8" fill="#0b121b" fill-opacity="0.58"/>' +
      '<text x="270" y="210" text-anchor="middle" fill="' + accent + '" font-size="12.5" font-weight="700" letter-spacing="0.9" font-family="system-ui, sans-serif">' +
      epithet +
      "</text>" +
      "</svg>"
    );
  }

  const characters = [
    {
      id: "gintoki",
      name: "Gintoki Sakata",
      japaneseName: "坂田 銀時",
      epithet: "Shiroyasha — The White Demon",
      faction: "yorozuya",
      factionLabel: "Yorozuya Gin-chan",
      palette: { primary: "#142636", secondary: "#213f57", accent: "#38d9a9" },
      symbol: "bokuto",
      imagePath: "images/gintamaanime2017.jpg",
      altImagePath: "images/gintoki_alt.jpg",
      audioPath: "audio/scared_gintoki.mp3",
      audioTitle: "Gintoki — Scared Singing Doraemon",
      voiceLine: "I don't care about saving the world—just protect what's right in front of you!",
      voiceContext: "Classic Gintoki deadpan-to-samurai resolve",
      bio: "Gintoki Sakata is the founder of Yorozuya Gin-chan and the main protagonist of Hideaki Sorachi's Gintama. Living in an alternate-history Edo taken over by alien Amanto, this silver-haired, sugar-obsessed freelancer spends his days dodging rent and reading Weekly Shonen Jump—yet behind his lazy dead-fish eyes lies the legendary 'White Demon' of the Joui War, a swordsman who will risk everything to protect his found family.",
      quickFacts: {
        birthday: "October 10",
        height: "177 cm",
        weapon: "Lake Toya Bokuto (Wooden Sword)",
        favorite: "Strawberry Milk & Chocolate Parfaits",
        affiliation: "Yorozuya Gin-chan"
      },
      quote: {
        text: "If you have time to think of a beautiful end, then live beautifully until the end.",
        context: "Speaking about carrying on with a samurai's soul"
      },
      trivia: [
        "Despite his terrifying reputation as the Shiroyasha, Gintoki is deeply terrified of ghosts and dentists.",
        "His wooden sword reads 'Lake Toya' (洞爺湖)—claimed to be forged from a ten-thousand-year-old star-tree, though he mostly orders replacements from TV shopping.",
        "His natural wavy silver perm is a recurring fourth-wall gag throughout the manga and anime."
      ],
      keyArcs: ["Benizakura Arc", "Yoshiwara in Flames", "Four Devas Arc", "Shogun Assassination Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Gintoki_Sakata"
    },
    {
      id: "kagura",
      name: "Kagura Yato",
      japaneseName: "神楽",
      epithet: "Queen of Kabukicho — Daughter of the Yato",
      faction: "yorozuya",
      factionLabel: "Yorozuya Gin-chan",
      palette: { primary: "#331424", secondary: "#5a1e36", accent: "#ff758f" },
      symbol: "umbrella",
      imagePath: "images/kagura1.jpg",
      altImagePath: "images/kagura_alt.jpg",
      audioPath: "audio/help me.mp3",
      audioTitle: "Kagura — \"Nemurenai aru!\" (Can't Sleep)",
      voiceLine: "Don't underestimate a Yato girl when she's hungry, aru!",
      voiceContext: "Kagura charging headfirst into chaos",
      bio: "Kagura is a member of the Yato, one of the strongest and most feared warrior clans in the universe. Despite her youthful appearance, blunt speech ending in '-aru', and bottomless appetite for pickled seaweed (sukonbu), she possesses astonishing superhuman strength and combat instincts. Rejecting her clan's bloodlust, she chooses to fight alongside Gintoki and Shinpachi as the fierce heart of Yorozuya.",
      quickFacts: {
        birthday: "November 3",
        height: "155 cm",
        weapon: "Bulletproof Yato Parasol (with built-in rifle)",
        favorite: "Sukonbu (Pickled Seaweed) & Rice",
        affiliation: "Yorozuya Gin-chan"
      },
      quote: {
        text: "I will decide my own path. I'm not fighting because of my blood—I'm fighting to protect my friends, aru!",
        context: "Confronting her Yato heritage in Yoshiwara"
      },
      trivia: [
        "Because Yato skin is sensitive to direct sunlight, Kagura carries her iconic purple parasol everywhere—which doubles as a shield and firearm.",
        "She adopted the giant inugami Sadaharu and sleeps in the closet of Gintoki's apartment.",
        "She shares a legendary, explosive rivalry with Shinsengumi 1st Division Captain Sougo Okita."
      ],
      keyArcs: ["Umibozu Arc", "Yoshiwara in Flames", "Rakuyo Decisive Battle", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Kagura"
    },
    {
      id: "shinpachi",
      name: "Shinpachi Shimura",
      japaneseName: "志村 新八",
      epithet: "The Straight Man (and Pair of Glasses)",
      faction: "yorozuya",
      factionLabel: "Yorozuya Gin-chan",
      palette: { primary: "#14223b", secondary: "#243b61", accent: "#60a5fa" },
      symbol: "glasses",
      imagePath: "images/af79f352c02e955ff45e4b90700fb205.jpg",
      altImagePath: "images/shinpachi_alt.jpg",
      audioPath: "audio/shinpachi.mp3",
      audioTitle: "Shinpachi — Losing It! (Tsukkomi)",
      voiceLine: "OI!! Who are you calling a human-shaped glasses stand?!",
      voiceContext: "Shinpachi delivering a rapid-fire tsukkomi retort",
      bio: "Shinpachi Shimura is the grounded, fiercely loyal straight man of Yorozuya and heir to the Koudoukan sword dojo. Joining Gintoki to learn what it truly means to carry a samurai's spirit in a changing Edo, Shinpachi balances managing Yorozuya's chaotic finances with sharp swordsmanship, unwavering moral courage, and legendary comedic retorts.",
      quickFacts: {
        birthday: "August 12",
        height: "166 cm",
        weapon: "Wooden Shinai & Katana",
        favorite: "Otsu-chan (Idol) & Otae's Dark Matter (reluctantly)",
        affiliation: "Yorozuya Gin-chan / Koudoukan Dojo"
      },
      quote: {
        text: "Even if I'm ordinary, I'll never run away when the people I care about are in trouble.",
        context: "Standing his ground for Edo and Yorozuya"
      },
      trivia: [
        "A beloved running joke insists Shinpachi is 95% glasses, 3% water, and 2% trash—often showing just his glasses floating in character rankings.",
        "He serves as the fiercely devoted Captain of pop idol Terakado Tsuu's official fan club.",
        "He ranked 8th in multiple popularity polls—matching the kanji 'Hachi' (八, eight) in his own name."
      ],
      keyArcs: ["Yagyu Arc", "Beam Sword Style Arc", "Farewell Shinsengumi Arc", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Shinpachi_Shimura"
    },
    {
      id: "sadaharu",
      name: "Sadaharu",
      japaneseName: "定春",
      epithet: "Guardian Inugami of Yorozuya",
      faction: "yorozuya",
      factionLabel: "Yorozuya Gin-chan",
      palette: { primary: "#1a2a36", secondary: "#2d4354", accent: "#fb7185" },
      symbol: "paw",
      imagePath: "images/sadaharu.jpg",
      altImagePath: "images/sadaharu_alt.jpg",
      audioPath: "audio/sadaharu.mp3",
      audioTitle: "Sadaharu — Funny Yorozuya Moment",
      voiceLine: "WAN!! *affectionately chomps Gintoki's entire skull*",
      voiceContext: "Sadaharu's signature greeting at Yorozuya",
      bio: "Sadaharu is Yorozuya's enormous, fluffy white companion—and secretly an ancient Inugami (dog deity) entrusted to guard the Dragon Veins beneath Edo. Found abandoned in a cardboard box by Kagura, he lovingly tolerates her superhuman strength while expressing affection toward Gintoki by clamping firmly onto his head.",
      quickFacts: {
        birthday: "February 25",
        height: "170 cm (sitting)",
        weapon: "Crushing Jaws & Inugami Spiritual Power",
        favorite: "Dog Food & Strawberry Milk (danger!)",
        affiliation: "Yorozuya Gin-chan"
      },
      quote: {
        text: "Wan! (Actions speak louder than words when protecting Edo's Altana.)",
        context: "Standing watch over Kabukicho"
      },
      trivia: [
        "Drinking strawberry milk temporarily awakens Sadaharu's monstrous, red-eyed true Inugami form.",
        "Kagura named him after her first pet, continuing her habit of naming animals 'Sadaharu'.",
        "He plays a pivotal, heartbreakingly heroic role in stabilizing Edo's energy during the Silver Soul Arc."
      ],
      keyArcs: ["Inugami Arc", "Kintama Arc", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Sadaharu"
    },
    {
      id: "hijikata",
      name: "Toshiro Hijikata",
      japaneseName: "土方 十四郎",
      epithet: "The Demonic Vice-Commander",
      faction: "shinsengumi",
      factionLabel: "Shinsengumi",
      palette: { primary: "#111b29", secondary: "#1f3047", accent: "#f4c46b" },
      symbol: "mayo",
      imagePath: "images/hijikata.jpg",
      altImagePath: "images/hijikata_alt.jpg",
      audioPath: "audio/hijikata.mp3",
      audioTitle: "Hijikata — Mayonnaise!",
      voiceLine: "Mayonnaise isn't a condiment—it's a way of life. Now commit seppuku!",
      voiceContext: "Hijikata defending his Hijikata Special",
      bio: "Toshiro Hijikata is the stoic, razor-sharp Vice-Commander of the Shinsengumi special police force. Feared across Edo for enforcing the strict Shinsengumi code and his lethal swordsmanship, he is also Gintoki's eternal rival—sharing almost identical stubbornness, pride, and comedic misfortune, paired with an unhinged obsession with pouring entire bottles of mayonnaise onto every meal.",
      quickFacts: {
        birthday: "May 5",
        height: "177 cm",
        weapon: "Katana (Muramasha / Standard Issue)",
        favorite: "Mayonnaise (Hijikata Special) & Nicotine",
        affiliation: "Shinsengumi"
      },
      quote: {
        text: "I just want the woman I love to be happy.",
        context: "One of Gintama's most poignant moments in the Mitsuba Arc"
      },
      trivia: [
        "His signature 'Hijikata Special' is an entire mountain of mayonnaise piled on top of plain white rice.",
        "When cursed by a haunted sword in the Shinsengumi Crisis Arc, he briefly developed an otaku alter-ego named 'Tosshi'.",
        "Despite constant bickering, he and Gintoki form an unstoppable duo whenever Edo is in real danger."
      ],
      keyArcs: ["Mitsuba Arc", "Shinsengumi Crisis Arc", "Baragaki Arc", "Farewell Shinsengumi Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Hijikata_Toushirou"
    },
    {
      id: "okita",
      name: "Sougo Okita",
      japaneseName: "沖田 総悟",
      epithet: "Prince of Sadists — 1st Division Captain",
      faction: "shinsengumi",
      factionLabel: "Shinsengumi",
      palette: { primary: "#26121b", secondary: "#421d2b", accent: "#f87171" },
      symbol: "bazooka",
      imagePath: "images/okita.jpg",
      altImagePath: "images/okita_alt.jpg",
      audioPath: "audio/okita.mp3",
      audioTitle: "Okita — Messing With Hijikata",
      voiceLine: "Go die, Hijikata-san. Oops, my bazooka slipped again.",
      voiceContext: "Okita casually aiming heavy artillery at his Vice-Commander",
      bio: "Sougo Okita is the boyish-looking Captain of the Shinsengumi's 1st Division and arguably its single most gifted swordsman. Outwardly polite and sleepy behind his iconic red eye-mask, he is a notorious sadist who constantly schemes to steal Hijikata's Vice-Commander post—yet beneath the mischief lies fierce devotion to Commander Kondo, his late sister Mitsuba, and his comrades.",
      quickFacts: {
        birthday: "July 8",
        height: "170 cm",
        weapon: "Katana (Kiku-Ichimonji RX-78) & Bazooka",
        favorite: "Napping on Duty & Pranking Hijikata",
        affiliation: "Shinsengumi (1st Division)"
      },
      quote: {
        text: "When you're carrying someone's pride on your back, you don't get to fall down easily.",
        context: "Protecting Shinsengumi honor in battle"
      },
      trivia: [
        "He regularly naps on duty wearing an unmistakable crimson eye-mask painted with wide-open eyes.",
        "His swordsmanship is respected even by top Yato fighters like Kamui.",
        "He refers to Gintoki as 'Danna' (Boss), recognizing a kindred rebellious streak."
      ],
      keyArcs: ["Mitsuba Arc", "Shinsengumi Crisis Arc", "Rokkaku Arc", "Shogun Assassination Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Okita_Sougo"
    },
    {
      id: "kondo",
      name: "Isao Kondo",
      japaneseName: "近藤 勲",
      epithet: "The Gorilla Commander with a Heart of Gold",
      faction: "shinsengumi",
      factionLabel: "Shinsengumi",
      palette: { primary: "#1a202c", secondary: "#2d3748", accent: "#eab308" },
      symbol: "blade",
      imagePath: "images/kondo.jpg",
      altImagePath: "images/kondo_alt.jpg",
      audioPath: "audio/kondo.mp3",
      audioTitle: "Kondo — \"Mura Mura Shimasu!\"",
      voiceLine: "A true samurai never abandons his men—or the woman he loves!",
      voiceContext: "Commander Kondo rallying the Shinsengumi",
      bio: "Isao Kondo is the big-hearted Commander of the Shinsengumi. Frequently mocked as a 'gorilla' and hilariously beaten senseless for his relentless stalker-ish devotion to Tae Shimura, Kondo is nonetheless the irreplaceable moral anchor of the Shinsengumi—a compassionate leader whose unshakable faith in his men inspires fierce loyalty from Hijikata, Okita, and every officer under his command.",
      quickFacts: {
        birthday: "September 4",
        height: "184 cm",
        weapon: "Katana (Kotetsu Z-II)",
        favorite: "Tae Shimura (Otae) & Bananas (allegedly)",
        affiliation: "Shinsengumi (Commander)"
      },
      quote: {
        text: "Don't look at people's flaws—look at the good in them. That's how you stand beside your comrades.",
        context: "Reminding his squad why they follow him"
      },
      trivia: [
        "Before coming to Edo, Kondo ran the humble Shieikan dojo in Bushu where he took in Hijikata and Okita as family.",
        "Even Hijikata and Okita admit that without Kondo's warmth, the Shinsengumi would have torn itself apart.",
        "His dramatic imprisonment and rescue spark one of the most emotional arcs in anime: Farewell Shinsengumi."
      ],
      keyArcs: ["Yagyu Arc", "Shinsengumi Crisis Arc", "Farewell Shinsengumi Arc", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Kondou_Isao"
    },
    {
      id: "katsura",
      name: "Kotaro Katsura",
      japaneseName: "桂 小太郎",
      epithet: "The Runaway Noble — Leader of the Joui",
      faction: "jouishishi",
      factionLabel: "Jouishishi",
      palette: { primary: "#13292d", secondary: "#1e424a", accent: "#2dd4bf" },
      symbol: "bomb",
      imagePath: "images/katsura.jpg",
      altImagePath: "images/katsura_alt.jpg",
      audioPath: "audio/katsura.mp3",
      audioTitle: "Katsura — \"Zura ja nai, Katsura da!\"",
      voiceLine: "Zura ja nai, Katsura da!",
      voiceContext: "Katsura's eternal reflex whenever anyone says 'Zura'",
      bio: "Kotaro Katsura is Gintoki's childhood classmate under Yoshida Shoyo, a legendary Joui War veteran known as 'The Noble of Madness', and leader of a moderate anti-Amanto faction. Though he can command battlefields with cool tactical brilliance, in daily Edo life he is hilariously eccentric—staging absurd disguises, delivering solemn nonsense, and travelling everywhere with his mysterious alien companion Elizabeth.",
      quickFacts: {
        birthday: "June 26",
        height: "175 cm",
        weapon: "Katana & Round Joui Bombs",
        favorite: "Soba Noodles, Paw Pads & Elizabeth",
        affiliation: "Jouishishi"
      },
      quote: {
        text: "Zura ja nai, Katsura da! ...I haven't changed—I'm still walking the path to change this country.",
        context: "Balancing comedy and revolutionary conviction"
      },
      trivia: [
        "He is always accompanied by Elizabeth, a duck-like alien who communicates via handwritten wooden signboards.",
        "His nickname 'Runaway Kotaro' comes from his uncanny mastery of escaping Shinsengumi ambushes.",
        "In the Rakuyo Arc, he unleashes his terrifyingly serious 'Rampaging Noble' war persona against Shokaku."
      ],
      keyArcs: ["Benizakura Arc", "Kintama Arc", "Rakuyo Decisive Battle", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Katsura_Kotarou"
    },
    {
      id: "takasugi",
      name: "Shinsuke Takasugi",
      japaneseName: "高杉 晋助",
      epithet: "The Most Dangerous Man in the Joui",
      faction: "kiheitai",
      factionLabel: "Kiheitai",
      palette: { primary: "#221233", secondary: "#3b1c59", accent: "#c084fc" },
      symbol: "butterfly",
      imagePath: "images/takasugi.jpg",
      altImagePath: "images/takasugi_alt.jpg",
      audioPath: "audio/takasugi.mp3",
      audioTitle: "Takasugi — \"I Simply Destroy\"",
      voiceLine: "I simply destroy. I destroy this rotten world.",
      voiceContext: "Takasugi watching Edo burn beneath the night sky",
      bio: "Shinsuke Takasugi is the charismatic, brooding commander of the radical Kiheitai militia and Gintoki's former childhood friend from Shoka Sonjuku. Scarred physically and emotionally by the tragedy that befell their teacher Yoshida Shoyo, Takasugi walks a dark, uncompromising path of destruction—serving as Gintoki's ultimate foil, rival, and reluctant mirror.",
      quickFacts: {
        birthday: "August 10",
        height: "170 cm",
        weapon: "Katana & Tactical Guerrilla Fleet",
        favorite: "Yakult (canon fan-favorite gag!) & Kiseru Pipe",
        affiliation: "Kiheitai"
      },
      quote: {
        text: "The beast inside me has been screaming ever since that day—I simply destroy this rotten world.",
        context: "Revealing the grief driving his rebellion"
      },
      trivia: [
        "His striking purple kimono embroidered with golden butterflies makes him instantly recognizable in any scene.",
        "He lost his left eye during the climax of the Joui War—the exact moment his bond with Gintoki fractured.",
        "His duel with Gintoki during the Shogun Assassination Arc is widely hailed as one of anime's finest battles."
      ],
      keyArcs: ["Benizakura Arc", "Shinsengumi Crisis Arc", "Shogun Assassination Arc", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Takasugi_Shinsuke"
    },
    {
      id: "sakamoto",
      name: "Tatsuma Sakamoto",
      japaneseName: "坂本 辰馬",
      epithet: "The Dragon of Katsurahama — Loudest Laugh in Space",
      faction: "jouishishi",
      factionLabel: "Kaientai / Jouishishi",
      palette: { primary: "#2b1d12", secondary: "#4a321e", accent: "#fbbf24" },
      symbol: "ship",
      imagePath: "images/sakamoto.jpg",
      altImagePath: "images/sakamoto_alt.jpg",
      audioPath: "audio/sakamoto.mp3",
      audioTitle: "Sakamoto — \"Ahahahaha!\" Laugh",
      voiceLine: "AHAHAHAHAHA! Hey Kintoki, let's trade across the whole galaxy!",
      voiceContext: "Sakamoto mispronouncing Gintoki's name with an ear-splitting laugh",
      bio: "Tatsuma Sakamoto is the fourth legendary veteran of the Joui War alongside Gintoki, Katsura, and Takasugi. Realizing that bloodshed alone could not build the future, he took to the stars and founded the Kaientai space-trading fleet. Despite terrible motion sickness, a booming laugh, and constantly calling Gintoki 'Kintoki', he is a shrewd visionary merchant and steadfast ally.",
      quickFacts: {
        birthday: "November 15",
        height: "181 cm",
        weapon: "Revolver Pistol (after sword-hand injury)",
        favorite: "Space Trade & Boisterous Laughing",
        affiliation: "Kaientai"
      },
      quote: {
        text: "Instead of cutting down enemies with a sword, I'll connect worlds through trade—Ahahahaha!",
        context: "Explaining why he founded the Kaientai"
      },
      trivia: [
        "He suffers from catastrophic spaceship motion sickness despite spending most of his life flying through space.",
        "His reliable first mate Mutsu keeps the Kaientai profitable whenever Sakamoto's schemes go sideways.",
        "An injury to his sword hand during the Joui War led him to switch from katana to a signature pistol."
      ],
      keyArcs: ["Renho Arc", "Rakuyo Decisive Battle", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Sakamoto_Tatsuma"
    },
    {
      id: "otae",
      name: "Tae Shimura (Otae)",
      japaneseName: "志村 妙",
      epithet: "The Smiling Queen of Kabukicho",
      faction: "kabukicho",
      factionLabel: "Kabukicho",
      palette: { primary: "#2f1529", secondary: "#4f2244", accent: "#f472b6" },
      symbol: "naginata",
      imagePath: "images/otae.jpg",
      altImagePath: "images/otae_alt.jpg",
      audioPath: "audio/otae.mp3",
      audioTitle: "Otae — Queen of Kabukicho",
      voiceLine: "Oh my, did someone say my tamagoyaki looks like dark matter? *smiles menacingly*",
      voiceContext: "Otae right before someone gets launched through a wall",
      bio: "Tae Shimura—affectionately called Otae—is Shinpachi's older sister and the fiercest guardian of the Koudoukan dojo. Working as a top hostess at Snack Smile to support her brother, she radiates gentle grace one second and terrifying, wall-shattering strength the next whenever anyone threatens her family, insults her cooking, or crosses her boundaries.",
      quickFacts: {
        birthday: "October 31",
        height: "168 cm",
        weapon: "Naginata, Bare Fists & 'Dark Matter' Cooking",
        favorite: "Haagen-Dazs Ice Cream",
        affiliation: "Koudoukan Dojo / Snack Smile"
      },
      quote: {
        text: "A dojo isn't just wood and tatami—it's the spirit of the people who protect it.",
        context: "Defending her father's legacy alongside Shinpachi"
      },
      trivia: [
        "Every dish she cooks—even a simple rolled omelet—inexplicably turns into a glowing, censored purple 'Dark Matter'.",
        "She is one of the very few people in Kabukicho whom Gintoki, Kondo, and Hijikata genuinely fear angering.",
        "Her deep bond with Kyubei Yagyu and her brother anchors several of the series' warmest character arcs."
      ],
      keyArcs: ["Yagyu Arc", "Obi Hajime / Beam Sword Arc", "Four Devas Arc", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Shimura_Tae"
    },
    {
      id: "tsukuyo",
      name: "Tsukuyo",
      japaneseName: "月詠",
      epithet: "Courtesan of Death — Leader of the Hyakka",
      faction: "kabukicho",
      factionLabel: "Yoshiwara / Kabukicho",
      palette: { primary: "#1a1730", secondary: "#2f2854", accent: "#a78bfa" },
      symbol: "kunai",
      imagePath: "images/tsukuyo.jpg",
      altImagePath: "images/tsukuyo_alt.jpg",
      audioPath: "audio/tsukuyo.mp3",
      audioTitle: "Tsukuyo — Yoshiwara Scene",
      voiceLine: "Watch thy step, Yorozuya, lest my kunai pin thee to the wall.",
      voiceContext: "Tsukuyo speaking in classic Yoshiwara dialect",
      bio: "Tsukuyo is the cool-headed, fiercely protective leader of the Hyakka, an all-female peacekeeping squad defending the underground city of Yoshiwara. Trained in deadly kunai arts by Jiraiya, she once scarred her own face to reject her femininity and bear Yoshiwara's burdens alone—until Gintoki and Yorozuya taught her she never has to fight in solitude again.",
      quickFacts: {
        birthday: "February 9",
        height: "170 cm",
        weapon: "Twin Kunai & Kiseru Pipe",
        favorite: "Dango (and absolutely NOT alcohol!)",
        affiliation: "Hyakka / Yoshiwara"
      },
      quote: {
        text: "Even if I am stained by darkness, I will stand under this moon and protect the people of Yoshiwara.",
        context: "Reclaiming her resolve as Yoshiwara's guardian"
      },
      trivia: [
        "Even a single whiff of alcohol (or whiskey bonbons) transforms the calm Tsukuyo into a chaotic, hilariously destructive drunk.",
        "She speaks in an archaic, dignified courtesan dialect ('nushi', 'wachiki').",
        "Her partnership with Gintoki across the Yoshiwara, Red Spider, and Courtesan of a Nation arcs made her a top fan favorite."
      ],
      keyArcs: ["Yoshiwara in Flames", "Red Spider Arc", "Courtesan of a Nation Arc", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Tsukuyo"
    },
    {
      id: "hasegawa",
      name: "Taizo Hasegawa (MADAO)",
      japaneseName: "長谷川 泰三",
      epithet: "The Eternal Cardboard Samurai — MADAO",
      faction: "kabukicho",
      factionLabel: "Kabukicho",
      palette: { primary: "#1f2421", secondary: "#343d38", accent: "#94a3b8" },
      symbol: "sunglasses",
      imagePath: "images/hasegawa.jpg",
      altImagePath: "images/hasegawa_alt.jpg",
      audioPath: "audio/hasegawa.mp3",
      audioTitle: "Hasegawa — Classic MADAO Moment",
      voiceLine: "When will Madao bloom? Maybe tomorrow... right after this pachinko round.",
      voiceContext: "Hasegawa contemplating life from a park bench",
      bio: "Once a respected Immigration Bureau official, Taizo Hasegawa lost his career, home, and dignity in one fateful encounter with Gintoki and Prince Hata—earning Kagura's legendary acronym 'MADAO' (Marude Dame na Ossan: 'Totally Hopeless Old Guy'). Yet even from a cardboard box, Hasegawa repeatedly sacrifices his own last chance at comfort whenever someone truly needs help.",
      quickFacts: {
        birthday: "June 13",
        height: "179 cm",
        weapon: "Iconic Dark Sunglasses & Cardboard Box",
        favorite: "Pachinko, Horse Racing & His Wife Hatsu",
        affiliation: "Kabukicho Freelancer (Unemployed)"
      },
      quote: {
        text: "Madao had already bloomed a long time ago.",
        context: "From the unforgettable 'When Will Madao Bloom?' episode"
      },
      trivia: [
        "His dark sunglasses are treated as his true identity—just like Shinpachi's glasses.",
        "Despite endless slapstick misery, his standalone episode 'Observation Journal' is widely regarded as one of Gintama's most moving stories.",
        "He shares the same legendary Japanese voice actor (Fumihiko Tachiki) as Gendo Ikari and Kenpachi Zaraki."
      ],
      keyArcs: ["Madao Trial Arc", "Four Devas Arc", "Silver Soul Arc"],
      wikiUrl: "https://gintama.fandom.com/wiki/Hasegawa_Taizou"
    }
  ];

  window.GintamaData.characters = characters;
  window.GintamaData.buildPortraitSvg = buildPortraitSvg;
})();
