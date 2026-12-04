/* Character roster data */
(function () {
  "use strict";

  window.GintamaData = window.GintamaData || {};

  window.GintamaData.characters = [
    {
      id: "gintoki",
      name: "Gintoki Sakata",
      japaneseName: "坂田 銀時",
      epithet: "Shiroyasha — The White Demon",
      faction: "yorozuya",
      factionLabel: "Yorozuya Gin-chan",
      accent: "#2d7fc1",
      imagePath: "images/gintamaanime2017.jpg",
      altImagePath: "images/gintoki_alt.jpg",
      audioPath: "audio/scared_gintoki.mp3",
      audioTitle: "Gintoki — Scared Singing Doraemon",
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
      accent: "#c93842",
      imagePath: "images/kagura1.jpg",
      altImagePath: "images/kagura_alt.jpg",
      audioPath: "audio/help me.mp3",
      audioTitle: "Kagura — \"Nemurenai aru!\" (Can't Sleep)",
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
      accent: "#325288",
      imagePath: "images/af79f352c02e955ff45e4b90700fb205.jpg",
      altImagePath: "images/shinpachi_alt.jpg",
      audioPath: "audio/shinpachi.mp3",
      audioTitle: "Shinpachi — Losing It! (Tsukkomi)",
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
      accent: "#d44b5a",
      imagePath: "images/sadaharu.jpg",
      altImagePath: "images/sadaharu_alt.jpg",
      audioPath: "audio/sadaharu.mp3",
      audioTitle: "Sadaharu — Funny Yorozuya Moment",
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
      accent: "#b58124",
      imagePath: "images/hijikata.jpg",
      altImagePath: "images/hijikata_alt.jpg",
      audioPath: "audio/hijikata.mp3",
      audioTitle: "Hijikata — Mayonnaise!",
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
      accent: "#b52838",
      imagePath: "images/okita.jpg",
      altImagePath: "images/okita_alt.jpg",
      audioPath: "audio/okita.mp3",
      audioTitle: "Okita — Messing With Hijikata",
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
      accent: "#8c691e",
      imagePath: "images/kondo.jpg",
      altImagePath: "images/kondo_alt.jpg",
      audioPath: "audio/kondo.mp3",
      audioTitle: "Kondo — \"Mura Mura Shimasu!\"",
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
      accent: "#178a74",
      imagePath: "images/katsura.jpg",
      altImagePath: "images/katsura_alt.jpg",
      audioPath: "audio/katsura.mp3",
      audioTitle: "Katsura — \"Zura ja nai, Katsura da!\"",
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
      accent: "#6c3ca0",
      imagePath: "images/takasugi.jpg",
      altImagePath: "images/takasugi_alt.jpg",
      audioPath: "audio/takasugi.mp3",
      audioTitle: "Takasugi — \"I Simply Destroy\"",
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
      accent: "#c47418",
      imagePath: "images/sakamoto.jpg",
      altImagePath: "images/sakamoto_alt.jpg",
      audioPath: "audio/sakamoto.mp3",
      audioTitle: "Sakamoto — \"Ahahahaha!\" Laugh",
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
      accent: "#c4457d",
      imagePath: "images/otae.jpg",
      altImagePath: "images/otae_alt.jpg",
      audioPath: "audio/otae.mp3",
      audioTitle: "Otae — Queen of Kabukicho",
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
      accent: "#5844a3",
      imagePath: "images/tsukuyo.jpg",
      altImagePath: "images/tsukuyo_alt.jpg",
      audioPath: "audio/tsukuyo.mp3",
      audioTitle: "Tsukuyo — Yoshiwara Scene",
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
      accent: "#54636b",
      imagePath: "images/hasegawa.jpg",
      altImagePath: "images/hasegawa_alt.jpg",
      audioPath: "audio/hasegawa.mp3",
      audioTitle: "Hasegawa — Classic MADAO Moment",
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
})();
