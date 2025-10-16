export const healthWellnessData = {
  categories: [
    {
      id: "physical-health",
      name: "Physical Health",
      description: "Maintain physical fitness and healthy habits",
      content: {
        videos: [
          {
            id: 1,
            title: "Daily Exercise Routine for Students",
            duration: "8:30",
            thumbnail: "/media/sidebar-icons/physical-health.svg",
            videoUrl: "/media/Health and wellness/Exercises/Expert's advice/Exercises+1.mp4",
          },
          {
            id: 2,
            title: "Nutrition for Growing Minds",
            duration: "12:15",
            thumbnail: "/coming-soon.jpg",
            videoUrl: "/media/Health and wellness/Nutrition/Expert's advice/Nutrition+1.mp4",
          },
          {
            id: 3,
            title: "Advanced Exercise Techniques",
            duration: "10:45",
            thumbnail: "/media/sidebar-icons/physical-health.svg",
            videoUrl: "/media/Health and wellness/Exercises/Expert's advice/Exercise+3.mp4",
          },
        ],
        expertTalks: [
          {
            id: 1,
            title: "Importance of Sleep for Students",
            expert: "Dr. Amit Patel",
            duration: "20:30",
            videoUrl: "/media/Health and wellness/mental health/sleep/Sleep+1.mp4",
          },
        ],
        pdfs: [
          {
            id: 1,
            title: "Eye Strain Prevention Guide",
            pages: 15,
            pdfUrl: "/media/Health and wellness/physical health/eyes/eye strain/EyeStrain (1).pdf",
          },
          {
            id: 2,
            title: "Tooth Decay Prevention",
            pages: 12,
            pdfUrl: "/media/Health and wellness/physical health/tooth/toothdecay (1).pdf",
          },
        ],
        adviceBlocks: [
          "Drink at least 8 glasses of water daily",
          "Get 8-9 hours of sleep every night",
          "Exercise for at least 30 minutes daily",
          "Eat a balanced diet with fruits and vegetables",
        ],
      },
    },
    {
      id: "mental-health",
      name: "Mental Health",
      description: "Develop emotional resilience and mental well-being",
      content: {
        videos: [
          {
            id: 1,
            title: "Managing Study Stress",
            duration: "10:45",
            thumbnail: "/media/sidebar-icons/mental-health.svg",
            videoUrl: "/media/Health and wellness/mental health/sleep/sleep+2.mp4",
          },
          {
            id: 2,
            title: "Building Self-Confidence",
            duration: "14:20",
            thumbnail: "/media/sidebar-icons/emotional-intelligence.svg",
            videoUrl: "/media/Health and wellness/physical health/eyes/eye strain/Eye+Strain+.mp4",
          },
        ],
        expertTalks: [
          {
            id: 1,
            title: "Mindfulness for Students",
            expert: "Dr. Meera Gupta",
            duration: "25:15",
            videoUrl: "/media/Health and wellness/Nutrition/Expert's advice/Nutrition+2.mp4",
          },
        ],
        pdfs: [
          {
            id: 1,
            title: "Sleep Guide for Students",
            pages: 20,
            pdfUrl: "/media/Health and wellness/mental health/sleep/sleep (1).pdf",
          },
          {
            id: 2,
            title: "Night Blindness Information",
            pages: 18,
            pdfUrl: "/media/Health and wellness/physical health/eyes/night blindness/Night+Blindness (1).pdf",
          },
        ],
        adviceBlocks: [
          "Practice deep breathing when feeling anxious",
          "Talk to someone you trust about your feelings",
          "Take regular breaks during study sessions",
          "Engage in activities you enjoy",
        ],
      },
    },
  ],
}
