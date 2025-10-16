'use client';

// Rewritten carousel using ProgressSlider (auto-advances every 5s)
import { useState, useEffect } from 'react';
import Image from 'next/image';

// Simple auto-fading carousel that switches every 5s (5000 ms)
const studentImages: string[] = [
  'https://images.unsplash.com/photo-1627641083798-bdf87b25d4c1?auto=format&fit=crop&w=800&q=80', // girl student
  'https://images.unsplash.com/photo-1576618148401-14cbb70f0b31?auto=format&fit=crop&w=800&q=80', // guy student
  'https://images.unsplash.com/photo-1589571735632-3e436e0d60fe?auto=format&fit=crop&w=800&q=80', // group
  'https://images.unsplash.com/photo-1600508779981-630797a6d587?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1543269865-0a5120eae8e5?auto=format&fit=crop&w=800&q=80',
];

export default function StudentCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % studentImages.length);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative w-full h-[450px] md:h-[500px] flex items-center justify-center overflow-hidden rounded-2xl shadow-2xl border border-gray-200 bg-white">
      {studentImages.map((src, i) => (
        <Image
          key={i}
          src={src}
          alt={`Student ${i + 1}`}
          fill
          sizes="(max-width: 1024px) 100vw, 1200px"
          priority={i === 0}
          className={`object-cover transition-opacity duration-700 ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
      {/* Simple gradient overlay to mimic Zendesk style */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
    </div>
  );
}
