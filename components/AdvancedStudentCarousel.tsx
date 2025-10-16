'use client';

import Image from 'next/image';
import {
  ProgressSlider,
  SliderContent,
  SliderWrapper,
  SliderBtnGroup,
  SliderBtn,
} from '@/components/ProgressSlider';

const slides = [
  {
    id: 'slide1',
    src: '/images/hero carousel 1.png',
    alt: 'Hero Carousel Image 1',
  },
  {
    id: 'slide2',
    src: '/images/hero carousel 2.png',
    alt: 'Hero Carousel Image 2',
  },
  {
    id: 'slide3',
    src: '/images/Hero carousel 3.jpg',
    alt: 'Hero Carousel Image 3',
  },
  {
    id: 'slide4',
    src: '/images/hero carousel 4.png',
    alt: 'Hero Carousel Image 4',
  },
  {
    id: 'slide5',
    src: '/images/hero carousel 5.jpg',
    alt: 'Hero Carousel Image 5',
  },
];

export default function AdvancedStudentCarousel() {
  return (
    <ProgressSlider duration={6000} activeSlider={slides[0].id} className="relative w-full h-[450px] md:h-[500px] max-w-6xl mx-auto">
      {/* Slides */}
      <SliderContent className="relative w-full h-full">
        {slides.map((s) => (
          <SliderWrapper key={s.id} value={s.id} className="relative w-full h-full rounded-2xl shadow-2xl border border-gray-200 overflow-hidden">
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 90vw, 1200px"
              className="object-cover"
              priority={s.id === slides[0].id}
              loading={s.id === slides[0].id ? 'eager' : 'lazy'}
              quality={85}
              placeholder="blur"
              blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAv/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWGRkqGx0f/EABUBAQEAAAAAAAAAAAAAAAAAAAMF/8QAGhEAAgIDAAAAAAAAAAAAAAAAAAECEgMRkf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          </SliderWrapper>
        ))}
      </SliderContent>

      {/* Progress dots */}
      <SliderBtnGroup className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-4">
        {slides.map((s) => (
          <SliderBtn
            key={s.id}
            value={s.id}
            className="relative w-3.5 h-3.5 rounded-full bg-white/40 hover:bg-white"
            progressBarClass="h-full w-full bg-white rounded-full"
          >
            <span className="sr-only">{s.alt}</span>
          </SliderBtn>
        ))}
      </SliderBtnGroup>
    </ProgressSlider>
  );
}
