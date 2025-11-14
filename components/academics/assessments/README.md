# Academic Assessment System

A comprehensive multi-level assessment system for the Visdom Waves education platform.

## Overview

The assessment system provides a 4-level progressive testing framework that helps students master topics through iterative learning. Each level becomes available only after completing the previous one.

## Features

- **4 Progressive Levels**: Each level increases in difficulty and question complexity
- **Proctoring**: Real-time object detection to monitor for cheating
- **Timer Tracking**: Automatic time tracking for each assessment
- **Grade Calculation**: Automatic grade assignment based on attempts
- **Instructions Screen**: Audio-enabled instructions before each assessment
- **Persistent State**: Local storage saves progress during assessments
- **Responsive Design**: Works across all device sizes

## Level Types

### Level 1: Single Choice Questions
- Multiple choice questions with one correct answer
- Students must answer all questions correctly to pass
- Incorrect answers are shown for review and retry

### Level 2: Multiple Choice (2 options)
- Questions with exactly 2 correct answers
- Students can select up to 2 options per question
- Progressive - only incorrect questions are re-shown

### Level 3: Sequence Ordering
- Drag-and-drop interface to arrange items in correct order
- Tests understanding of processes, timelines, or hierarchies
- Visual feedback during interaction

### Level 4: Multiple Choice (up to 4 options)
- Questions with 0-4 correct answers
- Includes "None of the Options are correct" option
- Most challenging level

## File Structure

```
components/academics/assessments/
├── AssessmentSelection.tsx      # Main selection screen for levels
├── InstructionsScreen.tsx       # Pre-assessment instructions
├── Level1Questions.tsx          # Single choice questions
├── Level2Questions.tsx          # Two-answer multiple choice
├── Level3Questions.tsx          # Drag-and-drop sequencing
├── Level4Questions.tsx          # Multi-answer questions
├── ObjectDetection.tsx          # Proctoring component
├── MultipleChoiceQuestion.tsx   # Reusable MCQ component
├── CustomPopup.tsx              # Confirmation dialogs
├── utilities.ts                 # Helper functions
├── types.ts                     # TypeScript type definitions
├── assessments.css              # Styling
└── README.md                    # This file
```

## Usage

### Basic Implementation

1. **Add Assessment Route**
   ```tsx
   // app/academics/[subject]/[chapter]/[topic]/assessment/page.tsx
   import AssessmentSelection from "@/components/academics/assessments/AssessmentSelection";
   
   export default function AssessmentPage({ params }) {
     return (
       <AssessmentSelection
         subjectId={params.subject}
         chapterId={params.chapter}
         topicId={params.topic}
         topicName="Your Topic Name"
         completedLevels={{ Level1: false, Level2: false, Level3: false, Level4: false }}
       />
     );
   }
   ```

2. **Add Assessment Button to Sidebar**
   ```tsx
   // Already implemented in topic-sidebar.tsx
   <Button onClick={() => router.push(`/academics/${subject}/${chapter}/${topic}/assessment`)}>
     <ClipboardCheck className="h-4 w-4 mr-2" />
     Take Assessment
   </Button>
   ```

### Question Data Format

#### Level 1 Questions
```typescript
const level1Questions = [
  {
    id: "1",
    question: "What is 2 + 2?",
    options: ["3", "4", "5", "6"],
    correctAnswer: "4"
  }
];
```

#### Level 2 Questions
```typescript
const level2Questions = [
  {
    id: "1",
    text: "Which are prime numbers?",
    options: ["2", "3", "4", "5"],
    correctAnswers: ["2", "3"]  // Max 2 answers
  }
];
```

#### Level 3 Questions
```typescript
const level3Questions = [
  {
    id: "1",
    question: "Arrange steps in order:",
    correctSequence: ["Step 1", "Step 2", "Step 3", "Step 4"]
  }
];
```

#### Level 4 Questions
```typescript
const level4Questions = [
  {
    id: "1",
    text: "Select renewable energy sources:",
    options: ["Solar", "Wind", "Coal", "Natural Gas"],
    correctAnswers: ["Solar", "Wind"]  // 0-4 answers
  }
];
```

## Grading System

The system uses an attempt-based grading scale:

- **Grade A**: 1 attempt (perfect first try)
- **Grade B**: 2 attempts
- **Grade C**: 3 attempts
- **Grade D**: 4+ attempts

## Local Storage Keys

The system uses these local storage keys per level:

- `level[1-4]_answers` - Current answers
- `level[1-4]_elapsedTime` - Time spent
- `level[1-4]_submitCount` - Number of attempts
- `level[1-4]_completed` - Completion status
- `level[1-4]_correctlyAnswered` - Correct question IDs

## Proctoring Features

The ObjectDetection component uses TensorFlow.js and COCO-SSD to:

- Detect cell phones in the camera view
- Show warnings after repeated detection
- Track violation count
- Optionally send alerts (can be configured)

**Note**: Proctoring requires:
- Webcam access
- User permission
- `@tensorflow/tfjs` and `@tensorflow-models/coco-ssd` packages
- `react-webcam` package

## Dependencies

Add these to your `package.json`:

```json
{
  "dependencies": {
    "@tensorflow/tfjs": "^4.x.x",
    "@tensorflow-models/coco-ssd": "^2.x.x",
    "react-webcam": "^7.x.x",
    "react-toastify": "^9.x.x"
  }
}
```

## Styling

The system uses a combination of:
- Tailwind CSS for utility classes
- Custom CSS in `assessments.css`
- Bootstrap Icons for icons

Key color scheme:
- Primary: `#5655bd`
- Success: `#73f038`
- Background: `#f5f3fe`
- Hover: `#4544a5`

## API Integration (To Do)

Currently uses mock data. To integrate with backend:

1. Replace mock questions in `AssessmentSelection.tsx`
2. Implement API calls to save results
3. Fetch `completedLevels` from backend
4. Store assessment history

Example API structure:
```typescript
POST /api/assessments/submit
{
  "studentId": "...",
  "topicId": "...",
  "level": "Level1",
  "grade": "A",
  "attempts": 1,
  "timeTaken": 300
}

GET /api/assessments/status?topicId=...
Response: {
  "completedLevels": { "Level1": true, "Level2": false, ... },
  "results": [...]
}
```

## Accessibility

- Keyboard navigation supported
- Screen reader compatible labels
- High contrast colors
- Clear focus indicators
- Audio instructions available

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (webcam proctoring requires permissions)
- Mobile: Responsive but proctoring may be limited

## Troubleshooting

### Object Detection Not Working
- Ensure webcam permissions are granted
- Check TensorFlow dependencies are installed
- Verify HTTPS is used (required for webcam access)

### Progress Not Saving
- Check local storage is enabled
- Verify keys are unique per level
- Clear browser cache if issues persist

### Questions Not Displaying
- Verify question data format matches types
- Check console for errors
- Ensure all required fields are present

## Future Enhancements

- [ ] Backend integration for question storage
- [ ] Advanced analytics dashboard
- [ ] Peer comparison features
- [ ] Timed assessments with countdown
- [ ] Question randomization
- [ ] Difficulty adaptive testing
- [ ] Certificate generation
- [ ] Export results to PDF

## Contributing

When adding new features:
1. Follow the existing component structure
2. Maintain TypeScript types
3. Update this README
4. Test across all levels
5. Ensure accessibility standards

## License

Part of the Visdom Waves education platform.
