window.registerCharacter({
  id: "chloe",
  name: "Chloe C. Vance",
  avatar: "avatar.png",
  initials: "CV",

  // ---- Statistics page (stats.html) ----
  // Numerical attributes are intentionally omitted until the stat scale is finalized.
  combat: {
    classification: "Student",
    rank: "N/A",
    age: "16",
    height: "157 cm"
  },

  overview: {
    fullName: "Chloe Clover Vance (Chloe)",
    height: "5'2\" (157 cm)",
    birthday: "October 24",
    gender: "Female",
    occupation: "Student",
    age: "16",

    personalitySummary: `Chloe comes across as calm, observant, and slightly deadpan on the surface, often keeping a composed expression that makes her hard to read at first glance. However, once she warms up to someone or feels comfortable in the moment, a much brighter, expressive, and playfully cheerful side shows through. She is grounded, quietly attentive to her surroundings, and prefers genuine connections over loud crowds.`,

    backgroundSummary: `Chloe is an ordinary high school student with no supernatural powers or combat enhancements, living a grounded, everyday life. Despite lacking special abilities, she is perceptive, quick-witted, and adaptable when dealing with daily challenges or unexpected situations around campus. Her quiet presence often makes her a steady anchor among louder, more energetic peers.`,

    likes: [
      "Clear blue skies and breezy weather",
      "Quiet walks after school",
      "Sketchbooks and stationery",
      "Comforting warm drinks",
      "Candid photos with close friends",
      "Relaxing weekends"
    ],

    dislikes: [
      "Overly loud or chaotic crowds",
      "Being rushed without a reason",
      "Humid, stuffy weather",
      "Dishonesty and fake enthusiasm"
    ],

    hobbies: [
      "People-watching from the hallway or window",
      "Listening to lo-fi and instrumental playlists",
      "Collecting small trinkets and pins",
      "Taking casual walks around town",
      "Doodling in the margins of her notebooks"
    ],

    skills: [
      "Keen Situational Awareness",
      "Composed Under Pressure"
    ],

    relationshipBehavior: `Around acquaintances and strangers, Chloe keeps her reactions minimal and polite, relying on subtle glances or brief replies. With people she genuinely trusts, she drops her poker face completely—flashing bright smiles, throwing peace signs in photos, and teasing them in a lighthearted, deadpan way.`,

    equipment: ''
  },

  tags: [
    { label: "Female", style: "accent" },
    { label: "Student", style: "gold" },
  ],

  stats: [
    { label: "Height", value: "5'2\" (157 cm)" },
    { label: "Role", value: "Student" },
    { label: "Race", value: "Human" },
  ],

  galleryCategories: {
    order: ["official", "illustrations", "collab", "fanart"],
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
      src: "chloe.png",
      title: "Chloe",
      date: "2026",
      category: "official",
      description: "A piece sign selfie."
    },
    {
      src: "school.png",
      title: "Whole Body Picture",
      date: "2026",
      category: "official",
      description: "An image taken inside her the school."
    },
    {
      src: "character2.jpg",
      title: "School",
      date: "February 19, 2023",
      category: "illustrations",
      description: "Experimening even further at the moment."
    },
    {
      src: "character1.jpg",
      title: "Cliffside Sea II",
      date: "November 12, 2022",
      category: "illustrations",
      description: "Attempted recreation of the first one by digitalizing a sketch."
    },
    {
      src: "character0.jpg",
      title: "Cliffside Sea",
      date: "October 20, 2022",
      category: "illustrations",
      description: "Very first digital art and character design."
    },
  ],

  videos: [],

  extra: {
    trivia: [
      "Her default expression is so deadpan that classmates often think she is annoyed, even when she is completely relaxed.",
      "She almost always instinctively throws a peace sign whenever a camera is pointed at her by a close friend.",
      "She was originally designed back in 2022 before receiving an updated look ahead of 2026.",
      "Despite her cool exterior, she gets easily flustered when complimented unexpectedly."
    ],

    dailyLife: `Chloe's daily routine revolves around attending classes, taking unhurried walks between campus buildings, listening to music during breaks, and unwinding quietly after school.`,

    habits: [
      {
        label: "Deadpan-to-Smile Shift",
        text: "Switches abruptly from an unreadable poker face to a bright grin the moment she spots a close friend."
      },
      {
        label: "Quiet Observation",
        text: "Tends to notice small details in her surroundings before anyone else speaks up."
      }
    ]
  }
});
