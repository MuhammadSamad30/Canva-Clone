import React from 'react';
import { Button } from './Button'; // Import the Button component

export const Nav = () => {
  return (
    <nav className="flex justify-between items-center px-8 py-6 text-white">
      <div className="flex items-center">
        <h1 className="text-3xl font-bold font-serif"><em>Canva</em></h1>
        <div className="hidden md:flex ml-10 space-x-6">
          <a href="#" className="hover:underline">Design</a>
          <a href="#" className="hover:underline">Product</a>
          <a href="#" className="hover:underline">Plans</a>
          <a href="#" className="hover:underline">Business</a>
          <a href="#" className="hover:underline">Education</a>
          <a href="#" className="hover:underline">Help</a>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <Button variant="accent">Sign up</Button>
        <Button variant="primary">Log in</Button>
      </div>
    </nav>
  );
};
