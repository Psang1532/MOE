// src/components/layout/Sidebar.tsx

import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Navigation Item Interface
 */
interface NavItem {
  id: string;
  label: string;
  icon: string;
  path: string;
  badge?: string | number;
  gradeRestriction?: 12;
  role?: 'student' | 'teacher' | 'moderator' | 'both';
}

/**
 * Sidebar Props
 */
interface SidebarProps {
  activePath?: string;
  userGrade?: number;
  onNavigate?: (path: string) => void;
  userRole?: 'student' | 'teacher' | 'moderator';
}

/**
 * Sidebar Component
 * Left navigation menu for Portal
 */
const Sidebar: React.FC<SidebarProps> = ({ 
  activePath = '/dashboard',
  userGrade = 11,
  onNavigate,
  userRole = 'student'
}) => {
  
  // Navigation hook
  const navigate = useNavigate();
  
  /**
   * Student Navigation Items
   */
  const studentNavItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: '🏠',
      path: '/student/dashboard',
      role: 'student',
    },
    {
      id: 'projects',
      label: 'My Projects',
      icon: '📝',
      path: '/student/projects',
      badge: 5,
      role: 'student',
    },
    {
      id: 'new-submission',
      label: 'New Submission',
      icon: '➕',
      path: '/student/submit',
      role: 'student',
    },
    {
      id: 'progress',
      label: 'My Progress',
      icon: '📊',
      path: '/student/progress',
      role: 'student',
    },
    {
      id: 'incubator',
      label: 'Incubator Connect',
      icon: '💼',
      path: '/student/incubator',
      gradeRestriction: 12,
      badge: 'NEW',
      role: 'student',
    },
    {
      id: 'resources',
      label: 'Resources',
      icon: '📚',
      path: '/student/resources',
      role: 'student',
    },
    {
      id: 'help',
      label: 'Help & Support',
      icon: '❓',
      path: '/student/help',
      role: 'student',
    },
  ];

  /**
   * Teacher Navigation Items
   */
  const teacherNavItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: '🏠',
      path: '/teacher/dashboard',
      role: 'teacher',
    },
    {
      id: 'pending',
      label: 'Pending Reviews',
      icon: '⏳',
      path: '/teacher/pending',
      badge: 3,
      role: 'teacher',
    },
    {
      id: 'evaluations',
      label: 'My Evaluations',
      icon: '📋',
      path: '/teacher/evaluations',
      role: 'teacher',
    },
    {
      id: 'students',
      label: 'Student Analytics',
      icon: '👥',
      path: '/teacher/students',
      role: 'teacher',
    },
    {
      id: 'reports',
      label: 'Reports',
      icon: '📊',
      path: '/teacher/reports',
      role: 'teacher',
    },
    {
      id: 'resources',
      label: 'Resources',
      icon: '📚',
      path: '/teacher/resources',
      role: 'teacher',
    },
    {
      id: 'help',
      label: 'Help & Support',
      icon: '❓',
      path: '/teacher/help',
      role: 'teacher',
    },
  ];

  /**
   * Moderator Navigation Items
   */
  const moderatorNavItems: NavItem[] = [
    {
      id: 'dashboard',
      label: 'Executive Dashboard',
      icon: '🏠',
      path: '/moderator/dashboard',
      role: 'moderator',
    },
    {
      id: 'rankings',
      label: 'National Rankings',
      icon: '📊',
      path: '/moderator/rankings',
      role: 'moderator',
    },
    {
      id: 'counties',
      label: 'County Audits',
      icon: '🏛️',
      path: '/moderator/counties',
      role: 'moderator',
    },
    {
      id: 'reports',
      label: 'Policy Reports',
      icon: '📋',
      path: '/moderator/reports',
      role: 'moderator',
    },
    {
      id: 'export',
      label: 'Data Export',
      icon: '📁',
      path: '/moderator/export',
      role: 'moderator',
    },
    {
      id: 'help',
      label: 'Help & Support',
      icon: '❓',
      path: '/moderator/help',
      role: 'moderator',
    },
  ];

  // Select appropriate nav items based on role
  const navItems = 
    userRole === 'moderator' ? moderatorNavItems :
    userRole === 'teacher' ? teacherNavItems : 
    studentNavItems;

  /**
   * Filter nav items based on grade (for students)
   */
  const visibleNavItems = navItems.filter(item => {
    if (item.gradeRestriction && userRole === 'student') {
      return userGrade === item.gradeRestriction;
    }
    return true;
  });

  /**
   * Handle navigation click
   */
  const handleClick = (path: string) => {
    // Use navigate function from React Router
    navigate(path);
    
    // Also call onNavigate if provided (for custom handling)
    if (onNavigate) {
      onNavigate(path);
    }
  };

  return (
    <aside className="bg-white border-r border-gray-200 w-64 fixed left-0 top-16 bottom-0 overflow-y-auto">
      {/* Sidebar Content */}
      <nav className="p-4 space-y-2">
        
        {visibleNavItems.map((item) => {
          const isActive = activePath === item.path;
          
          return (
            <button
              key={item.id}
              onClick={() => handleClick(item.path)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg
                transition-all duration-200
                ${isActive 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              {/* Icon */}
              <span className="text-xl">{item.icon}</span>
              
              {/* Label */}
              <span className={`
                flex-1 text-left font-medium text-sm
                ${isActive ? 'text-white' : 'text-gray-700'}
              `}>
                {item.label}
              </span>
              
              {/* Badge (if exists) */}
              {item.badge && (
                <span className={`
                  px-2 py-0.5 rounded-full text-xs font-semibold
                  ${isActive 
                    ? 'bg-white text-blue-600' 
                    : typeof item.badge === 'number'
                      ? 'bg-blue-100 text-blue-600'
                      : 'bg-green-100 text-green-700'
                  }
                `}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
        
      </nav>

      {/* Sidebar Footer - Settings */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-white">
        <button
          onClick={() => handleClick(
            userRole === 'moderator' ? '/moderator/settings' :
            userRole === 'teacher' ? '/teacher/settings' : 
            '/student/settings'
          )}
          className={`
            w-full flex items-center gap-3 px-4 py-3 rounded-lg
            transition-all duration-200
            ${activePath?.includes('/settings')
              ? 'bg-blue-600 text-white'
              : 'text-gray-700 hover:bg-gray-100'
            }
          `}
        >
          <span className="text-xl">⚙️</span>
          <span className="flex-1 text-left font-medium text-sm">
            Settings
          </span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;