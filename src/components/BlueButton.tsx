import { ButtonHTMLAttributes } from 'react';

interface BlueButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary';
}

export function BlueButton({ children, variant = 'primary', className = '', ...props }: BlueButtonProps) {
  const baseStyles = 'px-8 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105';

  const variantStyles = {
    primary: 'bg-[#1E90FF] text-white hover:bg-[#1873CC] shadow-lg hover:shadow-xl',
    secondary: 'bg-white text-[#3A3A3A] border-2 border-[#C9C9C9] hover:border-[#1E90FF] hover:text-[#1E90FF]',
  };

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
