export const config = {
  company: {
    name: "Visdom EduTech",
    productName: "Visdom Wave",
    phone: "+91 9876543210",
    email: "support@visdomwave.in",
    logo: "/logo.jpg",
  },
  theme: {
    primary: "#00334e",
    secondary: "#145374",
    accent: "#5588a3",
    background: "#e8e8e8",
    text: "#00334e",
  },
  student: {
    name: "Tagore Athikela",
    class: "Class 8-A",
    avatar: "/sidebar-icons/teacher.svg",
  },
  proctoring: {
    PROCTOR_FPS: 1,                    // Detection frequency (frames per second)
    EXIT_ATTEMPT_LIMIT: 3,             // Max exit attempts before auto-submit (ONLY exit attempts count)
    AUDIO_RMS_THRESHOLD: 0.08,         // Audio detection sensitivity (0-1)
    FACE_ABSENT_SECONDS: 3,            // Seconds before face absent triggers
    HEAD_TURN_SECONDS: 2,              // Seconds before head turn triggers
    LIP_MOVEMENT_SECONDS: 2,           // Seconds before lip movement triggers
    ENABLE_TTS_WARNINGS: false,        // Disabled - only visual popups, no voice warnings
    ENABLE_SNAPSHOTS: true,            // Enable thumbnail snapshots
    SNAPSHOT_MAX_SIZE: 50000,          // Max snapshot size (bytes)
    // New warning system - only exit attempts trigger auto-submit
    WARNING_TYPES: {
      // These only show warnings, don't count toward auto-submit
      DISPLAY_ONLY: ['lip', 'audio', 'object', 'face_turned', 'face_absent'],
      // Only these count toward auto-submit
      AUTO_SUBMIT: ['exit']
    }
  },
}
