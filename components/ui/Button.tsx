import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'text';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-8 py-4 uppercase tracking-[0.2em] text-sm transition-all duration-500 font-sans font-medium";
  
  const variants = {
    primary: "bg-gold text-black hover:bg-white border border-gold hover:border-white",
    outline: "bg-transparent text-white border border-white hover:bg-white hover:text-black",
    text: "bg-transparent text-gold border-b border-transparent hover:border-gold px-0 py-2 hover:text-white"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};