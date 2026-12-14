/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import harrisonAvatar from './images/photo_harrison2_square.png';
import React, { useState } from 'react';
import { ActiveTab, StudentProfile, NewsArticle, ChatContact, ChatMessage, Course, Post, CalendarEvent } from './types';
import {
  INITIAL_NEWS,
  INITIAL_CONTACTS,
  INITIAL_CHAT_HISTORIES,
  INITIAL_COURSES,
  INITIAL_POSTS,
  INITIAL_EVENTS
} from './data';
import CalendarView from './components/CalendarView';
import ChatsInterface from './components/ChatsInterface';
import Modal from './components/Modal';
import {
  Menu, X, Wallet, GraduationCap, Users, Calendar, User, LogOut, CheckSquare,
  Plus, MessageSquare, AlertCircle, Heart, Share2, CornerDownRight, Check, Sparkles
} from 'lucide-react';

// ==========================================
// SECTION: MAIN APP COMPONENT
// Purpose: Serves as the application hub, handling active views,
// student state mutations, interactions, and layout orchestration.
// ==========================================

export default function App() {
  // ------------------------------------------
  // Navigation & UI Layout States
  // ------------------------------------------
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [newsDetailArticle, setNewsDetailArticle] = useState<NewsArticle>(INITIAL_NEWS[0]);

  // ------------------------------------------
  // Student Stats & Finances States
  // ------------------------------------------
  const [student, setStudent] = useState<StudentProfile>({
    name: 'Harrison',
    className: 'X2 - IPA',
    credits: 78999000, // IDR
    survivalPoints: 95,
    avatar: 'photo_harrison.jpg'
  });
  const [tuitionPaid, setTuitionPaid] = useState<boolean>(true);
  const [selectedPayMethod, setSelectedPayMethod] = useState<'va' | 'credits' | 'ewallet'>('ewallet');

  // ------------------------------------------
  // Core Business Logic States (News, Academic, Social, Chat, Calendar)
  // ------------------------------------------
  const [news, setNews] = useState<NewsArticle[]>(INITIAL_NEWS);
  const [courses, setCourses] = useState<Course[]>(INITIAL_COURSES);

  // Custom assignment lists for each course to allow student interactivity
  const [assignments, setAssignments] = useState<Record<string, { id: string; title: string; due: string; done: boolean }[]>>({
    bio: [
      { id: 'b1', title: 'Remedial Laboratory Journal: Soil pH Measurement', due: 'Tomorrow 12:00', done: false }
    ],
    art: [
      { id: 'a1', title: 'Traditional Batik Painting Sketch', due: 'July 4, 2026', done: false },
      { id: 'a2', title: 'Modern Typography Poster Concept', due: 'July 8, 2026', done: false },
      { id: 'a3', title: 'Mid-semester Clay Sculpture Submission', due: 'July 10, 2026', done: false },
      { id: 'a4', title: 'Exhibition Pamphlet Layout Mockup', due: 'July 12, 2026', done: false },
      { id: 'a5', title: 'Color Theory Gradient Chart Sheets', due: 'Completed', done: false }
    ],
    ielts: [
      { id: 'i1', title: 'Mock Essay Draft on Environment Ecology', due: 'July 6, 2026', done: false },
      { id: 'i2', title: 'Formal Speaking Interview Tape Recording', due: 'July 9, 2026', done: false },
      { id: 'i3', title: 'Academic Reading Comprehension Worksheet 4', due: 'July 15, 2026', done: false }
    ]
  });

  const [selectedCourseId, setSelectedCourseId] = useState<string>('bio');

  // Social feed states
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [newPostContent, setNewPostContent] = useState('');

  // Messenger states
  const [contacts, setContacts] = useState<ChatContact[]>(INITIAL_CONTACTS);
  const [chatHistories, setChatHistories] = useState<Record<string, ChatMessage[]>>(INITIAL_CHAT_HISTORIES);
  const [selectedContactId, setSelectedContactId] = useState<string>('andika');
  const [chatsOpen, setChatsOpen] = useState(false);

  // Calendar states
  const [events, setEvents] = useState<CalendarEvent[]>(INITIAL_EVENTS);

  // Modal notification states
  const [modalOpen, setModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState('');
  const [modalMessage, setModalMessage] = useState('');

  // ------------------------------------------
  // Helper Handlers & Interactive Actions
  // ------------------------------------------

  const triggerModal = (title: string, message: string) => {
    setModalTitle(title);
    setModalMessage(message);
    setModalOpen(true);
  };

  const handleSwitchTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setMobileSidebarOpen(false);
    setProfileDropdownOpen(false);
  };

  const handleSelectNews = (article: NewsArticle) => {
    setNewsDetailArticle(article);
    setActiveTab('news-detail');
  };

  // Toggle liking a feed post
  const handleLikePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          likes: p.liked ? p.likes - 1 : p.likes + 1,
          liked: !p.liked
        };
      }
      return p;
    }));
  };

  // Submit a student's custom thought to the social feed
  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost: Post = {
      id: `post-${Date.now()}`,
      author: 'Raphael Harrison',
      avatar: harrisonAvatar,
      time: 'Just now',
      content: newPostContent.trim(),
      likes: 0,
      liked: false,
      commentsCount: 0
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
    triggerModal('Post Published', 'Your post was successfully added to the school community wall!');
  };

  // Interactive Payment Processor
  const handleConfirmPay = () => {
    if (selectedPayMethod === 'credits') {
      const tuitionFee = 78999900; // IDR
      if (student.credits < tuitionFee) {
        // Give them a bump in credits or friendly warning
        triggerModal(
          'Insufficient Student Credits',
          `Your balance (${student.credits.toLocaleString('id-ID')} IDR) is lower than the billing fee (${tuitionFee.toLocaleString('id-ID')} IDR). Please use eWallet (ShopeePay) or top up first.`
        );
      } else {
        setStudent(prev => ({
          ...prev,
          credits: prev.credits - tuitionFee
        }));
        setTuitionPaid(true);
        setActiveTab('administration');
        triggerModal(
          'Payment Successful!',
          `Successfully paid tuition fee of ${tuitionFee.toLocaleString('id-ID')} IDR using Student Credits. Your remaining balance is ${(student.credits - tuitionFee).toLocaleString('id-ID')} IDR.`
        );
      }
    } else if (selectedPayMethod === 'ewallet') {
      setTuitionPaid(true);
      setActiveTab('administration');
      triggerModal(
        'eWallet Redirect Activated',
        'ShopeePay gateway authorized successfully! Monthly Tuition billings have been updated to PAID.'
      );
    } else {
      setTuitionPaid(true);
      setActiveTab('administration');
      triggerModal(
        'Virtual Account Generated',
        'Virtual Account invoice #VA-847291-X2 has been updated as PAID. A receipt confirmation has been archived in your parent email.'
      );
    }
  };

  // Trigger Friday Blessings Donation
  const handleFridayDonate = () => {
    const donationAmount = 50000; // Standard Friday packet donation IDR 50.000
    if (student.credits >= donationAmount) {
      setStudent(prev => ({
        ...prev,
        credits: prev.credits - donationAmount,
        survivalPoints: Math.min(100, prev.survivalPoints + 5) // Boost survival points!
      }));
      triggerModal(
        'Thank You for your Donation!',
        `Successfully contributed ${donationAmount.toLocaleString('id-ID')} IDR to the Friday Blessings initiative. Your survival points increased to ${Math.min(100, student.survivalPoints + 5)}/100.`
      );
    } else {
      triggerModal(
        'Donation Error',
        'Your credits balance is too low. Keep survival high through active class attendance!'
      );
    }
  };

  // Check off school assignment
  const handleToggleAssignment = (courseId: string, assignmentId: string) => {
    setAssignments(prev => {
      const updated = prev[courseId].map(a => {
        if (a.id === assignmentId) {
          return { ...a, done: !a.done };
        }
        return a;
      });

      // Calculate missing count (only undone ones)
      const missingCount = updated.filter(a => !a.done).length;

      // Update the main courses counts
      setCourses(prevCourses => prevCourses.map(c => {
        if (c.id === courseId) {
          return { ...c, missingAssignments: missingCount };
        }
        return c;
      }));

      return {
        ...prev,
        [courseId]: updated
      };
    });
  };

  // Real-time Chat message append handler
  const handleSendMessage = (contactId: string, text: string, sender: 'me' | 'other') => {
    const newMsg: ChatMessage = {
      id: `m-${Date.now()}`,
      sender,
      text,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
    };

    setChatHistories(prev => {
      const currentHist = prev[contactId] || [];
      return {
        ...prev,
        [contactId]: [...currentHist, newMsg]
      };
    });

    // Update contacts list to bubble latest message to front
    setContacts(prev => prev.map(c => {
      if (c.id === contactId) {
        return {
          ...c,
          lastMessage: text
        };
      }
      return c;
    }));
  };

  // Add event to calendar
  const handleAddCalendarEvent = (eventData: Omit<CalendarEvent, 'id'>) => {
    const newEvent: CalendarEvent = {
      ...eventData,
      id: `ev-${Date.now()}`
    };
    setEvents([...events, newEvent]);
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen text-slate-800 font-sans selection:bg-[#137882] selection:text-white bg-[#F8FAFC]">

      {/* ==========================================
          SECTION: TOP NAVIGATION HEADER
          Purpose: Standard desktop navigation, notifications menu,
          and dropdown profiles containing quick settings and account portals.
          ========================================== */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100 px-8 h-[72px] flex items-center justify-between flex-none">
        {/* Added 'relative' here so the nav can center itself perfectly against this container */}
        <div className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 relative">

          {/* Left Side: Branded Name & Mobile Menu */}
          <div className="flex items-center gap-4">
            <button
              id="menu-toggle"
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="p-2.5 bg-slate-100 hover:bg-slate-200 active:scale-95 transition-all rounded-full flex items-center justify-center text-slate-700 h-10 w-10 cursor-pointer lg:hidden"
              aria-label="Toggle Menu">
              <Menu className="w-5 h-5" />
            </button>
            <span className="font-bold text-xl text-[#137882] tracking-tighter cursor-pointer" onClick={() => handleSwitchTab('home')}>
              A.Hub
            </span>
          </div>

          {/* Center Navigation: Perfectly centered using absolute positioning */}
          <nav className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 items-center bg-[#E6EBF0] p-1 rounded-full z-10">
            <button
              id="nav-home"
              onClick={() => handleSwitchTab('home')}
              className={`px-6 py-1.5 rounded-full text-sm transition-all duration-200 cursor-pointer ${activeTab === 'home' || activeTab === 'news-detail' ? 'bg-white text-slate-800 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900 font-semibold'}`}
            >
              Home
            </button>
            <button
              id="nav-administration"
              onClick={() => handleSwitchTab('administration')}
              className={`px-6 py-1.5 rounded-full text-sm transition-all duration-200 cursor-pointer ${activeTab === 'administration' || activeTab === 'tuition-pay' ? 'bg-white text-slate-800 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900 font-semibold'}`}
            >
              Administration
            </button>
            <button
              id="nav-academic"
              onClick={() => handleSwitchTab('academic')}
              className={`px-6 py-1.5 rounded-full text-sm transition-all duration-200 cursor-pointer ${activeTab === 'academic' ? 'bg-white text-slate-800 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900 font-semibold'}`}
            >
              Academic
            </button>
            <button
              id="nav-social"
              onClick={() => handleSwitchTab('social')}
              className={`px-6 py-1.5 rounded-full text-sm transition-all duration-200 cursor-pointer ${activeTab === 'social' ? 'bg-white text-slate-800 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900 font-semibold'}`}
            >
              Social
            </button>
            <button
              id="nav-calendar"
              onClick={() => handleSwitchTab('calendar')}
              className={`px-6 py-1.5 rounded-full text-sm transition-all duration-200 cursor-pointer ${activeTab === 'calendar' ? 'bg-white text-slate-800 shadow-sm font-bold' : 'text-slate-600 hover:text-slate-900 font-semibold'}`}
            >
              Calendar
            </button>
          </nav>

          {/* Right Side Group: Chat Button + Profile positioned cleanly together */}
          <div className="flex items-center gap-4">
            {/* Made the chat button a clean, compact circle matching the avatar's proportions */}
            <button
              onClick={() => handleSwitchTab('chat')}
              className={`h-10 w-10 rounded-full transition-all active:scale-95 flex items-center justify-center cursor-pointer shadow-md ${activeTab === 'chat'
                ? 'bg-[#F9C70C] text-slate-900 shadow-amber-500/10'
                : 'bg-brand-darkTeal hover:bg-teal-700 text-white shadow-teal-700/10'
                }`}
            >
              <MessageSquare className="w-4 h-4" />
            </button>

            {/* Right Profile: Avatar with Trigger Menu */}
            <div className="relative">
              <button
                id="profile-trigger"
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-3 transition-all active:scale-98 cursor-pointer p-1"
              >
                <div className="text-right hidden sm:block">
                  <p className="font-bold text-slate-800 text-sm leading-none">Harrison</p>
                  <p className="text-xs text-slate-500 mt-0.5">{student.className}</p>
                </div>
                <div className="w-10 h-10 rounded-full border-2 border-[#137882] overflow-hidden shadow-sm flex-shrink-0">
                  <img
                    src={harrisonAvatar}
                    alt="Harrison Avatar"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://placehold.co/100/137882/ffffff?text=H';
                    }}
                  />
                </div>
              </button>

              {/* Profile Dropdown panel Overlay */}
              {profileDropdownOpen && (
                <div
                  id="profile-dropdown"
                  className="absolute right-0 mt-3 w-72 bg-brand-darkCard text-white rounded-2xl shadow-2xl border border-slate-800 p-6 z-50 transform origin-top-right transition-all animate-fade-in"
                >
                  <div className="mb-4">
                    <h4 className="font-extrabold text-xl tracking-tight">Raphael Harrison</h4>
                    <p className="text-brand-accentYellow text-xs font-extrabold uppercase tracking-widest mt-1.5">{student.className} Student</p>
                  </div>

                  <div className="space-y-2 pt-3.5 border-t border-slate-700/60 text-right">
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        triggerModal('Edit Profile', 'Profile edit modes are currently limited in sandbox mode. Reach out to school registrar for formal changes.');
                      }}
                      className="block w-full text-right text-slate-300 hover:text-white transition-colors text-xs font-bold py-1.5 cursor-pointer"
                    >
                      Edit Profile
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        triggerModal('Settings', 'Administrative panel configs have been saved locally for academic year 2026/2027.');
                      }}
                      className="block w-full text-right text-slate-300 hover:text-white transition-colors text-xs font-bold py-1.5 cursor-pointer"
                    >
                      Settings
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        triggerModal('Switch Accounts', 'Only Raphael Harrison is authorized to access class X2-IPA terminals in this session.');
                      }}
                      className="block w-full text-right text-slate-300 hover:text-white transition-colors text-xs font-bold py-1.5 cursor-pointer"
                    >
                      Switch Accounts
                    </button>
                    <button
                      onClick={() => {
                        setProfileDropdownOpen(false);
                        triggerModal('Sign Out', 'Simulation access saved safely. Safe gateway redirect completed.');
                      }}
                      className="block w-full text-right text-red-400 hover:text-red-300 transition-colors text-xs font-extrabold py-2 mt-2 border-t border-slate-700/40 pt-2 cursor-pointer"
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>
      </header>

      {/* ==========================================
          SECTION: MOBILE SIDEBAR DRAWER
          Purpose: Accessible mobile layout options triggered on small devices.
          ========================================== */}
      {mobileSidebarOpen && (
        <div id="mobile-sidebar" className="fixed inset-0 bg-slate-900/40 z-50 backdrop-blur-sm transition-opacity flex">
          <div
            className="bg-white w-72 h-full p-6 shadow-2xl flex flex-col justify-between transform transition-transform duration-300 ease-out animate-fade-in"
            id="mobile-sidebar-panel"
          >
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                <span className="font-bold text-xl text-brand-darkTeal tracking-tight">
                  A<span className="text-darkTeal-500">.</span>Hub
                </span>
                <button
                  onClick={() => setMobileSidebarOpen(false)}
                  className="p-2 text-slate-500 hover:text-slate-800 rounded-lg cursor-pointer hover:bg-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation lists inside mobile drawer */}
              <div className="flex flex-col gap-2 mt-6">
                <button
                  onClick={() => handleSwitchTab('home')}
                  className={`mobile-nav-btn text-left px-4 py-3.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-3 cursor-pointer ${activeTab === 'home' || activeTab === 'news-detail'
                    ? 'bg-brand-darkTeal/10 text-brand-darkTeal'
                    : 'text-slate-700 hover:bg-slate-100'
                    }`}
                >
                  <i className="fa-solid fa-house w-5 text-brand-darkTeal"></i> Home
                </button>
                <button
                  onClick={() => handleSwitchTab('administration')}
                  className={`mobile-nav-btn text-left px-4 py-3.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-3 cursor-pointer ${activeTab === 'administration' || activeTab === 'tuition-pay'
                    ? 'bg-brand-darkTeal/10 text-brand-darkTeal'
                    : 'text-slate-700 hover:bg-slate-100'
                    }`}
                >
                  <i className="fa-solid fa-wallet w-5 text-brand-darkTeal"></i> Administration
                </button>
                <button
                  onClick={() => handleSwitchTab('academic')}
                  className={`mobile-nav-btn text-left px-4 py-3.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-3 cursor-pointer ${activeTab === 'academic'
                    ? 'bg-brand-darkTeal/10 text-brand-darkTeal'
                    : 'text-slate-700 hover:bg-slate-100'
                    }`}
                >
                  <i className="fa-solid fa-graduation-cap w-5 text-brand-darkTeal"></i> Academic
                </button>
                <button
                  onClick={() => handleSwitchTab('social')}
                  className={`mobile-nav-btn text-left px-4 py-3.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-3 cursor-pointer ${activeTab === 'social'
                    ? 'bg-brand-darkTeal/10 text-brand-darkTeal'
                    : 'text-slate-700 hover:bg-slate-100'
                    }`}
                >
                  <i className="fa-solid fa-users-viewfinder w-5 text-brand-darkTeal"></i> Social Hub
                </button>
                <button
                  onClick={() => handleSwitchTab('calendar')}
                  className={`mobile-nav-btn text-left px-4 py-3.5 rounded-xl font-bold text-sm transition-colors flex items-center gap-3 cursor-pointer ${activeTab === 'calendar'
                    ? 'bg-brand-darkTeal/10 text-brand-darkTeal'
                    : 'text-slate-700 hover:bg-slate-100'
                    }`}
                >
                  <i className="fa-solid fa-calendar-days w-5 text-brand-darkTeal"></i> Calendar
                </button>
              </div>
            </div>

            {/* User credentials at drawer footer */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <div className="flex items-center gap-3">
                <img
                  src={harrisonAvatar}
                  alt=""
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-extrabold text-sm text-slate-800">Harrison</p>
                  <p className="text-[10px] font-bold text-slate-400">X2 - Science</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* ==========================================
          SECTION: MAIN CONTENT ROUTER
          Purpose: Dynamically renders the selected view block based
          on active navigation states.
          ========================================== */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8">

        {/* ------------------------------------------
            VIEW 1: HOME PAGE
            ------------------------------------------ */}
        {activeTab === 'home' && (
          <section id="view-home" className="tab-view space-y-8 animate-fade-in">

            {/* Welcome Alert Card */}
            <div className="bg-white rounded-[24px] p-6 shadow-sm border border-slate-100 flex flex-col lg:flex-row items-center justify-between gap-6 flex-none">
              <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                <div className="relative">
                  <img
                    src={harrisonAvatar}
                    alt="Harrison profile"
                    className="w-24 h-24 rounded-3xl object-cover border-4 border-[#D1E7EC] shadow-sm flex-shrink-0"
                  />
                  <span className="absolute -top-2 -right-2 bg-[#F9C70C] text-slate-900 rounded-full p-1.5 shadow-sm" title="Warning Remedial">
                    <AlertCircle className="w-4 h-4 text-slate-900" />
                  </span>
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-slate-900 tracking-tight flex items-center justify-center sm:justify-start gap-2">
                    Morning, Harrison! <Sparkles className="w-5 h-5 text-[#F9C70C] fill-[#F9C70C]" />
                  </h1>
                  <p className="text-slate-500 mt-1 font-medium max-w-lg">
                    You're failing chemistry :( Mr Wilson would like to have a chat with you...
                  </p>
                  <button
                    onClick={() => {
                      handleSwitchTab('academic');
                      setSelectedCourseId('bio');
                    }}
                    className="text-xs font-bold text-[#137882] hover:underline mt-2.5 flex items-center gap-1.5 cursor-pointer"
                  >
                    <CornerDownRight className="w-3.5 h-3.5" />
                    Open Biology Remedial Worksheet
                  </button>
                </div>
              </div>

              {/* Top Widgets: Account Finances & Integrity Score */}
              <div className="flex gap-8 bg-slate-50 px-8 py-4 rounded-2xl border border-slate-100 w-full md:w-auto justify-around md:justify-end">
                <div className="text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Account Credits</span>
                  <span className="text-xl font-extrabold text-slate-800 block mt-1 leading-none">
                    {student.credits.toLocaleString('id-ID')}
                  </span>
                </div>
                <div className="w-px h-10 bg-slate-200"></div>
                <div className="text-center">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Survival Points</span>
                  <span className="text-xl font-extrabold text-[#137882] block mt-1 leading-none">
                    {student.survivalPoints}/100
                  </span>
                </div>
              </div>
            </div>

            {/* News & Articles Horizontal Scroller */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-slate-900 tracking-tight">Latest News & Articles</h2>
                <button
                  onClick={() => handleSelectNews(news[0])}
                  className="text-xs font-bold text-[#137882] uppercase tracking-wider hover:underline transition-all duration-200 cursor-pointer"
                >
                  View More
                </button>
              </div>

              {/* Horizontal Grid of articles */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {news.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleSelectNews(item)}
                    className="relative bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm group cursor-pointer hover:shadow-md transition-all duration-300 h-64"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 to-transparent"></div>
                    <div className="absolute bottom-5 left-5 right-5 text-white">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase mb-2 inline-block ${item.id === 'koto' ? 'bg-[#F9C70C] text-black' : 'bg-[#137882] text-white'
                        }`}>
                        {item.id === 'koto' ? 'Farewell' : item.id === 'clyde' ? 'Exchange' : 'Health'}
                      </span>
                      <h3 className="font-bold text-lg leading-tight">{item.title}</h3>
                      <p className="text-xs text-slate-300 mt-1 font-medium">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Decorative Pagination Dots */}
              <div className="flex justify-center gap-1.5 pt-2">
                <span className="w-6 h-1.5 bg-slate-800 rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
                <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
              </div>
            </div>

            {/* Bento Grid layout for Recruitment & Schedule */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Recruitment Banner */}
              <div className="lg:col-span-2 bg-gradient-to-br from-[#137882] to-[#1e5a61] rounded-3xl p-6 text-white flex flex-col justify-between shadow-sm min-h-[200px]">
                <div>
                  <span className="text-[10px] font-bold opacity-60 uppercase tracking-widest">Active Recruitment</span>
                  <h3 className="text-2xl font-bold mt-1 leading-tight">BALLA Choir Open Auditions</h3>
                  <p className="text-xs text-teal-100 opacity-80 mt-2 max-w-xl">Sign up and join the ensemble for the 2026 Nationals. Limited slots available!</p>
                </div>
                <div className="mt-6">
                  <button
                    onClick={() => triggerModal('BALLA Choir Registered', 'You have successfully signed up for BALLA Choir audition slots! An email schedule confirmation was forwarded to Harrison\'s academic inbox.')}
                    className="bg-[#F9C70C] hover:bg-[#ebd52a] text-[#137882] font-bold py-3 px-8 rounded-2xl text-sm shadow-md transition-all active:scale-95 cursor-pointer"
                  >
                    Register Now
                  </button>
                </div>
              </div>

              {/* Quick View Next Schedule */}
              <div className="bg-[#D1E7EC] border border-[#B5D6DD] rounded-3xl p-6 flex flex-col justify-between shadow-sm min-h-[200px]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/50 rounded-2xl flex items-center justify-center text-[#137882] shadow-sm">
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Next Schedule</p>
                    <p className="text-sm font-bold text-slate-800">Physics - Room 402</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs font-bold text-[#137882] uppercase tracking-wider bg-white/40 px-3 py-1 rounded-full border border-[#B5D6DD]/40">Today</span>
                  <span className="text-sm font-bold text-[#137882]">10:30 AM</span>
                </div>
              </div>
            </div>

          </section>
        )}


        {/* Home: News detail page */}
        {activeTab === 'news-detail' && (
          <section id="view-news-detail" className="tab-view space-y-8 animate-fade-in">
            {/* Breadcrumb path navigation */}
            <div className="flex flex-wrap items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-wider">
              <button onClick={() => handleSwitchTab('home')} className="hover:text-brand-darkTeal flex items-center gap-1 cursor-pointer">
                <i className="fa-solid fa-house"></i> Home
              </button>
              <span>&gt;</span>
              <span>News</span>
              <span>&gt;</span>
              <span className="text-slate-800 font-extrabold">{newsDetailArticle.title}</span>
            </div>

            {/* Title Block */}
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-slate-900 tracking-tight leading-tight">
                {newsDetailArticle.title}
              </h1>
              <p className="text-lg md:text-xl text-slate-500 font-medium mt-2">{newsDetailArticle.subtitle}</p>
            </div>

            {/* Main Header Banner image */}
            <div className="relative h-[250px] md:h-[450px] rounded-3xl overflow-hidden shadow-md bg-slate-100">
              <img
                src={newsDetailArticle.imageUrl}
                alt={newsDetailArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-slate-900/10"></div>
            </div>

            {/* Article content block splits into main content & right sidebar info */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

              <div className="lg:col-span-8 space-y-6 text-slate-700 leading-relaxed font-normal text-base">
                <p className="font-bold text-lg text-slate-900 leading-normal">
                  {newsDetailArticle.content[0]}
                </p>
                {newsDetailArticle.content.slice(1).map((para, i) => (
                  <p key={i}>{para}</p>
                ))}

                {/* Quote block placeholder */}
                {newsDetailArticle.quote && (
                  <div className="flex flex-col sm:flex-row gap-6 items-center bg-slate-50 p-6 rounded-2xl border border-slate-100">
                    <div className="w-20 h-20 bg-[#D1E7EC] text-brand-darkTeal rounded-2xl flex-shrink-0 flex items-center justify-center">
                      <i className="fa-solid fa-quote-left text-2xl"></i>
                    </div>
                    <div className="space-y-1">
                      <p className="italic text-slate-600 text-sm font-semibold">
                        "{newsDetailArticle.quote}"
                      </p>
                      <p className="text-xs font-bold text-brand-darkTeal">
                        — {newsDetailArticle.quoteAuthor}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Sidebar: Program summary info card */}
              <div className="lg:col-span-4 bg-slate-50 p-6 rounded-3xl border border-slate-100 space-y-6">
                <h4 className="font-extrabold text-slate-800 text-base uppercase tracking-wider">Programme Sheet</h4>
                <div className="space-y-4">
                  <div className="h-32 bg-slate-200/60 rounded-2xl flex items-center justify-center text-slate-400">
                    <i className="fa-solid fa-user-graduate text-4xl text-slate-300"></i>
                  </div>
                  <div className="text-sm space-y-3 font-semibold text-slate-600">
                    <p className="flex justify-between border-b border-slate-200/60 pb-2">
                      <span className="text-slate-400">Affiliation:</span>
                      <span className="text-slate-800 text-right">{newsDetailArticle.meta.program}</span>
                    </p>
                    <p className="flex justify-between border-b border-slate-200/60 pb-2">
                      <span className="text-slate-400">Host Class:</span>
                      <span className="text-slate-800 text-right">{newsDetailArticle.meta.hostClass}</span>
                    </p>
                    <p className="flex justify-between pb-1">
                      <span className="text-slate-400">Duration:</span>
                      <span className="text-slate-800 text-right">{newsDetailArticle.meta.duration}</span>
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleSwitchTab('home')}
                  className="w-full bg-brand-darkTeal hover:bg-teal-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-sm cursor-pointer text-xs uppercase tracking-wider"
                >
                  Back to News Board
                </button>
              </div>

            </div>
          </section>
        )}


        {/* Adminsitration page */}
        {activeTab === 'administration' && (
          <section id="view-administration" className="tab-view space-y-8 animate-fade-in">

            {/* Payments container blocks */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Payments Locker</h2>
                <button
                  onClick={() => handleSwitchTab('tuition-pay')}
                  className="bg-[#F3F6F8] hover:bg-[#EAF0F4] text-slate-600 font-extrabold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all active:scale-95 shadow-sm cursor-pointer"
                >
                  View Invoice
                </button>
              </div>

              {/* Grid tuition billings & friday blessings */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left tuition status block */}
                <div className="lg:col-span-8 bg-[#1B707B] rounded-[24px] p-8 text-white relative overflow-hidden shadow-lg flex flex-col justify-between min-h-[280px]">
                  <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=800')" }}></div>

                  <div className="relative">
                    <span className="bg-white/20 text-white border border-white/25 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider">Academic Fees</span>
                    <h3 className="text-3xl md:text-4xl font-bold mt-6 tracking-tight">Monthly Tuition Billings</h3>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mt-12 relative">
                    <div>
                      <span className="text-emerald-200 font-bold block text-xs uppercase tracking-wider">This Month status:</span>
                      <span className={`text-4xl md:text-5xl font-black tracking-tighter italic ${tuitionPaid ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {tuitionPaid ? 'PAID' : 'UNPAID'}
                      </span>
                    </div>
                    {tuitionPaid ? (
                      <button
                        onClick={() => triggerModal('Receipt Found', 'Harrison\'s Semester 2 initial tuition has been fully settled on June 25th. No outstanding billings due.')}
                        className="bg-white/20 text-white border border-white/20 hover:bg-white/30 font-bold px-8 py-3 rounded-full text-xs uppercase tracking-wider shadow-sm transition-all active:scale-95 cursor-pointer"
                      >
                        Print Receipt
                      </button>
                    ) : (
                      <button
                        onClick={() => handleSwitchTab('tuition-pay')}
                        className="bg-white text-slate-800 hover:bg-slate-50 font-bold px-8 py-3 rounded-full text-xs uppercase tracking-wider shadow-md transition-all active:scale-95 cursor-pointer"
                      >
                        Settle Billings
                      </button>
                    )}
                  </div>
                </div>

                {/* Right Friday Blessings social donation box */}
                <div className="lg:col-span-4 bg-brand-cardBlue rounded-[24px] p-8 flex flex-col justify-between min-h-[280px] shadow-sm border border-[#C5DCE1]">
                  <div>
                    <span className="bg-brand-darkTeal/10 text-brand-darkTeal border border-brand-darkTeal/15 px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider">Social Donation</span>
                    <h3 className="text-2xl font-bold text-slate-800 mt-6 leading-tight">Friday Blessings Drive</h3>
                  </div>

                  <div className="space-y-4">
                    <p className="text-xs text-slate-500 font-semibold leading-relaxed">
                      Make a fast contribution of 50.000 IDR to help food-packet drives in community hubs. Deducts credits.
                    </p>
                    <button
                      onClick={handleFridayDonate}
                      className="w-full bg-[#B2D1D8] hover:bg-[#99C0C8] text-[#1E545E] font-extrabold py-4 rounded-2xl text-center transition-all shadow-sm cursor-pointer text-xs uppercase tracking-wider"
                    >
                      Donate 50.000 IDR
                    </button>
                  </div>
                </div>

              </div>
            </div>

            {/* Registrations List and Schedules */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Active Registrations</h2>
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest bg-slate-100 px-3.5 py-1.5 rounded-full">2 Pending Forms</span>
              </div>

              {/* Grid lists of placeholder registries */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Extracurricular registry block */}
                <div className="border-2 border-dashed border-slate-200 rounded-[24px] p-12 flex flex-col items-center justify-center text-center bg-white/60 hover:bg-white transition-colors duration-300">
                  <div className="w-16 h-16 bg-brand-lightCyan text-brand-darkTeal rounded-full flex items-center justify-center mb-4">
                    <i className="fa-solid fa-clipboard-list text-2xl"></i>
                  </div>
                  <h4 className="font-extrabold text-slate-800 text-lg">Extracurricular Entry Forms</h4>
                  <p className="text-slate-400 text-xs mt-1.5 font-semibold max-w-sm">
                    Register for computer science code camps, art design labs, and robotics club schedules for academic year 2026/2027.
                  </p>
                  <button
                    onClick={() => triggerModal('Extracurricular registries', 'Enrollments open on July 10th. Have your parent agreement authorization sheet signed.')}
                    className="mt-6 bg-[#F3F6F8] hover:bg-[#137882] hover:text-white text-slate-600 font-bold px-6 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer"
                  >
                    Open Form
                  </button>
                </div>

                {/* school events registries */}
                <div className="border-2 border-dashed border-slate-200 rounded-[24px] p-12 flex flex-col items-center justify-center text-center bg-white/60 hover:bg-white transition-colors duration-300">
                  <div className="w-16 h-16 bg-brand-lightCyan text-brand-darkTeal rounded-full flex items-center justify-center mb-4">
                    <i className="fa-solid fa-calendar-check text-2xl"></i>
                  </div>
                  <h4 className="font-extrabold text-slate-800 text-lg">School Event Registry</h4>
                  <p className="text-slate-400 text-xs mt-1.5 font-semibold max-w-sm">
                    Submit applications for the local high school physics olympiads, interschool debates, and soccer tournament entries.
                  </p>
                  <button
                    onClick={() => triggerModal('School Competitions', 'Active entry forms will list after homeroom advisor approvals. Your Physics Olympiad registration is being buffered.')}
                    className="mt-6 bg-[#F3F6F8] hover:bg-[#137882] hover:text-white text-slate-600 font-bold px-6 py-2 rounded-full text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer"
                  >
                    Check Open Registry
                  </button>
                </div>

              </div>
            </div>

          </section>
        )}


        {/* Administration: Tuition Process Page */}
        {activeTab === 'tuition-pay' && (
          <section id="view-tuition-pay" className="tab-view space-y-8 animate-fade-in">
            {/* Back Path Navigation */}
            <div className="flex items-center gap-3 text-slate-500 font-bold text-xs uppercase tracking-wider">
              <button onClick={() => handleSwitchTab('administration')} className="hover:text-brand-darkTeal flex items-center gap-1 cursor-pointer">
                <i className="fa-solid fa-wallet"></i> Administration
              </button>
              <span>&gt;</span>
              <span>Payments</span>
              <span>&gt;</span>
              <span>Invoices</span>
              <span>&gt;</span>
              <span className="text-slate-800 font-bold">Processing</span>
            </div>

            {/* Centralized Billing Box */}
            <div className="max-w-3xl mx-auto bg-white rounded-[32px] p-8 md:p-12 shadow-[0_15px_50px_rgba(0,0,0,0.03)] border border-slate-100 text-center">

              <span className="text-slate-400 font-extrabold text-xs tracking-widest uppercase">Monthly Tuition Invoice</span>
              <h2 className="text-3xl md:text-5xl font-bold text-[#137882] italic tracking-tight mt-3 mb-10">
                78.999.900 IDR
              </h2>

              <h4 class="text-slate-700 font-extrabold text-xs uppercase tracking-widest mb-6">Select Payment Method</h4>

              {/* Grid payment choices (Virtual Account, Credits, eWallet) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">

                {/* VA Choice */}
                <button
                  type="button"
                  onClick={() => setSelectedPayMethod('va')}
                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center justify-center text-center gap-3 cursor-pointer ${selectedPayMethod === 'va'
                    ? 'border-brand-darkTeal bg-teal-500/5 text-slate-800 shadow-sm'
                    : 'border-transparent bg-slate-100 hover:bg-slate-200/50 text-slate-600'
                    }`}
                >
                  <i className="fa-solid fa-building-columns text-2xl text-slate-500"></i>
                  <span className="font-extrabold text-sm tracking-tight">Virtual Account</span>
                  <span className="text-[10px] text-slate-400 font-semibold leading-tight">BNI / Mandiri / BCA</span>
                </button>

                {/* Credits Choice */}
                <button
                  type="button"
                  onClick={() => setSelectedPayMethod('credits')}
                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center justify-center text-center gap-3 cursor-pointer ${selectedPayMethod === 'credits'
                    ? 'border-brand-darkTeal bg-teal-500/5 text-slate-800 shadow-sm'
                    : 'border-transparent bg-slate-100 hover:bg-slate-200/50 text-slate-600'
                    }`}
                >
                  <i className="fa-solid fa-piggy-bank text-2xl text-slate-500"></i>
                  <span className="font-extrabold text-sm tracking-tight">Account Credits</span>
                  <span className="text-[10px] text-slate-400 font-semibold leading-tight">Bal: {student.credits.toLocaleString('id-ID')} IDR</span>
                </button>

                {/* eWallet Choice */}
                <button
                  type="button"
                  onClick={() => setSelectedPayMethod('ewallet')}
                  className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center justify-center text-center gap-3 cursor-pointer ${selectedPayMethod === 'ewallet'
                    ? 'border-amber-400 bg-amber-500/5 text-slate-800 shadow-sm'
                    : 'border-transparent bg-slate-100 hover:bg-slate-200/50 text-slate-600'
                    }`}
                >
                  <i className="fa-solid fa-mobile-screen-button text-2xl text-amber-500"></i>
                  <span className="font-bold text-slate-800 text-sm tracking-tight">eWallet Gateway</span>
                  <span className="text-[10px] text-slate-500 italic font-bold">selected: <strong className="text-amber-600">ShopeePay</strong></span>
                </button>

              </div>

              {/* Confirm Pay Button */}
              <div className="space-y-4">
                <button
                  onClick={handleConfirmPay}
                  className="bg-brand-darkTeal hover:bg-teal-700 text-white font-extrabold px-12 py-4 rounded-full text-sm uppercase tracking-widest transition-all active:scale-95 shadow-lg shadow-teal-700/25 cursor-pointer"
                >
                  Confirm Pay
                </button>
                <p className="text-[10px] text-slate-400 font-semibold">
                  Secure transactions protected by AI Studio Sandbox encryption standards.
                </p>
              </div>

            </div>
          </section>
        )}


        {/* Academic Page */}
        {activeTab === 'academic' && (
          <section id="view-academic" className="tab-view space-y-8 animate-fade-in">

            {/* Academic Alert Banner */}
            <div className="bg-[#1B707B] text-white rounded-[24px] p-6 md:p-8 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-md">
              <div>
                <h3 className="text-xl md:text-2xl font-bold">Your Term Transcripts</h3>
                <p className="text-teal-100 text-sm mt-1">Final reports and school exams grading charts are completed. Check grades report details.</p>
              </div>
              <button
                onClick={() => triggerModal('Semester Transcripts', 'GPA: 3.76. Mathematics: A, Physics: B+, Biology: B (rem due), Art & Design: A, IELTS Speak: Band 7.5.')}
                className="bg-white text-[#1B707B] hover:bg-slate-50 font-extrabold px-8 py-3 rounded-full text-xs uppercase tracking-wider shadow-sm transition-all active:scale-95 cursor-pointer"
              >
                View Transcripts
              </button>
            </div>

            {/* Dynamic course assignments list layout */}
            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Active Courses</h2>

              {/* Horizontal list of cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {courses.map((course) => {
                  const isActive = course.id === selectedCourseId;
                  return (
                    <button
                      key={course.id}
                      onClick={() => setSelectedCourseId(course.id)}
                      className={`text-left rounded-[24px] p-6 md:p-8 flex flex-col justify-between min-h-[200px] shadow-sm transition-all duration-300 border cursor-pointer active:scale-98 ${isActive
                        ? 'bg-[#1B707B] text-white border-transparent'
                        : 'bg-brand-cardBlue text-slate-800 border-[#C5DCE1]'
                        }`}
                    >
                      <div>
                        <h3 className="text-2xl font-bold tracking-tight">{course.name}</h3>
                        <span className={`text-xs font-bold block mt-1.5 ${isActive ? 'text-teal-100' : 'text-slate-500'}`}>
                          {course.type}
                        </span>
                      </div>

                      {course.missingAssignments > 0 ? (
                        <p className={`font-extrabold text-xs uppercase tracking-wider flex items-center gap-1.5 mt-6 ${isActive ? 'text-yellow-300' : 'text-brand-darkTeal'}`}>
                          <span className={`w-2 h-2 rounded-full ${isActive ? 'bg-yellow-400 animate-ping' : 'bg-teal-500'}`}></span>
                          {course.missingAssignments} Undone Assignment{course.missingAssignments > 1 ? 's' : ''}
                        </p>
                      ) : (
                        <p className="font-extrabold text-xs uppercase tracking-wider text-emerald-500 flex items-center gap-1.5 mt-6">
                          <Check className="w-4 h-4" /> All Completed!
                        </p>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Details of the selected course assignments */}
              <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <h4 className="font-extrabold text-slate-800 text-lg">
                    Assignments Tracker for <span className="text-brand-darkTeal">{courses.find(c => c.id === selectedCourseId)?.name}</span>
                  </h4>
                  <span className="text-xs text-slate-400 font-bold">Click box to check-off complete tasks</span>
                </div>

                <div className="space-y-2.5">
                  {assignments[selectedCourseId]?.map((item) => (
                    <div
                      key={item.id}
                      className={`p-4 rounded-2xl border flex items-center justify-between gap-4 transition-all ${item.done
                        ? 'bg-slate-50 border-slate-200/50 text-slate-400 opacity-75'
                        : 'bg-white border-slate-100 hover:border-slate-200/80 text-slate-700'
                        }`}
                    >
                      <div className="flex items-start gap-3">
                        <button
                          onClick={() => handleToggleAssignment(selectedCourseId, item.id)}
                          className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center transition-all cursor-pointer ${item.done
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-500'
                            : 'border-slate-300 hover:border-brand-darkTeal text-transparent'
                            }`}
                        >
                          <Check className="w-4 h-4 stroke-[3]" />
                        </button>
                        <div>
                          <p className={`font-bold text-sm tracking-tight ${item.done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                            {item.title}
                          </p>
                          <span className="text-[10px] font-bold text-slate-400 block mt-1 uppercase tracking-wider">
                            Due: {item.due}
                          </span>
                        </div>
                      </div>

                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${item.done
                        ? 'bg-emerald-100 text-emerald-700'
                        : item.due.toLowerCase().includes('tomorrow')
                          ? 'bg-red-50 text-red-600'
                          : 'bg-slate-100 text-slate-600'
                        }`}>
                        {item.done ? 'Done' : 'Undone'}
                      </span>
                    </div>
                  ))}
                  {assignments[selectedCourseId]?.length === 0 && (
                    <p className="text-slate-400 text-center text-xs py-4 font-bold">No registered assignments found for this course track.</p>
                  )}
                </div>
              </div>

              {/* Extra curriculum guides */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

                <div className="md:col-span-4 bg-slate-100 rounded-[24px] p-6 md:p-8 flex flex-col justify-between min-h-[160px] border border-slate-200">
                  <div>
                    <h4 className="text-xl font-bold text-slate-600">Finals Exercise</h4>
                    <span className="text-slate-400 text-xs block mt-1 font-semibold">Currently not scheduled for this session. Check back near July 15th.</span>
                  </div>
                </div>

                <div className="md:col-span-8 bg-slate-200/80 rounded-[24px] p-6 md:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 min-h-[160px] border border-slate-300">
                  <div>
                    <h4 className="text-xl font-bold text-slate-800 tracking-tight">Curriculum Guidelines Document</h4>
                    <p className="text-slate-500 text-sm mt-1 font-medium">
                      Retrieve and review mandatory Indonesian High School curriculum guidelines for class X Science core.
                    </p>
                  </div>
                  <button
                    onClick={() => triggerModal('Curriculum Materials', 'Downloading package "Rencana-Pelajaran-X2-Science.pdf" into sandbox storage... Completed.')}
                    className="bg-white border border-slate-300 font-extrabold px-8 py-3 rounded-full text-xs uppercase tracking-wider transition-all active:scale-95 shadow-sm whitespace-nowrap cursor-pointer hover:bg-slate-50 text-slate-700"
                  >
                    Download PDF
                  </button>
                </div>

              </div>

            </div>
          </section>
        )}


        {/* Socials Page */}

        {activeTab === 'chat' && (
          <section id="view-chat" className="tab-view animate-fade-in w-full">
            <ChatsInterface
              contacts={contacts}
              chatHistories={chatHistories}
              selectedContactId={selectedContactId}
              onSelectContact={setSelectedContactId}
              onSendMessage={handleSendMessage}
              onClose={() => handleSwitchTab('social')} // Or 'social', depending on where you want the "Hub" button to take them
            />
          </section>
        )}
        {activeTab === 'social' && (
          <section id="view-social" className="tab-view space-y-8 animate-fade-in">
            <div id="social-dashboard" className="space-y-8">

              {/* Header banner */}
              <div className="flex items-center justify-between">
                <h2 className="text-2xl md:text-3xl font-bold text-slate-900 tracking-tight">Social Hub</h2>
              </div>

              {/* 2x2 Grid of visual blocks */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* OSIS restricted container */}
                <div
                  onClick={() => triggerModal('Access Restricted', 'Only certified members of the Student Council (OSIS) are authorized to access this private workgroup stream.')}
                  className="relative group cursor-pointer bg-slate-950 text-white rounded-[24px] overflow-hidden min-h-[240px] flex flex-col justify-between p-8 shadow-sm"
                >
                  {/* Centered warning lock */}
                  <div className="absolute inset-0 bg-slate-950/75 z-10 flex flex-col items-center justify-center">
                    <i className="fa-solid fa-lock text-red-500 text-4xl mb-3 animate-pulse"></i>
                    <span className="text-red-400 font-extrabold text-xs uppercase tracking-wider">Access Restricted</span>
                  </div>
                  <div className="relative z-0 opacity-45">
                    <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">Student Council</span>
                    <h3 className="text-3xl font-bold mt-2">OSIS WORKROOM</h3>
                  </div>
                </div>

                {/* Communities launcher */}
                <div
                  onClick={() => {
                    setActiveTab('chat');
                    setSelectedContactId('hanni'); // Switch to art/hanni chat immediately
                  }}
                  className="relative group cursor-pointer bg-gradient-to-tr from-amber-500 to-orange-500 text-white rounded-[24px] overflow-hidden min-h-[240px] flex flex-col justify-end p-8 shadow-md"
                >
                  <div className="absolute top-6 left-6 flex gap-3 text-2xl opacity-80">
                    <i className="fa-solid fa-code"></i>
                    <i className="fa-solid fa-palette"></i>
                    <i className="fa-solid fa-gamepad"></i>
                  </div>
                  <div className="absolute inset-0 bg-cover bg-center mix-blend-overlay opacity-35" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800')" }}></div>
                  <div className="relative z-20">
                    <span className="text-amber-100 text-xs font-bold uppercase tracking-widest">Active Communities</span>
                    <h3 className="text-3xl font-bold tracking-tight text-white group-hover:scale-102 transition-transform duration-300 mt-1">Hobbies & Science Clubs</h3>
                  </div>
                </div>

                {/* Homeroom chat shortcut */}
                <div
                  onClick={() => {
                    setActiveTab('chat');
                    setSelectedContactId('romeo'); // Switch to Homeroom advisor Romeo
                  }}
                  className="relative group cursor-pointer bg-slate-800 text-white rounded-[24px] overflow-hidden min-h-[240px] flex flex-col justify-end p-8 shadow-sm"
                >
                  <div className="absolute inset-0 bg-cover bg-center opacity-30 mix-blend-multiply" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=800')" }}></div>
                  <div className="relative z-20">
                    <span className="text-slate-300 text-xs font-bold uppercase tracking-widest">Advisory Group</span>
                    <h3 className="text-3xl font-bold tracking-tight text-white group-hover:scale-102 transition-transform duration-300 mt-1">Homeroom Advisors</h3>
                  </div>
                </div>

                {/* Posts shortcut scroll down */}
                <div
                  onClick={() => {
                    const feedEl = document.getElementById('school-feed-anchor');
                    feedEl?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="relative group cursor-pointer bg-slate-200 rounded-[24px] overflow-hidden min-h-[240px] flex flex-col justify-end p-8 shadow-sm"
                >
                  <div className="absolute inset-0 bg-cover bg-center opacity-35 mix-blend-overlay" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=800')" }}></div>
                  <div className="relative z-20">
                    <span className="text-slate-500 text-xs font-bold uppercase tracking-widest">Classroom Feed</span>
                    <h3 className="text-3xl font-bold text-slate-800 tracking-tight group-hover:scale-102 transition-transform duration-300 mt-1">Classmate Posts</h3>
                  </div>
                </div>

              </div>

              {/* Sub-section: Live Campus Feed & custom posting */}
              <div id="school-feed-anchor" className="border-t border-slate-100 pt-8 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                    <i className="fa-solid fa-users text-brand-darkTeal"></i> Classmates Stream
                  </h3>
                  <span className="text-xs text-slate-400 font-bold uppercase tracking-wider">{posts.length} Active Posts</span>
                </div>

                {/* Posting draft Box */}
                <form onSubmit={handleCreatePost} className="bg-white p-5 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] space-y-4">
                  <div className="flex gap-4 items-start">
                    <img
                      src={harrisonAvatar}
                      alt="Harrison avatar"
                      className="w-10 h-10 rounded-full object-cover shadow-sm"
                    />
                    <textarea
                      value={newPostContent}
                      onChange={(e) => setNewPostContent(e.target.value)}
                      placeholder="Share homework reminders, announcements or questions with X2 - IPA classmate boards..."
                      className="flex-1 bg-slate-50 hover:bg-slate-100/50 rounded-2xl p-4 text-sm focus:outline-none focus:bg-white border border-slate-100 focus:border-brand-darkTeal font-medium text-slate-800 h-24 resize-none"
                      required
                    />
                  </div>
                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      className="bg-[#137882] hover:bg-teal-700 text-white font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-2 cursor-pointer shadow-sm active:scale-95"
                    >
                      <Plus className="w-4 h-4" /> Publish Post
                    </button>
                  </div>
                </form>

                {/* Feed post items */}
                <div className="space-y-4">
                  {posts.map((post) => (
                    <div
                      key={post.id}
                      className="bg-white p-6 rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.01)] space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <img
                            src={post.avatar}
                            alt={post.author}
                            className="w-10 h-10 rounded-full object-cover border border-slate-100"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://placehold.co/100/137882/ffffff?text=${post.author.charAt(0)}`;
                            }}
                          />
                          <div>
                            <h5 className="font-extrabold text-sm text-slate-800">{post.author}</h5>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">{post.time}</p>
                          </div>
                        </div>

                        <span className="text-[10px] font-bold uppercase tracking-widest bg-slate-50 text-slate-500 px-3 py-1 rounded">
                          X2-IPA Circle
                        </span>
                      </div>

                      <p className="text-slate-700 text-sm font-medium leading-relaxed">
                        {post.content}
                      </p>

                      <div className="flex items-center gap-6 pt-3 border-t border-slate-50 text-xs font-bold text-slate-500">
                        <button
                          type="button"
                          onClick={() => handleLikePost(post.id)}
                          className={`flex items-center gap-1.5 transition-colors cursor-pointer ${post.liked ? 'text-red-500 font-extrabold' : 'hover:text-red-500'
                            }`}
                        >
                          <Heart className={`w-4 h-4 ${post.liked ? 'fill-red-500 text-red-500' : ''}`} />
                          <span>{post.likes}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => triggerModal('Post Interaction', 'Comments feature is currently being buffered by system administrator.')}
                          className="flex items-center gap-1.5 hover:text-brand-darkTeal transition-colors cursor-pointer"
                        >
                          <MessageSquare className="w-4 h-4" />
                          <span>{post.commentsCount} Comments</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => triggerModal('Share Link Saved', 'Mock board URL copied to computer clipboard!')}
                          className="flex items-center gap-1.5 hover:text-brand-darkTeal transition-colors cursor-pointer"
                        >
                          <Share2 className="w-4 h-4" />
                          <span>Share</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

            </div>

          </section>
        )}


        {/* Calendar Page */}
        {activeTab === 'calendar' && (
          <CalendarView
            events={events}
            onAddEvent={handleAddCalendarEvent}
            showNotification={triggerModal}
          />
        )}

      </main>


      {/* ==========================================
          SECTION: GLOBAL CUSTOM NOTIFICATION MODAL
          Purpose: Accessible UI response alert container.
          ========================================== */}
      <Modal
        isOpen={modalOpen}
        title={modalTitle}
        message={modalMessage}
        onClose={() => setModalOpen(false)}
      />

    </div>
  );
}
