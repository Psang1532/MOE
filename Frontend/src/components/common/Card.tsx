import React from 'react';

/**
 * Card Variants
 * Different card styles for different purposes
 */
type CardVariant = 
  | 'default'    // Standard white card with border
  | 'elevated'   // Card with shadow (appears raised)
  | 'outlined';  // Card with prominent border, no shadow

/**
 * Card Props Interface
 */
interface CardProps {
  children: React.ReactNode;        // Card content (required)
  variant?: CardVariant;            // Card style (optional)
  hoverable?: boolean;              // Add hover effect? (optional)
  onClick?: () => void;             // Make card clickable? (optional)
  className?: string;               // Additional CSS classes (optional)
  padding?: 'none' | 'small' | 'medium' | 'large';  // Internal padding size
}

/**
 * Card Component
 * Reusable container component for grouping related content
 * 
 * @example
 * <Card>
 *   <h3>Title</h3>
 *   <p>Content</p>
 * </Card>
 */
const Card: React.FC<CardProps> & {
  Header: React.FC<CardSectionProps>;
  Body: React.FC<CardSectionProps>;
  Footer: React.FC<CardSectionProps>;
} = ({
  children,
  variant = 'default',
  hoverable = false,
  onClick,
  className = '',
  padding = 'medium',
}) => {
  
  /**
   * Base Styles
   * Common styles for all card variants
   */
  const baseStyles = `
    bg-white rounded-lg
    transition-all duration-200
  `;

  /**
   * Variant Styles
   * Different visual styles based on variant
   */
  const variantStyles: Record<CardVariant, string> = {
    default: `
      border border-gray-200
    `,
    elevated: `
      shadow-md
      hover:shadow-lg
    `,
    outlined: `
      border-2 border-gray-300
    `,
  };

  /**
   * Padding Styles
   * Different padding sizes
   */
  const paddingStyles = {
    none: '',
    small: 'p-3',      // 12px
    medium: 'p-5',     // 20px
    large: 'p-6',      // 24px
  };

  /**
   * Hoverable Styles
   * Add if card is interactive
   */
  const hoverableStyles = hoverable || onClick ? `
    cursor-pointer
    hover:shadow-lg
    hover:border-gray-300
    active:scale-[0.98]
  ` : '';

  /**
   * Clickable Behavior
   * Make entire card clickable if onClick provided
   */
  const clickableStyles = onClick ? 'cursor-pointer' : '';

  /**
   * Combine All Styles
   */
  const cardClasses = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${paddingStyles[padding]}
    ${hoverableStyles}
    ${clickableStyles}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  /**
   * Handle Click
   */
  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  /**
   * Render as button if clickable, otherwise div
   */
  const Component = onClick ? 'button' : 'div';

  return (
    <Component
      className={cardClasses}
      onClick={handleClick}
      {...(onClick && { type: 'button' })}
    >
      {children}
    </Component>
  );
};

/**
 * Card Section Props Interface
 * Shared props for Header, Body, Footer
 */
interface CardSectionProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Card.Header Component
 * For card headers/titles
 * 
 * @example
 * <Card>
 *   <Card.Header>
 *     <h3>Student Information</h3>
 *   </Card.Header>
 * </Card>
 */
Card.Header = ({ children, className = '' }: CardSectionProps) => {
  const headerClasses = `
    border-b border-gray-200
    px-5 py-4
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={headerClasses}>
      {children}
    </div>
  );
};

/**
 * Card.Body Component
 * Main content area of card
 * 
 * @example
 * <Card>
 *   <Card.Body>
 *     <p>Main content here</p>
 *   </Card.Body>
 * </Card>
 */
Card.Body = ({ children, className = '' }: CardSectionProps) => {
  const bodyClasses = `
    px-5 py-4
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={bodyClasses}>
      {children}
    </div>
  );
};

/**
 * Card.Footer Component
 * For card footers (usually contains actions/buttons)
 * 
 * @example
 * <Card>
 *   <Card.Footer>
 *     <Button>View Details</Button>
 *   </Card.Footer>
 * </Card>
 */
Card.Footer = ({ children, className = '' }: CardSectionProps) => {
  const footerClasses = `
    border-t border-gray-200
    px-5 py-4
    bg-gray-50
    rounded-b-lg
    ${className}
  `.trim().replace(/\s+/g, ' ');

  return (
    <div className={footerClasses}>
      {children}
    </div>
  );
};

export default Card;