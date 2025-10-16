# Academics Content Display Guide

This guide explains how content is displayed for all academic sections in the Visdom Waves Dashboard.

## Content Types Supported

The `ContentPlaceholder` component now supports the following content types:

### 1. **Text Content** (String)
Displayed in a beautifully formatted card with proper typography and spacing.

**Sections using text content:**
- Syllabus
- Road Map
- Concept Overview
- Pre-Requisites
- Final Out Comes
- Definitions
- History
- Evolution
- Importance
- Feature Enhancements
- Practice Exercises
- Previous Question Papers
- Doubts Clarification
- Assignment
- Experiments
- Simulation
- VR - AR
- Activities

**Example:**
```javascript
syllabus: "Understanding linear equations in one and two variables"
```

### 2. **Array Content** (List)
Displayed as a numbered list with professional styling.

**Sections using array content:**
- Terminology (list of terms)
- Applications (list of applications)

**Example:**
```javascript
terminology: ["Variable", "Coefficient", "Constant", "Solution"]
applications: ["Economics", "Engineering", "Physics"]
```

### 3. **Video Content** (.mp4 URLs)
Displayed with a video player that includes:
- ✅ Playback controls
- ✅ Download button
- ✅ Full-screen support
- ✅ Responsive design

**Sections supporting video:**
- Lecture
- 2D/3D Animation

**Example:**
```javascript
lecture: "https://archive.org/download/math-algebra/video.mp4"
```

### 4. **PDF Content** (.pdf URLs)
Displayed with an embedded PDF viewer that includes:
- ✅ In-browser PDF viewing
- ✅ Download button
- ✅ Responsive design

**Sections supporting PDF:**
- PDF
- Lecture (if PDF instead of video)
- Syllabus (if PDF instead of text)

**Example:**
```javascript
pdf: "/maths/Maths.pdf"
```

### 5. **Special Interactive Sections**

**Question Generator:**
- Custom upload interface for PDF files
- Generates questions from uploaded content

**Learning Through Gaming:**
- Displays gaming-related content with special styling

## How Content is Displayed

### Content Display Flow

1. **Component checks if content exists**
   - If no content → Shows placeholder with "No content available"

2. **Component detects content type**
   - PDF file → PDF viewer with download
   - Video file → Video player with download
   - Array → Numbered list
   - Text → Formatted text card

3. **Component renders with appropriate styling**
   - Section-specific icons
   - Proper formatting
   - Responsive layout

## Section-Specific Icons

Each section has a unique colored icon:

| Section | Icon | Color |
|---------|------|-------|
| Syllabus | BookOpen | Blue |
| Road Map | Target | Green |
| Concept Overview | Lightbulb | Yellow |
| Pre-Requisites | ListChecks | Orange |
| Final Out Comes | Target | Emerald |
| Terminology | BookOpen | Indigo |
| Definitions | FileText | Cyan |
| History | BookOpen | Amber |
| Evolution | Target | Teal |
| Importance | Lightbulb | Rose |
| Applications | Target | Violet |
| Feature Enhancements | Lightbulb | Fuchsia |
| Practice Exercises | ListChecks | Lime |
| Previous Question Papers | FileText | Sky |
| Doubts Clarification | Lightbulb | Pink |
| 2D/3D Animation | Play | Purple |
| Assignment | FileText | Red |
| Experiments | Lightbulb | Green |
| Simulation | Play | Blue |
| VR - AR | Play | Indigo |
| Activities | Gamepad2 | Orange |

## Current Data Structure

Each topic in `academics-data.js` has a `content` object with all sections:

```javascript
{
  id: "linear-equations",
  name: "Linear Equations",
  difficulty: "Beginner",
  duration: "2 hours",
  status: "completed",
  content: {
    syllabus: "Understanding linear equations...",
    roadMap: "Basic concepts → Solving methods...",
    conceptOverview: "Linear equations form...",
    preRequisites: "Basic arithmetic operations...",
    finalOutcomes: "Ability to solve real-world...",
    terminology: ["Variable", "Coefficient", "Constant"],
    definitions: "A linear equation is...",
    history: "Linear equations have been...",
    evolution: "From geometric problems...",
    importance: "Essential for advanced...",
    lecture: "https://archive.org/download/.../video.mp4",
    applications: ["Economics", "Engineering", "Physics"],
    featureEnhancements: "Interactive graphing...",
    practiceExercises: "50+ problems with...",
    previousQuestionPapers: "Last 5 years board...",
    questionGenerator: "AI-powered question...",
    doubtsClrification: "24/7 doubt clearing...",
    learningThroughGaming: "Equation solving games...",
    animation2D3D: "Visual representation...",
    assignment: "Weekly assignments...",
    experiments: "Virtual lab experiments...",
    simulation: "Interactive simulations...",
    vrAr: "Immersive VR experience...",
    activities: "Group projects and...",
    pdf: "/maths/Maths.pdf",
  }
}
```

## Viewing Content

### Navigation Path
1. Go to **Academics** section
2. Select a **Subject** (e.g., Mathematics)
3. Select a **Chapter** (e.g., Algebra)
4. Select a **Topic** (e.g., Linear Equations)
5. **Sidebar shows all available sections**
6. Click any section to view its content

### Example: Viewing a Lecture Video
1. Navigate to: Academics → Mathematics → Algebra → Linear Equations
2. Click **"Lecture"** in the sidebar
3. Video player appears with:
   - Video playback controls
   - Download button
   - Full-screen option

### Example: Viewing Terminology
1. Navigate to: Academics → Mathematics → Algebra → Linear Equations
2. Click **"Terminology"** in the sidebar
3. Numbered list appears with all terms

## Adding New Content

### To add text content:
```javascript
newSection: "Your text content here. Can be multiple lines."
```

### To add list content:
```javascript
newSection: ["Item 1", "Item 2", "Item 3"]
```

### To add video content:
```javascript
newSection: "https://example.com/video.mp4"
// or
newSection: "/local/path/video.mp4"
```

### To add PDF content:
```javascript
newSection: "https://example.com/document.pdf"
// or
newSection: "/local/path/document.pdf"
```

## Testing Checklist

After adding content, verify:

- [ ] Content displays properly in its section
- [ ] Icons and colors are correct
- [ ] Videos are playable (if applicable)
- [ ] PDFs are viewable (if applicable)
- [ ] Download buttons work (for videos/PDFs)
- [ ] Lists are properly formatted (if applicable)
- [ ] Text is readable with proper line breaks
- [ ] No console errors
- [ ] Responsive design works on mobile

## Troubleshooting

### Content not showing:
1. Check data file for typos in section names
2. Ensure content value is not null/undefined
3. Check browser console for errors

### Video not playing:
1. Verify video URL is accessible
2. Check video format (MP4 recommended)
3. Test direct URL in browser

### PDF not loading:
1. Verify PDF URL is accessible
2. Check PDF is not password-protected
3. Test direct URL in browser

### Formatting issues:
1. Check for special characters in text
2. Verify array structure for lists
3. Use `\n` for line breaks in text

## Notes

- **Performance**: Large videos/PDFs may take time to load
- **Browser Support**: Video/PDF viewing requires modern browser
- **Accessibility**: All content includes proper semantic HTML
- **Mobile**: All sections are fully responsive

## Support Files

- **Component**: `components/placeholders/content-placeholder.tsx`
- **Data File**: `data/academics-data.js`
- **Page Renderer**: `app/academics/[subject]/[chapter]/[topic]/[section]/page.tsx`
