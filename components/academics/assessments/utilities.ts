// Utility function for drawing rectangles for object detection
export const drawRect = (detections: any[], ctx: CanvasRenderingContext2D) => {
  detections.forEach((prediction) => {
    const [x, y, width, height] = prediction["bbox"];
    const text = prediction["class"];

    console.log(prediction.class, x, y);

    // Set styling
    const color = Math.floor(Math.random() * 16777215).toString(16);
    ctx.strokeStyle = "#" + color;
    ctx.font = "18px Arial";

    // Draw rectangles and text
    ctx.beginPath();
    ctx.fillStyle = "#" + color;
    ctx.fillText(text, x, y);
    ctx.rect(x, y, width, height);
    ctx.stroke();
  });
};

// Shuffle array utility for Level 3
export const shuffle = <T>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

// Format time in MM:SS format
export function formatTime(seconds: number): string {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes === 0) {
    return `${padZero(minutes)}:${padZero(remainingSeconds)} Secs`;
  } else if (minutes === 1) {
    return `${padZero(minutes)}:${padZero(remainingSeconds)} Min`;
  } else {
    return `${padZero(minutes)}:${padZero(remainingSeconds)} Mins`;
  }
}

function padZero(value: number): string {
  return value.toString().padStart(2, "0");
}

// Format duration for display
export function formatDuration(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;

  const parts: string[] = [];

  if (hours > 0) {
    parts.push(`${hours} ${hours === 1 ? 'hour' : 'hours'}`);
  }

  if (minutes > 0) {
    parts.push(`${minutes} ${minutes === 1 ? 'minute' : 'minutes'}`);
  }

  if (remainingSeconds > 0) {
    parts.push(`${remainingSeconds} ${remainingSeconds === 1 ? 'second' : 'seconds'}`);
  }

  return parts.join(' ');
}

// Get grade based on attempts
export const getGrade = (grade: number): string => {
  if (grade === 0 || grade === 1) {
    return "A";
  } else if (grade === 2) {
    return "B";
  } else if (grade === 3) {
    return "C";
  } else if (grade > 3) {
    return "D";
  } else {
    return "";
  }
};

// Clear local storage assessment data
export const clearLocalStorageData = () => {
  localStorage.removeItem("elapsedTime");
  localStorage.removeItem("submitCount");
  localStorage.removeItem("completed");
  localStorage.removeItem("answers");
  localStorage.removeItem("correctlyAnswered");
  localStorage.removeItem("totalSubmissions");
  localStorage.removeItem("timer");
  localStorage.removeItem("results");
  localStorage.removeItem("userSequences");
  localStorage.removeItem("attempts");
  localStorage.removeItem("questions");
  localStorage.removeItem("isSubmitted");
};

// Convert canvas to base64 thumbnail with size limit
export const canvasToThumbnail = (canvas: HTMLCanvasElement, maxSize: number = 50000): string | undefined => {
  try {
    // Create a smaller thumbnail
    const thumbnailCanvas = document.createElement('canvas');
    const thumbnailSize = 160; // Small thumbnail
    thumbnailCanvas.width = thumbnailSize;
    thumbnailCanvas.height = thumbnailSize;
    
    const ctx = thumbnailCanvas.getContext('2d');
    if (!ctx) return undefined;
    
    ctx.drawImage(canvas, 0, 0, thumbnailSize, thumbnailSize);
    
    // Convert to base64
    let quality = 0.7;
    let base64 = thumbnailCanvas.toDataURL('image/jpeg', quality);
    
    // Reduce quality if still too large
    while (base64.length > maxSize && quality > 0.1) {
      quality -= 0.1;
      base64 = thumbnailCanvas.toDataURL('image/jpeg', quality);
    }
    
    return base64.length <= maxSize ? base64 : undefined;
  } catch (error) {
    console.error('Failed to create thumbnail:', error);
    return undefined;
  }
};
