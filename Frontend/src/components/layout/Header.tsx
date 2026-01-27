// src/components/layout/Header.tsx

import React from 'react';
import { Student, Teacher, Moderator } from '../../types/user.types';

/**
 * Header Props
 */
interface HeaderProps {
  user: Student | Teacher | Moderator;
}

/**
 * Header Component
 * Top navigation bar with logo, search, notifications, and user profile
 */
const Header: React.FC<HeaderProps> = ({ user }) => {
  
  /**
   * Get user initials from name
   */
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
  };

  return (
    <header className="h-16 bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
      <div className="h-full px-6 flex items-center justify-between">
        
        {/* Left Side - Logo and Search */}
        <div className="flex items-center gap-6 flex-1">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-xl">CB</span>
            </div>
            <div className="hidden md:block">
              <h1 className="text-lg font-bold text-gray-900">CBC Idea Bank</h1>
              <p className="text-xs text-gray-600">Ministry of Education</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:block flex-1 max-w-md">
            <div className="relative">
              <input
                type="text"
                placeholder="Search projects, students, or resources..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                🔍
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Notifications and Profile */}
        <div className="flex items-center gap-4">
          
          {/* Notifications */}
          <button className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <span className="text-2xl">🔔</span>
            {/* Notification badge */}
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-3 border-l border-gray-200">
            <div className="hidden md:block text-right">
              <p className="text-sm font-semibold text-gray-900">{user.name}</p>
              <p className="text-xs text-gray-600">
                {user.role === 'student' 
                  ? `Grade ${(user as Student).grade} • ${user.schoolName}`
                  : user.role === 'teacher'
                  ? `${(user as Teacher).subject} • ${user.schoolName}`
                  : `${(user as Moderator).level.toUpperCase()} Level • ${user.schoolName}`
                }
              </p>
            </div>
            
            {/* Avatar */}
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <span className="text-white font-semibold text-sm">
                {getInitials(user.name)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;