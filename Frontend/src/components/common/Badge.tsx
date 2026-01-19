import React from 'react';

/**
 * Badge Variants (Colors)
 * Different colors for different purposes
 */
type BadgeVariant = 
  | 'blue'       // Action Research, Info
  | 'green'      // Social Enterprise, Success, Exceeds
  | 'red'        // Danger, Errors, Below Expectations
  | 'orange'     // Warning, Pending, Approaches
  | 'amber'      // Caution, Approaches Expectations  
  | 'gray'       // Neutral, Draft, Inactive
  | 'purple'     // Special, Featured
  | 'teal'       // Categories
  | 'indigo';    // Alternative category

/**
 * Badge Sizes
 */
type BadgeSize = 
  | 'small'    // Compact badges
  | 'medium'   // Default size
  | 'large';   // Prominent badges

/**
 * Badge Props Interface
 */
interface BadgeProps {
  children: React.ReactNode;     // Badge text/content (required)
  variant?: BadgeVariant;        // Color scheme (optional, defaults to 'gray')
  size?: BadgeSize;              // Size (optional, defaults to 'medium')
  dot?: boolean;                 // Show colored dot before text? (optional)
  removable?: boolean;           // Show remove (×) button? (optional)
  onRemove?: () => void;         // Callback when remove clicked (optional)
  className?: string;            // Additional CSS classes (optional)
  rounded?: 'full' | 'medium';   // Border radius (optional, defaults to 'full' - pill shape)
}

/**
 * Badge Component
 * Small colored label for displaying categories, statuses, tags, etc.
 * 
 * @example
 * <Badge variant="blue">Action Research</Badge>
 * <Badge variant="green" size="small">Exceeds</Badge>
 * <Badge variant="orange" dot>Pending Review</Badge>
 */
const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'gray',
  size = 'medium',
  dot = false,
  removable = false,
  onRemove,
  className = '',
  rounded = 'full',
}) => {
  
  /**
   * Base Styles
   * Common styles for all badges
   */
  const baseStyles = `
    inline-flex items-center gap-1
    font-medium
    transition-colors duration-150
  `;

  /**
   * Variant Styles
   * Different background and text colors based on variant
   */
  const variantStyles: Record<BadgeVariant, string> = {
    blue: `
      bg-blue-100 text-blue-800
      border border-blue-200
    `,
    green: `
      bg-green-100 text-green-800
      border border-green-200
    `,
    red: `
      bg-red-100 text-red-800
      border border-red-200
    `,
    orange: `
      bg-orange-100 text-orange-800
      border border-orange-200
    `,
    amber: `
      bg-amber-100 text-amber-800
      border border-amber-200
    `,
    gray: `
      bg-gray-100 text-gray-800
      border border-gray-200
    `,
    purple: `
      bg-purple-100 text-purple-800
      border border-purple-200
    `,
    teal: `
      bg-teal-100 text-teal-800
      border border-teal-200
    `,
    indigo: `
      bg-indigo-100 text-indigo-800
      border border-indigo-200
    `,
  };

  /**
   * Size Styles
   * Different padding and font sizes
   */
  const sizeStyles: Record<BadgeSize, string> = {
    small: 'px-2 py-0.5 text-xs',      // 8px horizontal, 2px vertical, 12px font
    medium: 'px-2.5 py-1 text-sm',     // 10px horizontal, 4px vertical, 14px font
    large: 'px-3 py-1.5 text-base',    // 12px horizontal, 6px vertical, 16px font
  };

  /**
   * Rounded Styles
   * Pill shape vs medium rounded
   */
  const roundedStyles = {
    full: 'rounded-full',      // Fully rounded (pill)
    medium: 'rounded-md',      // Medium rounded corners
  };

  /**
   * Dot Color
   * Small colored circle before text
   */
  const dotColorMap: Record<BadgeVariant, string> = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    red: 'bg-red-600',
    orange: 'bg-orange-600',
    amber: 'bg-amber-600',
    gray: 'bg-gray-600',
    purple: 'bg-purple-600',
    teal: 'bg-teal-600',
    indigo: 'bg-indigo-600',
  };

  /**
   * Combine All Styles
   */
  const badgeClasses = `
    ${baseStyles}
    ${variantStyles[variant]}
    ${sizeStyles[size]}
    ${roundedStyles[rounded]}
    ${className}
  `.trim().replace(/\s+/g, ' ');

  /**
   * Handle Remove Click
   */
  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();  // Prevent parent click events
    if (onRemove) {
      onRemove();
    }
  };

  return (
    <span className={badgeClasses}>
      {/* Optional Dot */}
      {dot && (
        <span 
          className={`w-2 h-2 rounded-full ${dotColorMap[variant]}`}
          aria-hidden="true"
        />
      )}
      
      {/* Badge Content */}
      <span>{children}</span>
      
      {/* Optional Remove Button */}
      {(removable || onRemove) && (
        <button
          type="button"
          onClick={handleRemove}
          className="ml-0.5 inline-flex items-center justify-center hover:bg-black hover:bg-opacity-10 rounded-full w-4 h-4 transition-colors"
          aria-label="Remove badge"
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </span>
  );
};

export default Badge;

/**
 * Pre-defined Badge Variants for CBC Project
 * Use these for consistent labeling throughout the app
 */

// Project Type Badges
export const ProjectTypeBadge: React.FC<{ type: 'action_research' | 'social_enterprise' }> = ({ type }) => {
  if (type === 'action_research') {
    return <Badge variant="blue">Action Research</Badge>;
  }
  return <Badge variant="green">Social Enterprise</Badge>;
};

// Performance Level Badges (MOE Rubric)
export const PerformanceLevelBadge: React.FC<{ 
  level: 'exceeds' | 'meets' | 'approaches' | 'below' 
}> = ({ level }) => {
  const config = {
    exceeds: { variant: 'green' as BadgeVariant, label: 'Exceeds', icon: '⭐' },
    meets: { variant: 'blue' as BadgeVariant, label: 'Meets', icon: '✓' },
    approaches: { variant: 'amber' as BadgeVariant, label: 'Approaches', icon: '◐' },
    below: { variant: 'red' as BadgeVariant, label: 'Below', icon: '✗' },
  };

  const { variant, label, icon } = config[level];
  
  return (
    <Badge variant={variant}>
      {icon} {label}
    </Badge>
  );
};

// Status Badges
export const StatusBadge: React.FC<{ 
  status: 'draft' | 'submitted' | 'under_review' | 'evaluated' | 'published' | 'revision_requested' | 'moderated'
}> = ({ status }) => {
  const config = {
    draft: { variant: 'gray' as BadgeVariant, label: 'Draft', dot: true },
    submitted: { variant: 'blue' as BadgeVariant, label: 'Submitted', dot: true },
    under_review: { variant: 'orange' as BadgeVariant, label: 'Under Review', dot: true },
    evaluated: { variant: 'green' as BadgeVariant, label: 'Evaluated', dot: true },
    published: { variant: 'purple' as BadgeVariant, label: 'Published', dot: false },
    revision_requested: { variant: 'red' as BadgeVariant, label: 'Revision Requested', dot: true },
    moderated: { variant: 'indigo' as BadgeVariant, label: 'Moderated', dot: true },
  };

  const { variant, label, dot } = config[status];
  
  return (
    <Badge variant={variant} dot={dot}>
      {label}
    </Badge>
  );
};

// Grade Level Badge
export const GradeBadge: React.FC<{ grade: 10 | 11 | 12 }> = ({ grade }) => {
  return (
    <Badge variant="gray" size="small">
      Grade {grade}
    </Badge>
  );
};

// Priority Badge (for teacher evaluation queue)
export const PriorityBadge: React.FC<{ priority: 'urgent' | 'normal' | 'low' }> = ({ priority }) => {
  const config = {
    urgent: { variant: 'red' as BadgeVariant, label: 'Urgent' },
    normal: { variant: 'blue' as BadgeVariant, label: 'Normal' },
    low: { variant: 'gray' as BadgeVariant, label: 'Low Priority' },
  };

  const { variant, label } = config[priority];
  
  return <Badge variant={variant} size="small">{label}</Badge>;
};