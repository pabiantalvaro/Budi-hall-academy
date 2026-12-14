/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// ==========================================
// SECTION: TYPE DEFINITIONS
// Purpose: Declares TS types and interfaces for student data,
// chats, courses, news, and calendar state to ensure safety.
// ==========================================

export type ActiveTab = 
  | 'home' 
  | 'news-detail' 
  | 'administration' 
  | 'tuition-pay' 
  | 'academic' 
  | 'social' 
  | 'calendar'
  | 'chat';

export interface StudentProfile {
  name: string;
  className: string;
  credits: number;
  survivalPoints: number;
  avatar: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  content: string[];
  quote?: string;
  quoteAuthor?: string;
  meta: {
    program: string;
    hostClass: string;
    duration: string;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  text: string;
  timestamp: string;
}

export interface ChatContact {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  isActive?: boolean;
  role: string;
  online: boolean;
}

export interface Course {
  id: string;
  name: string;
  type: string;
  missingAssignments: number;
  color: string;
  description: string;
}

export interface Post {
  id: string;
  author: string;
  avatar: string;
  time: string;
  content: string;
  likes: number;
  liked: boolean;
  commentsCount: number;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  type: 'academic' | 'social' | 'exam' | 'admin';
  time: string;
  description?: string;
}
