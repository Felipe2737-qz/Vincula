
import React from 'react';

const Logo = ({ className = "h-8 w-8" }) => {
  return (
    <svg 
      viewBox="0 0 100 100" 
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id="logoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#EC4899" />
        </linearGradient>
      </defs>
      
      {/* Left Top Inverted V (Heart Hump) */}
      <path
        d="M 15 35 L 32.5 10 L 50 35"
        stroke="url(#logoGradient)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-300"
      />
      
      {/* Right Top Inverted V (Heart Hump) */}
      <path
        d="M 50 35 L 67.5 10 L 85 35"
        stroke="url(#logoGradient)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-300"
      />
      
      {/* Bottom Large V (Heart Point) */}
      <path
        d="M 15 35 L 50 85 L 85 35"
        stroke="url(#logoGradient)"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-all duration-300"
      />
    </svg>
  );
};

export default Logo;
