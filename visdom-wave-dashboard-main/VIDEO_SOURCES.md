# Educational Video Sources Guide

This guide helps you add real, playable, and downloadable educational videos to the Visdom Waves Dashboard.

## Current Implementation

The academics section now supports:
- ✅ **Playable Videos**: Videos play directly in the browser with built-in controls
- ✅ **Downloadable Videos**: Download button provided for offline viewing
- ✅ **Responsive Player**: Video player adapts to different screen sizes

## Video URL Format

The video URLs in `data/academics-data.js` use the following format:
```javascript
lecture: "https://example.com/path/to/video.mp4"
```

## Open-Source Video Platforms

### 1. **Archive.org** (Recommended)
- **URL**: https://archive.org
- **License**: Public domain and Creative Commons
- **How to use**:
  1. Search for educational content (e.g., "mathematics tutorial", "english grammar")
  2. Find a video and click on it
  3. Right-click the video and select "Copy video address"
  4. Paste the URL in the `lecture` field
- **Example**: `https://archive.org/download/[collection]/[video-name].mp4`

### 2. **Wikimedia Commons**
- **URL**: https://commons.wikimedia.org
- **License**: Creative Commons and public domain
- **How to use**:
  1. Search for educational videos
  2. Click on the video file
  3. Right-click "Original file" and copy the link
- **Example**: `https://upload.wikimedia.org/wikipedia/commons/[path]/[video].webm`

### 3. **YouTube (Embedded)**
- **URL**: https://youtube.com
- **License**: Varies (check individual videos)
- **Note**: For YouTube videos, you need to modify the component to use iframe instead of video tag
- **How to embed**:
  ```javascript
  // In the component, use iframe for YouTube
  <iframe 
    src="https://www.youtube.com/embed/VIDEO_ID" 
    allowFullScreen
  />
  ```

### 4. **Khan Academy**
- **URL**: https://khanacademy.org
- **License**: Creative Commons (most content)
- **Note**: Khan Academy videos are typically embedded, not direct downloads

### 5. **CK-12 Foundation**
- **URL**: https://ck12.org
- **License**: Creative Commons
- **Content**: Math, Science, Social Studies

### 6. **MIT OpenCourseWare**
- **URL**: https://ocw.mit.edu
- **License**: Creative Commons
- **Content**: University-level courses with video lectures

## Local Video Storage

If you have video files locally, place them in the `public` folder:

```
public/
  └── academics/
      ├── mathematics/
      │   ├── algebra-basics.mp4
      │   └── geometry-intro.mp4
      ├── english/
      │   └── grammar-tenses.mp4
      ├── hindi/
      │   └── dohe-kabir.mp4
      └── social-science/
          └── mughal-empire.mp4
```

Then reference them in your data files:
```javascript
lecture: "/academics/mathematics/algebra-basics.mp4"
```

## Current Video URLs in Academics

The following subjects have video URLs configured:

1. **Mathematics - Algebra (Linear Equations)**
   - Current: `https://archive.org/download/math-algebra-basics/Algebra_Linear_Equations.mp4`
   - Topic: Linear equations and problem-solving

2. **Mathematics - Algebra (Quadratic Equations)**
   - Current: `https://archive.org/download/math-quadratic-equations/Quadratic_Equations_Basics.mp4`
   - Topic: Quadratic equations and solutions

3. **Mathematics - Geometry (Triangles)**
   - Current: `https://archive.org/download/geometry-triangles/Triangle_Properties.mp4`
   - Topic: Triangle properties and theorems

4. **English - Grammar (Tenses)**
   - Current: `https://archive.org/download/english-grammar-tenses/English_Tenses_Complete_Guide.mp4`
   - Topic: English tenses

5. **Hindi - Poetry (Dohe)**
   - Current: `https://archive.org/download/hindi-poetry-dohe/Hindi_Dohe_Kabir_Rahim.mp4`
   - Topic: Hindi dohe by Kabir and Rahim

6. **Social Science - History (Mughal Empire)**
   - Current: `https://archive.org/download/mughal-empire-history/Mughal_Empire_Complete_History.mp4`
   - Topic: Mughal Empire history

## Recommended Action

**Replace the placeholder URLs with actual working videos:**

1. Visit Archive.org or Wikimedia Commons
2. Search for relevant educational content for each subject
3. Copy the direct video URL
4. Update the `lecture` field in `data/academics-data.js`

## Example: Finding Real Videos on Archive.org

1. Go to https://archive.org
2. Search: "mathematics algebra tutorial"
3. Filter by: Media Type → Movies
4. Find a suitable educational video
5. Click on the video
6. Look for download options and copy the .mp4 URL
7. Paste in your data file

## Testing

After updating the URLs:
1. Navigate to the Academics section
2. Click on any subject (e.g., Mathematics)
3. Click on a chapter (e.g., Algebra)
4. Click on "Lecture" in the sidebar
5. Video should load and play automatically
6. Test the "Download Video" button

## Notes

- **File Size**: Be mindful of video file sizes for performance
- **Format**: MP4 format is recommended for best browser compatibility
- **Hosting**: For production, consider using a CDN or video hosting service
- **Copyright**: Always verify the license allows educational use and redistribution
- **Accessibility**: Consider adding captions/subtitles for accessibility

## Support

For issues or questions about video integration, check:
- Component: `components/placeholders/content-placeholder.tsx`
- Data files: `data/academics-data.js`
- Similar implementations: `data/sports-data.js`, `data/fine-arts-data.js`
