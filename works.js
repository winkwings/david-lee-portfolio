// The first work gets the wide featured card. See README.md for a template.
const projects = [
  {
    group: "game",
    title: "ChronoRewind",
    subtitle: "Evershift Games",
    kind: "Released idle game",
    image: "chronoheader.jpg",
    postTitle: "EvershiftGames - ChronoRewind",
    excerpt: "Original Score Composition",
    role: "Composer",
    tools: "Logic Pro X",
    description:
      "This is an original soundtrack composition for a published idle game on Steam. The theme inspired by a sense of mystery and dark wizardry as players need to take on the role of Archmagic General ane make numerous choices in order to protect the kingdom from endless hordes of monsters.",
    sections: [
      {
        heading: "ChronoRewind - The Great Ritual (Idle Game)",
        mux: "x6srrRq27svwcKWmFWgV400PI014DjfPsbpzbrYrB02hEY",
        ratio: "16/9",
      },
    ],
  },
  {
    group: "game",
    title: "Unreleased game project",
    subtitle: "Evershift Games",
    kind: "Game soundtrack",
    image: "PE-randompic.jpg",
    postTitle: "Unreleased Game Project - Original Soundtrack Composition",
    excerpt: "Original Score Composition",
    role: "Composer",
    tools: "Logic Pro X",
    description:
      "Composed original soundtracks for an unreleased game project underway. Theme and tracks are inspired by fantasy, anime-style RPG set in a futuristic world with influences of Victorian architecture and settings.",
    sections: [
      {
        heading: "Main Title Theme",
        mux: "AqKxaUGNq1bIvNiXcXmOTiTrgB01WSxuPUh9bCwJ9Elg",
        ratio: "80/37",
        credit:
          "Screen capture on iOS of in-game footage of the title screen. All rights of the visual content belong to Evershift Games.",
        tracks: [
          {
            title: "Alternative Title Page Theme",
            audio:
              "https://xesyloh.github.io/davidleecompose/assets/audio/PE - Main Title Theme (Mastered).mp3",
          },
        ],
      },
      {
        heading: "Lobby Theme",
        tracks: [
          {
            title: "Lobby Theme",
            audio:
              "https://xesyloh.github.io/davidleecompose/assets/audio/PE - Lobby Theme V1.mp3",
            image: "PE-lobby.jpg",
          },
        ],
      },
    ],
  },
  {
    group: "film",
    title: "Mysterious Fairy Land",
    subtitle: "Original composition",
    kind: "Music to picture",
    image: "mfl-thumbnail.png",
    postTitle: "Mysterious Fairy Land - Original Music Composition",
    excerpt: "Original Music Composition",
    role: "Composer",
    tools: "Logic Pro X",
    description:
      'Composed original soundtrack titled "Mysterious Fairy Land" inspired by games featuring fantastical environments, open-world concepts and free exploration.',
    sections: [
      {
        heading: "Video",
        mux: "4qRZDaxVFDzo01TC6TvS3iXwCaHqHXjyUzxNso00Bd01rE",
        ratio: "16/9",
        credit:
          "Ylem's Cat Official Trailer by Diamond Cat Studio (钻石猫). All rights of the visual content belong to 钻石猫. I own strictly the audio demonstrated, and no part of the visual components.",
      },
    ],
  },
  {
    group: "game",
    title: "MRP Final",
    subtitle: "Academic game project",
    kind: "Original game score",
    image: "dragonkin.png",
    postTitle: "MRP Final - Original Score Composition",
    excerpt: "Original Score Composition",
    role: "Composer",
    tools: "Logic Pro X",
    description:
      "Composed original soundtracks for a game project for MRP Finals. Theme and tracks are inspired by medieval fantasy game Elden Ring, Final Fantasy XVI, Legend of Zelda - Breath of the Wild, etc.",
    sections: [
      {
        heading: "Boss Battle Theme",
        mux: "TJ9WJH00PERINn2yhtvy01Cjl5qEbkG6DfRrOjrzSFHec",
        ratio: "16/9",
        credit:
          "Elden Ring (2022) boss fight clip. All rights of the visual content belong to FromSoftware. I own strictly the audio demonstrated, and no part of the visual components.",
      },
      {
        heading: "Main Title Theme",
        tracks: [
          {
            title: "Above the Clouds (Morning Ver.)",
            audio:
              "https://xesyloh.github.io/davidleecompose/assets/audio/1 Menu Title (Morning Version).mp3",
            image: "genshintitlemorning.png",
          },
          {
            title: "Above the Clouds (Evening Ver.)",
            audio:
              "https://xesyloh.github.io/davidleecompose/assets/audio/2 Menu Title (Evening Version).mp3",
            image: "genshintitlenight.png",
          },
        ],
      },
      {
        heading: "Island Map Theme",
        tracks: [
          {
            title: "Miyoko Bay Village (Morning Ver.)",
            audio:
              "https://xesyloh.github.io/davidleecompose/assets/audio/5 Miyoko Bay Village (Morning Version).mp3",
            image: "lurelinmorning.png",
          },
          {
            title: "Miyoko Bay Village (Evening Ver.)",
            audio:
              "https://xesyloh.github.io/davidleecompose/assets/audio/6 Miyoko Bay Village (Evening Version).mp3",
            image: "lurelinnight.png",
          },
        ],
      },
    ],
  },
  {
    group: "film",
    title: "Fermentation",
    subtitle: "Original score",
    kind: "Music to picture",
    image: "ferment-thumbnail.jpg",
    postTitle: "Fermentation - Original Score Composition",
    excerpt: "Original Score Composition",
    role: "Composer",
    tools: "Logic Pro X",
    description:
      'Composed original soundtrack titled "Fermentation" inspired by fantastical microbial reactions that unfold right in front of us every single day. These tiny chemical changes does not just break down, but also create something new for us. And their amazing work often go unnoticed due to their tiny, unseen nature.',
    sections: [
      {
        heading: "Video",
        mux: "idt2tJn53PXer1vb71llCOOa02yVLiiZRab6nie1XCdc",
        ratio: "480/253",
        credit:
          "Wrought (2022) is a Canadian documentary and animated short film directed by Joel Penner and Anna Sigrithur (Biofilm Productions) that uses time-lapse photography to explore rot, fermentation, and decay. All rights of the visual content belong to Biofilm Productions. I own strictly the audio demonstrated, and no part of the visual components.",
      },
    ],
  },
];
