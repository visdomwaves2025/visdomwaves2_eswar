'use client';

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useRef,
  ReactNode,
  FC,
} from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

// Context types
interface ProgressSliderContextType {
  active: string;
  progress: number;
  handleButtonClick: (value: string) => void;
  vertical: boolean;
}

// Component prop types
interface ProgressSliderProps {
  children: ReactNode;
  duration?: number; // auto-advance duration ms
  fastDuration?: number; // fast-forward duration ms
  vertical?: boolean;
  activeSlider: string;
  className?: string;
}

interface SliderContentProps {
  children: ReactNode;
  className?: string;
}

interface SliderWrapperProps {
  children: ReactNode;
  value: string;
  className?: string;
}

interface ProgressBarProps {
  children: ReactNode;
  className?: string;
}

interface SliderBtnProps {
  children: ReactNode;
  value: string;
  className?: string;
  progressBarClass?: string;
}

// Create context
const ProgressSliderContext = createContext<ProgressSliderContextType | undefined>(undefined);

export const useProgressSliderContext = (): ProgressSliderContextType => {
  const ctx = useContext(ProgressSliderContext);
  if (!ctx) throw new Error('useProgressSliderContext must be used within a ProgressSlider');
  return ctx;
};

export const ProgressSlider: FC<ProgressSliderProps> = ({
  children,
  duration = 5000,
  fastDuration = 400,
  vertical = false,
  activeSlider,
  className,
}) => {
  const [active, setActive] = useState<string>(activeSlider);
  const [progress, setProgress] = useState<number>(0);
  const [isFastForward, setIsFastForward] = useState<boolean>(false);
  const frame = useRef<number>(0);
  const firstFrameTime = useRef<number>(performance.now());
  const targetValue = useRef<string | null>(null);
  const [sliderValues, setSliderValues] = useState<string[]>([]);
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // gather values
  useEffect(() => {
    const contentChild = React.Children.toArray(children).find(
      (child) => (child as React.ReactElement).type === SliderContent,
    ) as React.ReactElement | undefined;
    if (contentChild) {
      const values = React.Children.toArray(contentChild.props.children).map(
        (c) => (c as React.ReactElement).props.value as string,
      );
      setSliderValues(values);
    }
  }, [children]);

  // Intersection Observer for performance optimization
  useEffect(() => {
    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.1, rootMargin: '50px' },
    );

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // animation - only when visible
  useEffect(() => {
    if (sliderValues.length === 0 || !isVisible) return;
    firstFrameTime.current = performance.now();
    frame.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame.current);
  }, [sliderValues, active, isFastForward, isVisible]);

  const animate = (now: number) => {
    // Only animate when visible
    if (!isVisible) return;

    const currentDur = isFastForward ? fastDuration : duration;
    const elapsed = now - firstFrameTime.current;
    const frac = elapsed / currentDur;

    if (frac <= 1) {
      setProgress(isFastForward ? progress + (100 - progress) * frac : frac * 100);
      frame.current = requestAnimationFrame(animate);
    } else {
      if (isFastForward) {
        setIsFastForward(false);
        if (targetValue.current) {
          setActive(targetValue.current);
          targetValue.current = null;
        }
      } else {
        const idx = sliderValues.indexOf(active);
        const next = (idx + 1) % sliderValues.length;
        setActive(sliderValues[next]);
      }
      setProgress(0);
      firstFrameTime.current = performance.now();
    }
  };

  const handleButtonClick = (value: string) => {
    if (value === active) return;
    const elapsed = performance.now() - firstFrameTime.current;
    setProgress((elapsed / duration) * 100);
    targetValue.current = value;
    setIsFastForward(true);
    firstFrameTime.current = performance.now();
  };

  return (
    <ProgressSliderContext.Provider value={{ active, progress, handleButtonClick, vertical }}>
      <div ref={containerRef} className={cn('relative', className)}>
        {children}
      </div>
    </ProgressSliderContext.Provider>
  );
};

export const SliderContent: FC<SliderContentProps> = ({ children, className }) => (
  <div className={cn(className)}>{children}</div>
);

export const SliderWrapper: FC<SliderWrapperProps> = ({ children, value, className }) => {
  const { active } = useProgressSliderContext();
  return (
    <AnimatePresence mode="popLayout">
      {active === value && (
        <motion.div
          key={value}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4, ease: 'easeInOut' }} // Reduced duration for smoother performance
          className={cn(className)}
          style={{ willChange: 'opacity' }} // Optimize for opacity changes
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const SliderBtnGroup: FC<ProgressBarProps> = ({ children, className }) => (
  <div className={cn(className)}>{children}</div>
);

export const SliderBtn: FC<SliderBtnProps> = ({ children, value, className, progressBarClass }) => {
  const { active, progress, handleButtonClick, vertical } = useProgressSliderContext();
  return (
    <button
      className={cn('relative', active === value ? 'opacity-100' : 'opacity-50', className)}
      onClick={() => handleButtonClick(value)}
    >
      {children}
      <div className="absolute inset-0 overflow-hidden -z-10" role="progressbar">
        <span
          className={cn('absolute left-0 top-0', progressBarClass)}
          style={{
            [vertical ? 'height' : 'width']: active === value ? `${progress}%` : '0%',
          } as React.CSSProperties}
        />
      </div>
    </button>
  );
};
