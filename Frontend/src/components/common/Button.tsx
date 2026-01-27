
import React from 'react';

/**
 * Button Variants (Types)
 * Different button styles for different purposes
 */
type ButtonVariant = 
  | 'primary'      // Main actions (blue)
  | 'secondary'    // Secondary actions (white with border)
  | 'danger'       // Destructive actions (red)
  | 'success'      // Success actions (green)
  | 'ghost';       // Minimal style (transparent)

/**
 * Button Sizes
 */
type ButtonSize = 
  | 'small'    // Compact buttons (32px height)
  | 'medium'   // Default size (40px height)
  | 'large';   // Prominent buttons (48px height)

/**
 * Button Props Interface
 * Defines what properties this component accepts
 */
interface ButtonProps {
  children: React.ReactNode;        // Button text/content (required)
  variant?: ButtonVariant;          // Which style (optional, defaults to 'primary')
  size?: ButtonSize;                // Which size (optional, defaults to 'medium')
  fullWidth?: boolean;              // Should button take full width? (optional)
  disabled?: boolean;               // Is button disabled? (optional)
  loading?: boolean;                // Is button in loading state? (optional)
  onClick?: () => void;             // What happens when clicked? (optional)
  type?: 'button' | 'submit' | 'reset';  // HTML button type (optional)
  className?: string;               // Additional CSS classes (optional)
}

/**
 * Button Component
 * Reusable button with consistent styling across the app
 */
const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'medium',
  fullWidth = false,
  disabled = false,
  loading = false,
  onClick,
  type = 'button',
  className = '',
}) => {
  
  /**
   * Base Styles
   * Styles that ALL buttons have regardless of variant
   */
  const baseStyles = `
    inline-flex items-center justify-center
    font-medium rounded-lg
    transition-all duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2
    disabled:opacity-50 disabled:cursor-not-allowed
  `;

  /**
   * Variant Styles
   * Different colors/styles based on button type
   */
  const variantStyles: Record<ButtonVariant, string> = {
    primary: `
      bg-blue-600 text-white
      hover:bg-blue-700 active:bg-blue-800
      focus:ring-blue-500
      disabled:hover:bg-blue-600
    `,
    secondary: `
      bg-white text-gray-700 border border-gray-300
      hover:bg-gray-50 active:bg-gray-100
      focus:ring-gray-400
      disabled:hover:bg-white
    `,
    danger: `
      bg-red-600 text-white
      hover:bg-red-700 active:bg-red-800
      focus:ring-red-500
      disabled:hover:bg-red-600
    `,
    success: `
      bg-green-600 text-white
      hover:bg-green-700 active:bg-green-800
      focus:ring-green-500
      disabled:hover:bg-green-600
    `,
    ghost: `
      bg-transparent text-gray-700
      hover:bg-gray-100 active:bg-gray-200
      focus:ring-gray-400
      disabled:hover:bg-transparent
    `,
  };

  /**
   * Size Styles
   * Different padding/font sizes based on button size
   */
  const sizeStyles: Record<ButtonSize, string> = {
    small: 'px-3 py-1.5 text-sm h-8',      // 32px height
    medium: 'px-4 py-2 text-base h-10',    // 40px height
    large: 'px-6 py-3 text-lg h-12',       // 48px height
  };

  /**
   * Full Width Style
   * Button takes full container width if true
   */
  const widthStyle = fullWidth ? 'w-full' : '';

  /**
   * Combine All Styles
   * Merges base + variant + size + width + custom className
   */
  const buttonClasses = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${widthStyle}
    ${className}
  `.trim().replace(/\s+/g, ' ');  // Remove extra whitespace

  /**
   * Handle Click
   * Only call onClick if button is not disabled or loading
   */
  const handleClick = () => {
    if (!disabled && !loading && onClick) {
      onClick();
    }
  };

  return (
    <button
      type={type}
      className={buttonClasses}
      onClick={handleClick}
      disabled={disabled || loading}
    >
      {/* Loading Spinner (shows if loading=true) */}
      {loading && (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      )}
      
      {/* Button Content (text, icons, etc) */}
      {children}
    </button>
  );
};

export default Button;