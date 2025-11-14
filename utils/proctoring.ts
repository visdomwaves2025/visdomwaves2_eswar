import { config } from "@/data/config";

export interface ProctorLog {
  timestamp: number;
  type: 'object' | 'face_absent' | 'face_turned' | 'lip' | 'audio' | 'exit';
  severity: 'warning' | 'severe';
  details: string;
  thumbnailBase64?: string;
}

export interface ProctorState {
  exitAttempts: number;
  displayWarnings: number; // Warnings that only display (lip, audio, object, face)
  logs: ProctorLog[];
  counters: {
    object: number;
    face_absent: number;
    face_turned: number;
    lip: number;
    audio: number;
    exit: number;
  };
  isAutoSubmitted: boolean;
  autoSubmitReason?: string;
  currentLevel: number; // Track current level for fresh warnings
}

const STORAGE_KEY = 'lsa_exam_proctor_log';

/**
 * Initialize proctoring state from localStorage or create new
 */
export function initProctorState(): ProctorState {
  if (typeof window === 'undefined') {
    return createEmptyState();
  }

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse proctor state:', e);
    }
  }
  return createEmptyState();
}

function createEmptyState(): ProctorState {
  return {
    exitAttempts: 0,
    displayWarnings: 0,
    logs: [],
    counters: {
      object: 0,
      face_absent: 0,
      face_turned: 0,
      lip: 0,
      audio: 0,
      exit: 0,
    },
    isAutoSubmitted: false,
    currentLevel: 1,
  };
}

/**
 * Save proctor state to localStorage
 */
export function saveProctorState(state: ProctorState): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }
}

/**
 * Clear proctor state from localStorage
 */
export function clearProctorState(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
}

/**
 * Reset warnings for new level (keep logs but reset counters)
 */
export function resetWarningsForLevel(currentLevel: number): ProctorState {
  const state = initProctorState();
  return {
    ...state,
    currentLevel,
    exitAttempts: 0,
    displayWarnings: 0,
    logs: [], // Fresh logs for each level
    counters: {
      object: 0,
      face_absent: 0,
      face_turned: 0,
      lip: 0,
      audio: 0,
      exit: 0,
    },
    isAutoSubmitted: false,
  };
}

/**
 * Add a new detection event to the proctor log
 */
export function addProctorEvent(
  state: ProctorState,
  type: ProctorLog['type'],
  severity: ProctorLog['severity'],
  details: string,
  thumbnailBase64?: string
): ProctorState {
  const newLog: ProctorLog = {
    timestamp: Date.now(),
    type,
    severity,
    details,
    thumbnailBase64: config.proctoring.ENABLE_SNAPSHOTS ? thumbnailBase64 : undefined,
  };

  const newState = {
    ...state,
    logs: [...state.logs, newLog],
    counters: {
      ...state.counters,
      [type]: state.counters[type] + 1,
    },
  };

  // Update warning counts based on new system
  if (config.proctoring.WARNING_TYPES.AUTO_SUBMIT.includes(type)) {
    // Only exit attempts count toward auto-submit
    if (type === 'exit') {
      newState.exitAttempts += 1;
    }
  } else if (config.proctoring.WARNING_TYPES.DISPLAY_ONLY.includes(type)) {
    // These are display-only warnings (lip, audio, object, face movements)
    newState.displayWarnings += 1;
  }

  // Check auto-submit conditions - ONLY for exit attempts
  const { EXIT_ATTEMPT_LIMIT } = config.proctoring;

  if (newState.exitAttempts >= EXIT_ATTEMPT_LIMIT) {
    newState.isAutoSubmitted = true;
    newState.autoSubmitReason = `Exceeded exit attempt limit (${EXIT_ATTEMPT_LIMIT}) - Exam terminated`;
  }

  saveProctorState(newState);
  return newState;
}

/**
 * Play TTS warning message
 */
export function playTTSWarning(message: string): void {
  if (!config.proctoring.ENABLE_TTS_WARNINGS || typeof window === 'undefined') {
    return;
  }

  try {
    const synth = window.speechSynthesis;
    synth.cancel(); // Cancel any ongoing speech
    
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;
    
    synth.speak(utterance);
  } catch (error) {
    console.error('TTS warning failed:', error);
  }
}

/**
 * Get warning message for different event types
 */
export function getWarningMessage(type: ProctorLog['type'], severity: ProctorLog['severity']): string {
  const messages = {
    object: 'Warning: Prohibited object detected. Please remove all devices from your desk.',
    face_absent: 'Warning: Face not detected. Please ensure your face is visible to the camera.',
    face_turned: 'Warning: Face turned away. Please look at the screen.',
    lip: 'Warning: Lip movement detected. Please remain silent during the exam.',
    audio: 'Warning: Audio detected. Please ensure silence in your testing environment.',
    exit: 'Warning: You attempted to exit fullscreen or switch tabs. This is not allowed during the exam.',
  };

  return messages[type] || 'Warning: Suspicious activity detected.';
}

/**
 * Request fullscreen mode
 */
export async function requestFullscreen(element: HTMLElement): Promise<boolean> {
  try {
    if (element.requestFullscreen) {
      await element.requestFullscreen();
      return true;
    }
    return false;
  } catch (error) {
    console.error('Failed to enter fullscreen:', error);
    return false;
  }
}

/**
 * Exit fullscreen mode
 */
export async function exitFullscreen(): Promise<void> {
  try {
    if (document.fullscreenElement && document.exitFullscreen) {
      await document.exitFullscreen();
    }
  } catch (error) {
    console.error('Failed to exit fullscreen:', error);
  }
}

/**
 * Check if currently in fullscreen
 */
export function isFullscreen(): boolean {
  return !!(document.fullscreenElement || 
    (document as any).webkitFullscreenElement || 
    (document as any).msFullscreenElement);
}

/**
 * Convert canvas to base64 thumbnail with size limit
 */
export function canvasToThumbnail(canvas: HTMLCanvasElement, maxSize: number = config.proctoring.SNAPSHOT_MAX_SIZE): string | undefined {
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
}

/**
 * Export proctor logs for admin review
 */
export function exportProctorLogs(state: ProctorState, examInfo: any): string {
  const exportData = {
    examInfo,
    proctorState: state,
    exportedAt: new Date().toISOString(),
  };
  
  return JSON.stringify(exportData, null, 2);
}

/**
 * Download proctor logs as JSON file
 */
export function downloadProctorLogs(state: ProctorState, examInfo: any): void {
  const data = exportProctorLogs(state, examInfo);
  const blob = new Blob([data], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `proctor-log-${Date.now()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
