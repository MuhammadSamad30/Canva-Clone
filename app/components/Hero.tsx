import React from 'react';
import { Button } from './Button';

export const Hero = () => {
  return (
    <section className="relative flex flex-col items-center justify-center text-center text-white pt-12 pb-24 px-4" style={{ minHeight: 'calc(100vh - 96px)' }}>

      {/* Decorative background elements */}
      <div className="absolute bottom-0 left-1/4 -translate-x-1/2 w-48 h-24 bg-[#ffc107] opacity-50 rounded-lg -rotate-12"></div>
      <div className="absolute bottom-4 right-1/4 translate-x-1/2 w-32 h-32 bg-[#ff4081] opacity-40 rounded-full"></div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-64 h-16 bg-[#00bcd4] opacity-50 rounded-xl rotate-6"></div>
       {/* Simple representation of graduation cap */}
      <div className="absolute bottom-2 right-1/3 w-20 h-10 bg-purple-800 rounded-t-md">
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-yellow-400"></div>
      </div>
      {/* Simple representation of 'T' block */}
      <div className="absolute bottom-2 left-1/3 w-16 h-20">
        <div className="w-16 h-8 bg-blue-300 opacity-70 rounded-md"></div>
        <div className="w-8 h-12 bg-blue-300 opacity-70 mx-auto rounded-b-md"></div>
      </div>


      <div className="relative z-10 max-w-4xl mx-auto">
        <h2 className="text-6xl md:text-8xl font-black leading-none mb-6">
          A new era <br /> of imagination
        </h2>
        <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto">
          Discover a whole new world of skills and tools <br /> designed to put your imagination to work.
        </p>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
          <Button variant="secondary" className="text-lg px-8 py-4">Start designing for free</Button>
          <Button variant="dark" className="text-lg px-8 py-4">Explore our launches</Button>
        </div>
      </div>
    </section>
  );
};
