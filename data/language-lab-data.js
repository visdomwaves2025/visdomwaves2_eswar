export const languageLabData = {
  features: [
    {
      id: "digital-dictionary",
      name: "Digital Video Dictionary",
      description: "Learn pronunciation with video demonstrations",
      thumbnail: "/media/sidebar-icons/dictionary.svg",
      content: {
        videos: [
          {
            id: 1,
            word: "Pronunciation Basics",
            category: "Fundamentals",
            duration: "8:30",
            videoUrl: "/media/english/9th+class+english+video.mp4",
            description: "Learn how to pronounce English words correctly",
          },
          {
            id: 2,
            word: "Common Words Guide",
            category: "Vocabulary",
            duration: "10:15",
            videoUrl: "/media/hindi/9th+class+hindi+video+.mp4",
            description: "Frequently mispronounced words and their correct pronunciation",
          },
        ],
        categories: [
          { name: "Nouns", count: 500, difficulty: "Beginner" },
          { name: "Verbs", count: 400, difficulty: "Beginner" },
          { name: "Adjectives", count: 300, difficulty: "Intermediate" },
          { name: "Advanced Vocabulary", count: 250, difficulty: "Advanced" },
        ],
        features: [
          "Video pronunciation guides",
          "Audio playback",
          "Word etymology and history",
          "Example sentences",
          "Related words and synonyms",
        ],
      },
    },
    {
      id: "vocabulary-test",
      name: "Vocabulary Test",
      description: "Test and improve your vocabulary skills",
      thumbnail: "/media/sidebar-icons/vocabulary.svg",
      content: {
        testTypes: [
          {
            id: 1,
            name: "Beginner Level Test",
            questions: 20,
            duration: "15 minutes",
            difficulty: "Easy",
            topics: ["Common words", "Basic vocabulary", "Everyday expressions"],
          },
          {
            id: 2,
            name: "Intermediate Level Test",
            questions: 25,
            duration: "20 minutes",
            difficulty: "Medium",
            topics: ["Academic vocabulary", "Idioms", "Phrasal verbs"],
          },
          {
            id: 3,
            name: "Advanced Level Test",
            questions: 30,
            duration: "25 minutes",
            difficulty: "Hard",
            topics: ["Technical terms", "Literary vocabulary", "Complex expressions"],
          },
        ],
        features: [
          "Instant feedback and scoring",
          "Detailed explanations for each answer",
          "Progress tracking over time",
          "Personalized word lists",
          "Timed and untimed modes",
        ],
        stats: {
          totalWords: 2000,
          categoriesCount: 15,
          usersCompleted: 5430,
        },
      },
    },
    {
      id: "audio-spelling",
      name: "Audio Spelling Test",
      description: "Practice spelling with audio pronunciation",
      thumbnail: "/media/sidebar-icons/audio-spelling-test.svg",
      content: {
        levels: [
          {
            id: 1,
            name: "Beginner Spelling",
            wordCount: 50,
            difficulty: "Easy",
            description: "Common 3-5 letter words with simple patterns",
            examples: ["cat", "dog", "house", "book", "tree"],
          },
          {
            id: 2,
            name: "Intermediate Spelling",
            wordCount: 75,
            difficulty: "Medium",
            description: "Moderately complex words with varied patterns",
            examples: ["rhythm", "necessary", "occurred", "receive", "accommodate"],
          },
          {
            id: 3,
            name: "Advanced Spelling",
            wordCount: 100,
            difficulty: "Hard",
            description: "Challenging words often misspelled",
            examples: ["conscientious", "millennium", "entrepreneur", "bureaucracy"],
          },
        ],
        features: [
          "Audio pronunciation for each word",
          "Multiple attempts allowed",
          "Hints and clues available",
          "Visual word breakdown",
          "Spelling rules and patterns",
        ],
        practiceMode: {
          enabled: true,
          features: [
            "Unlimited practice sessions",
            "Custom word lists",
            "Slow/fast playback speed",
            "Repeat audio option",
          ],
        },
      },
    },
  ],
  resources: {
    guides: [
      {
        title: "English Grammar Essentials",
        type: "PDF",
        pages: 45,
        pdfUrl: "/media/english/english.pdf",
      },
      {
        title: "Hindi Language Basics",
        type: "PDF",
        pages: 38,
        pdfUrl: "/media/hindi/हिंदी.pdf",
      },
    ],
    tips: [
      "Practice pronunciation daily for 10-15 minutes",
      "Use context clues to understand new words",
      "Keep a vocabulary journal",
      "Read regularly in your target language",
      "Listen to native speakers and podcasts",
    ],
  },
}
