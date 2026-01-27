/**
 * User role types
 */
export type UserRole = 'student' | 'teacher' | 'moderator' | 'admin';

/**
 * Base user properties shared across all roles
 */
export interface BaseUser {
  id: string;
  email: string;
  role: UserRole;
  name: string;
  schoolId: string;
  schoolName: string;
  county: string;
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Student User
 */
export interface Student extends BaseUser {
  role: 'student';
  admissionNumber: string;
  grade: 10 | 11 | 12;
}

/**
 * Teacher/Evaluator User
 */
export interface Teacher extends BaseUser {
  role: 'teacher';
  employeeNumber: string;
  subject: string;
  subjects?: string[];  // Optional array for multiple subjects
}

/**
 * Moderator User (School/County level)
 */
export interface Moderator extends BaseUser {
  role: 'moderator';
  employeeNumber: string;
  level: 'school' | 'county' | 'national';
}

/**
 * Admin User (System administrators)
 */
export interface Admin extends BaseUser {
  role: 'admin';
  employeeNumber: string;
  permissions: string[];
}

/**
 * Union type for all user types
 */
export type User = Student | Teacher | Moderator | Admin;