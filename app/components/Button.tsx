import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  variant: 'primary' | 'secondary' | 'accent' | 'dark';
  onClick?: () => void;
  className?: string;
}

export const Button: React.FC<ButtonProps> = ({ children, variant, onClick, className }) => {
  let baseStyles = "px-5 py-2 rounded-lg font-semibold transition-colors duration-200 ";
  let variantStyles = "";

  switch (variant) {
    case 'primary':
      variantStyles = "bg-white text-purple-900 hover:bg-gray-200";
      break;
    case 'secondary':
      variantStyles = "bg-white text-black hover:bg-gray-200";
      break;
    case 'accent':
      variantStyles = "bg-[#8d67ff] text-white hover:bg-[#7b55e6]";
      break;

    case 'dark':
      variantStyles = "bg-black bg-opacity-20 text-white hover:bg-opacity-30";
      break;
    default:
      variantStyles = "bg-gray-200 text-gray-800 hover:bg-gray-300";
  }

  return (
    <button className={`${baseStyles} ${variantStyles} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
};
