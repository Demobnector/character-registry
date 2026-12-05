
window.registerCharacter({
  id: "katie",
  name: "Katherine Everly",
  avatar: "avatar.png",
  initials: "KE",

  // ---- Statistics page (stats.html) ----
  // Numerical attributes are intentionally omitted until the stat scale is finalized.
  combat: {
    classification: "Close Combat Specialist",
    rank: "A+",
    age: "22",
    height: "140 cm"
  },

  overview: {
    fullName: "Katherine Everly (Katie)",
    height: "4'7\" (140 cm)",
	birthday: "January 6",
    gender: "Female",
    occupation: "Close Combat Specialist",
    age: "22",

    personalitySummary: `Katherine is generally joyful, bright, carefree, sociable, and outgoing. She enjoys celebrating, dancing, and vibing to music, and often invites Natasha to join her activities. She is well-regarded within the organization and dislikes bad habits such as smoking and drinking. Around strangers, she can be extroverted while also showing an ambiverted side.`,

	backgroundSummary: `Katherine is a Kitsune demi-human assigned to the same organization and district as Natasha. Her natural physiology grants her enhanced senses of smell and hearing, alongside exceptionally high stamina that allows her to run for extended periods. Despite these advantages, her ordinary physical strength is comparable to that of an average girl. Her primary combat capability comes from Beast Mode, which allows her to transform her limbs and greatly enhance her physical capabilities.`,

    likes: [
      "Dancing and vibing",
      "Having days off",
      "Taking selfies and pictures",
      "Sharing and listening to stories",
      "Dogs and Cats",
      "Hot springs",
    ],

    dislikes: [
      "Contaminated or unpleasant smells",
      "Bad habits, particularly smoking and drinking",
      "Bugs",
    ],

    hobbies: [
      "Checking on others",
      "Watering plants",
      "Doomscrolling on social media",
      "Going outside for walks",
      "Cleaning",
    ],

    powers: [
      "Enhanced Sense of Smell",
      "Enhanced Hearing",
      "High Stamina",
      "Beast Mode",
      "Partial and Full Limb Transformation",
      "Enhanced Mobility"
    ],

    
	relationshipBehavior: `Katherine frequently spends time with Natasha, often inviting her to participate in activities, teasing her, or simply enjoying her company. She is particularly fond of getting Natasha involved in her carefree antics, even when Natasha would rather maintain her usual composed demeanor. Katherine also enjoys checking up on people around her.`,

	equipment: `Katherine does not carry specialized combat equipment. Instead, she relies entirely on her natural physical traits and Beast Mode, which allows her to transform her limbs for offensive and defensive purposes.`
  },

  tags: [
    { label: "Female", style: "accent" },
    { label: "Close Combat Specialist", style: "gold" },
  ],

  stats: [
    { label: "Height", value: "4'7\" (140 cm)" },
    { label: "Role", value: "Close Combat" },
    { label: "Race", value: "Kitsune Demi-human" },
  ],

  galleryCategories: {
    order: ["official", "collab", "fanart"],
    names: {
      official: "Official",
      collab: "Collaborations and Fanart"
    },
    icons: {
      official: "",
      collab: ""
    }
  },

  gallery: [
    {
      src: "katie.png",
      title: "Whole Body Picture",
      date: "",
      category: "official",
      description: ""
    }
  ],

  videos: [],

  extra: {
	trivia: [
	  "Frequently sticks with Natasha and invites her to participate in various activities.",
	  "Enjoys teasing Natasha with plushies.",
	  "Sometimes secretly watches other employees while they work, only to interrupt them unexpectedly.",
	  "Occasionally jump-scares employees when they least expect it."
	],


	dailyLife: `Katherine's daily routine includes stretching and exercising, checking up on others, and keeping track of organizational updates concerning monster outbreaks and related incidents.`,

    habits: [
      {
        label: "Checking on Others",
        text: "Makes a point of checking up on people around her."
      },
      {
        label: "Outbreak Updates",
        text: "Keeps track of updates regarding monster outbreaks and related organizational activity."
      }
    ]
  }
});
