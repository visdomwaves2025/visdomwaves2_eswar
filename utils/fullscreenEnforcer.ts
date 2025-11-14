"use client";

/**
 * Aggressive fullscreen enforcement utility
 * Attempts to close other tabs and force fullscreen mode
 */

export class FullscreenEnforcer {
  private checkInterval: NodeJS.Timeout | null = null;
  private redirectInterval: NodeJS.Timeout | null = null;
  private onViolation: () => void;
  private isActive = false;

  constructor(onViolation: () => void) {
    this.onViolation = onViolation;
  }

  /**
   * Start aggressive fullscreen enforcement
   */
  start() {
    if (this.isActive) return;
    this.isActive = true;

    // Request fullscreen immediately
    this.enterFullscreen();

    // Show warning about other tabs
    this.showTabWarning();

    // Start monitoring
    this.startMonitoring();

    // Start auto-redirect mechanism
    this.startAutoRedirect();

    // Block common exit methods
    this.blockExitMethods();
  }

  /**
   * Stop enforcement
   */
  stop() {
    this.isActive = false;
    if (this.checkInterval) {
      clearInterval(this.checkInterval);
      this.checkInterval = null;
    }
    if (this.redirectInterval) {
      clearInterval(this.redirectInterval);
      this.redirectInterval = null;
    }
    this.unblockExitMethods();
  }

  private async enterFullscreen() {
    try {
      const element = document.documentElement;
      
      if (element.requestFullscreen) {
        await element.requestFullscreen();
      } else if ((element as any).webkitRequestFullscreen) {
        await (element as any).webkitRequestFullscreen();
      } else if ((element as any).msRequestFullscreen) {
        await (element as any).msRequestFullscreen();
      } else if ((element as any).mozRequestFullScreen) {
        await (element as any).mozRequestFullScreen();
      }
    } catch (error) {
      console.warn("Failed to enter fullscreen:", error);
    }
  }

  private showTabWarning() {
    // Create a prominent warning overlay
    const overlay = document.createElement('div');
    overlay.id = 'tab-warning-overlay';
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      background: rgba(220, 38, 38, 0.95);
      color: white;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      z-index: 999999;
      font-family: Arial, sans-serif;
      text-align: center;
    `;

    overlay.innerHTML = `
      <div style="max-width: 600px; padding: 40px;">
        <h1 style="font-size: 48px; margin-bottom: 20px;">⚠️ EXAM MODE ACTIVE</h1>
        <h2 style="font-size: 24px; margin-bottom: 30px;">CLOSE ALL OTHER TABS IMMEDIATELY</h2>
        <div style="background: rgba(0,0,0,0.3); padding: 20px; border-radius: 10px; margin-bottom: 30px;">
          <p style="font-size: 18px; margin-bottom: 15px;">
            <strong>MANDATORY REQUIREMENTS:</strong>
          </p>
          <ul style="text-align: left; font-size: 16px; line-height: 1.6;">
            <li>Close ALL other browser tabs and windows</li>
            <li>Close ALL other applications</li>
            <li>Stay in fullscreen mode throughout the exam</li>
            <li>Do not switch tabs or minimize the window</li>
          </ul>
        </div>
        <p style="font-size: 16px; margin-bottom: 20px;">
          <strong>WARNING:</strong> Violations will result in automatic exam submission with grade F
        </p>
        <button id="confirm-exam-mode" style="
          background: #16a34a;
          color: white;
          border: none;
          padding: 15px 30px;
          font-size: 18px;
          border-radius: 8px;
          cursor: pointer;
          font-weight: bold;
          margin-right: 15px;
        ">I UNDERSTAND - START EXAM</button>
        <button id="skip-fullscreen" style="
          background: #6b7280;
          color: white;
          border: none;
          padding: 15px 30px;
          font-size: 16px;
          border-radius: 8px;
          cursor: pointer;
        ">SKIP FULLSCREEN (Continue Anyway)</button>
      </div>
    `;

    document.body.appendChild(overlay);

    // Handle confirmation
    const confirmButton = document.getElementById('confirm-exam-mode');
    confirmButton?.addEventListener('click', async () => {
      try {
        // Always remove overlay first
        overlay.remove();
        
        // Try to enter fullscreen, but don't block if it fails
        await this.enterFullscreen();
        
        // Show success message briefly
        this.showWarning("Exam mode activated. Monitoring started.");
      } catch (error) {
        console.warn("Fullscreen failed, but continuing with exam:", error);
        // Show warning that fullscreen failed but exam continues
        this.showWarning("Fullscreen unavailable. Exam will continue with monitoring.");
      }
    });

    // Handle skip fullscreen option
    const skipButton = document.getElementById('skip-fullscreen');
    skipButton?.addEventListener('click', () => {
      overlay.remove();
      this.showWarning("Fullscreen skipped. Basic monitoring active.");
      console.log("User chose to skip fullscreen enforcement");
    });
  }

  private startMonitoring() {
    // Check fullscreen status every 500ms
    this.checkInterval = setInterval(() => {
      if (!this.isActive) return;

      const isFullscreen = !!(
        document.fullscreenElement ||
        (document as any).webkitFullscreenElement ||
        (document as any).msFullscreenElement ||
        (document as any).mozFullScreenElement
      );

      if (!isFullscreen) {
        this.onViolation();
        // Try to re-enter fullscreen
        setTimeout(() => this.enterFullscreen(), 100);
      }
    }, 500);

    // Monitor visibility changes
    document.addEventListener('visibilitychange', this.handleVisibilityChange);
    window.addEventListener('blur', this.handleWindowBlur);
    window.addEventListener('focus', this.handleWindowFocus);
  }

  private startAutoRedirect() {
    // Check every 2 seconds if user has navigated away and try to redirect back
    this.redirectInterval = setInterval(() => {
      if (!this.isActive) return;
      
      // Check if document is hidden (user switched tabs/minimized)
      if (document.hidden) {
        // Try to focus the window
        window.focus();
        
        // Show persistent warning
        this.showWarning("⚠️ RETURN TO EXAM IMMEDIATELY! ⚠️");
        
        // Try to bring window to front (limited by browser security)
        try {
          window.focus();
          if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen();
          }
        } catch (error) {
          console.warn("Could not auto-redirect:", error);
        }
      }
    }, 2000);
  }

  private handleVisibilityChange = () => {
    if (document.hidden && this.isActive) {
      this.onViolation();
      // Automatically try to bring focus back to the exam window
      setTimeout(() => {
        window.focus();
        this.showWarning("Please return to the exam window immediately!");
      }, 100);
    }
  };

  private handleWindowBlur = () => {
    if (this.isActive) {
      this.onViolation();
      // Try to refocus and show warning
      setTimeout(() => {
        window.focus();
        this.showWarning("Focus lost! Please keep the exam window active.");
      }, 100);
    }
  };

  private handleWindowFocus = () => {
    if (this.isActive) {
      // Ensure we're still in fullscreen when regaining focus
      setTimeout(() => this.enterFullscreen(), 100);
    }
  };

  private blockExitMethods() {
    // Block common keyboard shortcuts
    document.addEventListener('keydown', this.handleKeyDown);
    
    // Block right-click
    document.addEventListener('contextmenu', this.handleContextMenu);
    
    // Block F11 specifically
    document.addEventListener('keydown', this.handleF11);
    
    // Override window.close
    (window as any).close = () => {
      this.onViolation();
      return false;
    };
  }

  private unblockExitMethods() {
    document.removeEventListener('keydown', this.handleKeyDown);
    document.removeEventListener('contextmenu', this.handleContextMenu);
    document.removeEventListener('keydown', this.handleF11);
    document.removeEventListener('visibilitychange', this.handleVisibilityChange);
    window.removeEventListener('blur', this.handleWindowBlur);
    window.removeEventListener('focus', this.handleWindowFocus);
  }

  private handleKeyDown = (e: KeyboardEvent) => {
    // Block dangerous key combinations
    const blockedKeys = [
      { key: 'F12' },
      { key: 'F11' },
      { key: 'Escape' },
      { key: 'Tab', altKey: true },
      { key: 'w', ctrlKey: true },
      { key: 'W', ctrlKey: true },
      { key: 't', ctrlKey: true },
      { key: 'T', ctrlKey: true },
      { key: 'n', ctrlKey: true },
      { key: 'N', ctrlKey: true },
      { key: 'r', ctrlKey: true },
      { key: 'R', ctrlKey: true },
      { key: 'i', ctrlKey: true, shiftKey: true },
      { key: 'I', ctrlKey: true, shiftKey: true },
      { key: 'j', ctrlKey: true, shiftKey: true },
      { key: 'J', ctrlKey: true, shiftKey: true },
      { key: 'u', ctrlKey: true },
      { key: 'U', ctrlKey: true },
      { key: 's', ctrlKey: true },
      { key: 'S', ctrlKey: true },
    ];

    const isBlocked = blockedKeys.some(combo => {
      return e.key === combo.key &&
        (combo.ctrlKey === undefined || e.ctrlKey === combo.ctrlKey) &&
        (combo.shiftKey === undefined || e.shiftKey === combo.shiftKey) &&
        (combo.altKey === undefined || e.altKey === combo.altKey);
    });

    if (isBlocked) {
      e.preventDefault();
      e.stopPropagation();
      this.onViolation();
      return false;
    }
  };

  private handleContextMenu = (e: MouseEvent) => {
    e.preventDefault();
    this.onViolation();
    return false;
  };

  private handleF11 = (e: KeyboardEvent) => {
    if (e.key === 'F11') {
      e.preventDefault();
      this.onViolation();
      return false;
    }
  };

  /**
   * Show a persistent warning message
   */
  showWarning(message: string) {
    const warning = document.createElement('div');
    warning.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(220, 38, 38, 0.95);
      color: white;
      padding: 30px;
      border-radius: 10px;
      font-size: 18px;
      font-weight: bold;
      z-index: 999999;
      text-align: center;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    `;
    warning.textContent = message;
    
    document.body.appendChild(warning);
    
    setTimeout(() => {
      warning.remove();
    }, 3000);
  }
}
