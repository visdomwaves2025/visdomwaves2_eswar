"use client";

import React from 'react';

interface SplineSceneProps {
  scene: string;
  className?: string;
}

export function SplineScene({ scene, className = '' }: SplineSceneProps) {
  return (
    <div className={`${className} flex items-center justify-center bg-gradient-to-br from-purple-500 to-blue-600 rounded-lg`}>
      <div className="text-white text-4xl animate-bounce">
        ✨
      </div>
    </div>
  );
}
