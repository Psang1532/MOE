
/**
 * Base User Interface
 * Common fields that ALL users have (Student, Teacher, Moderator, Admin)
 */
export interface User {
  id: string;                    // Unique identifier (UUID from backend)
  email: string;                 // Login email
  role: UserRole;                // What type of user (student/teacher/etc)
  createdAt: Date;               // When account was created
  updatedAt: Date;               // Last profile update
}

/**
 * User Roles in the System
 */
export type UserRole = 
  | 'student' 
  | 'teacher' 
  | 'moderator' 
  | 'admin';

/**
 * Student Interface
 * Extends User (inherits all User fields) + adds student-specific fields
 */
export interface Student extends User {
  role: 'student';               // Override: Student role is always 'student'
  name: string;                  // Full name: "Mary Wanjiku Kamau"
  admissionNumber: string;       // School admission: "MOE/S/12345"
  grade: 10 | 11 | 12;          // Can only be 10, 11, or 12 (CBC Senior School)
  schoolId: string;              // Which school (links to School table)
  schoolName: string;            // School name for display
  county: string;                // County: "Nairobi", "Kiambu", etc
  dateOfBirth?: Date;            // Optional (? means may not exist)
  gender?: 'male' | 'female' | 'other';  // Optional
  parentEmail?: string;          // Optional (for minors)
  parentPhone?: string;          // Optional
}

/**
 * Teacher Interface
 * Extends User + adds teacher-specific fields
 */
export interface Teacher extends User {
  role: 'teacher';
  name: string;                  // Full name: "John Kamau"
  tscNumber: string;             // Teachers Service Commission number
  schoolId: string;              // Which school
  schoolName: string;
  county: string;
  subject: string;               // "CSL" (Community Service Learning)
  gradesTeaching: Array<10 | 11 | 12>;  // Array: [10, 11] means teaches Grade 10 & 11
  phone?: string;
}

/**
 * Moderator Interface (KNEC/KICD Officials)
 * These users oversee multiple schools
 */
export interface Moderator extends User {
  role: 'moderator';
  name: string;
  employeeId: string;            // KNEC/KICD employee number
  organization: 'KNEC' | 'KICD' | 'MOE';
  counties: string[];            // Array of counties they oversee: ["Nairobi", "Kiambu"]
  region?: string;               // "Central", "Nairobi", etc
  phone?: string;
}

/**
 * Admin Interface (System Administrators)
 * Full system access
 */
export interface Admin extends User {
  role: 'admin';
  name: string;
  department: string;            // "ICT", "Curriculum Development", etc
  permissions: AdminPermission[];  // What they can do in the system
}

/**
 * Admin Permissions
 * Defines what admins can do
 */
export type AdminPermission = 
  | 'manage_users'               // Create/edit/delete users
  | 'manage_schools'             // Add/edit schools
  | 'view_analytics'             // Access national dashboard
  | 'manage_incubators'          // Manage incubator partnerships
  | 'system_settings';           // Change system configuration

/**
 * Authentication Response
 * What Backend returns after successful login
 */
export interface AuthResponse {
  user: Student | Teacher | Moderator | Admin;  // The logged-in user
  token: string;                 // JWT token for authenticated requests
  expiresAt: Date;              // When token expires
}

/**
 * Login Request
 * What Frontend sends to Backend for login
 */
export interface LoginRequest {
  email: string;
  password: string;
}

/**
 * Registration Request (for Students)
 */
export interface StudentRegistrationRequest {
  name: string;
  email: string;
  password: string;
  admissionNumber: string;
  grade: 10 | 11 | 12;
  schoolId: string;
  county: string;
  dateOfBirth?: string;          // ISO date string: "2008-05-15"
  gender?: 'male' | 'female' | 'other';
  parentEmail?: string;
  parentPhone?: string;
}