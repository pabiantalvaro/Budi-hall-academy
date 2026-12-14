/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NewsArticle, ChatContact, ChatMessage, Course, Post, CalendarEvent } from './types';
import andikaAvatar from './images/photo_andika_square.png';
import lucasAvatar from './images/photo_lucas_square.png';
import chaseAvatar from './images/photo_chase_square.png';

// ==========================================
// SECTION: DATA INITIALIZATION
// Purpose: Stores default data structures for news articles,
// chat histories, course listings, social feed posts, and calendar.
// ==========================================

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: 'koto',
    title: "Sayonara! We'll miss you Sakura!",
    subtitle: 'Farewell to our AFS Student',
    imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=1200',
    content: [
      'Our wonderful exchange student Sakura Koto from Japan is completing her 10-month AFS Intercultural program here. She has spent her time inside the X2 - IPA classroom, bringing warmth, cultural highlights, and incredible sushi recipe workshops to our student group.',
      'We had a sweet final group presentation yesterday where Sakura demonstrated traditional calligraphy and shared her reflection on studying high school classes here in Jakarta. The entire class of X2 presented her with a custom scrapbook filled with polaroid photos and sticky-note wishes.',
      'Sakura plans to fly back to Tokyo next Tuesday. Let us wish her a safe journey and an amazing high school graduation back home! Arigatou gozaimasu, Sakura!'
    ],
    quote: "These ten months in Jakarta felt like a beautiful dream. I will never forget my friends in X2 - IPA who taught me Bahasa and took me to try Seblak!",
    quoteAuthor: 'Sakura Koto',
    meta: {
      program: 'AFS Intercultural Exchange',
      hostClass: 'X2 - IPA',
      duration: '10 Months (August - June)'
    }
  },
  {
    id: 'clyde',
    title: 'Babay, Clyde!',
    subtitle: 'These three months meant so much to us!',
    imageUrl: 'https://images.unsplash.com/photo-1511578314322-379afb476865?q=80&w=600',
    content: [
      'Clyde, our visiting research intern from the Netherlands, has officially concluded his three-month stay at our technology and ecology sandbox.',
      'During his internship, Clyde designed an interactive compost tracker app and helped X2-IPA student research teams measure local pond soil pH levels with DIY sensors.',
      'We are going to miss his loud laughter, his giant strides in the hallways, and his continuous search for the spiciest sambal in the cafeteria.'
    ],
    quote: "Jakarta has the warmest people. My research on urban farming was only possible because of your boundless energy!",
    quoteAuthor: 'Clyde Van Der Berg',
    meta: {
      program: 'Ecology Internship Program',
      hostClass: 'X2 - Science Hub',
      duration: '3 Months (March - June)'
    }
  },
  {
    id: 'dental',
    title: 'Open wide! Dental care day!',
    subtitle: 'Dental care event for student health support',
    imageUrl: 'https://images.unsplash.com/photo-1473643080040-617997286436?q=80&w=600',
    content: [
      'Our annual healthy teeth campaign returns next Friday! In partnership with the Regional Health Center, we are hosting dental checkups, cavity preventions, and expert counseling for all grade levels.',
      'Checkups are compulsory and will take place in the main gymnasium. Students will receive complementary oral hygiene kits containing mint floss, bamboo toothbrushes, and custom student portal stickers.',
      'Make sure you have your medical release sheet signed in your student portal administration locker!'
    ],
    quote: "A bright smile builds the ultimate confidence for classroom presentations and public speaking alike.",
    quoteAuthor: 'Dr. Anita Lestari',
    meta: {
      program: 'Regional Health Initiative',
      hostClass: 'All Grades (X, XI, XII)',
      duration: 'Single Day (Friday, July 3rd)'
    }
  }
];

export const INITIAL_CONTACTS: ChatContact[] = [
  {
    id: 'andika',
    name: 'Andika',
    avatar: andikaAvatar,
    lastMessage: 'WOI BALIKIN HAPE AKU',
    role: 'Classmate',
    online: true
  },
  {
    id: 'lucas',
    name: 'Lucas',
    avatar: lucasAvatar,
    lastMessage: 'Hey, I got some cards I wanna trade',
    role: 'Seatmate',
    online: true
  },
  {
    id: 'romeo',
    name: 'Pak Romeo',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=128',
    lastMessage: 'Kalau memungkinkan, besok serahkan tugas lab.',
    role: 'Homeroom Advisor',
    online: false
  },
  {
    id: 'hanni',
    name: 'Hanni',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=128',
    lastMessage: 'I GOT 67$ OFF OF CARDS LMAO',
    role: 'Art Partner',
    online: true
  },
  {
    id: 'padel',
    name: 'Padel',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=128',
    lastMessage: 'Raf lu ke jkt lg ga? Gw nitip barang dong.',
    role: 'Gaming Buddy',
    online: true
  },
  {
    id: 'kart',
    name: 'KART',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=128',
    lastMessage: 'Shafira: Let\'s go to KI for morning runs',
    role: 'Running Club Group',
    online: true
  },
  {
    id: 'yoshi',
    name: 'Yoshi',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=128',
    lastMessage: 'HELP ME PLEASE!!!',
    role: 'Olympiad Member',
    online: false
  },
  {
    id: 'sarini',
    name: 'Sarini',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=128',
    lastMessage: 'LIAT YOSHI GA',
    role: 'Class Representative',
    online: true
  },
  {
    id: 'chase',
    name: 'Chase',
    avatar: chaseAvatar,
    lastMessage: 'I miss Charlie dude.',
    role: 'School Band Guitarist',
    online: false
  }
];

export const INITIAL_CHAT_HISTORIES: Record<string, ChatMessage[]> = {
  andika: [
    { id: 'a1', sender: 'other', text: 'Woi', timestamp: '14:20' },
    { id: 'a2', sender: 'me', text: 'Kenapa ndrew?', timestamp: '14:22' },
    { id: 'a3', sender: 'other', text: 'HAPE GUA MANA', timestamp: '14:23' },
    { id: 'a4', sender: 'me', text: 'Kan lu tinggal di laci meja kemaren pas balik olahraga...', timestamp: '14:24' },
    { id: 'a5', sender: 'other', text: 'WOI BALIKIN HAPE AKU', timestamp: '14:25' }
  ],
  lucas: [
    { id: 'l1', sender: 'other', text: 'Yo Harrison', timestamp: '10:05' },
    { id: 'l2', sender: 'me', text: 'Yo Lucas! What\'s up?', timestamp: '10:10' },
    { id: 'l3', sender: 'other', text: 'Hey, I got some cards I wanna trade. You interested in some vintage basketball decks?', timestamp: '10:15' }
  ],
  romeo: [
    { id: 'r1', sender: 'other', text: 'Selamat sore Harrison.', timestamp: '16:01' },
    { id: 'r2', sender: 'me', text: 'Sore Pak Romeo. Ada yang bisa dibantu?', timestamp: '16:03' },
    { id: 'r3', sender: 'other', text: 'Tolong ingatkan teman-teman sekelas mengenai kelengkapan berkas administrasi dan iuran Friday Blessings ya.', timestamp: '16:05' },
    { id: 'r4', sender: 'other', text: 'Kalau memungkinkan, besok serahkan tugas lab kimia remedial ke loker guru.', timestamp: '16:06' }
  ],
  hanni: [
    { id: 'h1', sender: 'other', text: 'Harrrrrisssssonn', timestamp: 'Yesterday' },
    { id: 'h2', sender: 'me', text: 'Lol, what happened?', timestamp: 'Yesterday' },
    { id: 'h3', sender: 'other', text: 'I GOT 67$ OFF OF CARDS LMAO, my art commissions sold out immediately!', timestamp: 'Yesterday' }
  ],
  padel: [
    { id: 'p1', sender: 'other', text: 'P', timestamp: '2 days ago' },
    { id: 'p2', sender: 'other', text: 'Oit', timestamp: '2 days ago' },
    { id: 'p3', sender: 'other', text: 'Raf lu ke jkt lg ga? Gw nitip barang dong.', timestamp: '2 days ago' }
  ],
  kart: [
    { id: 'k1', sender: 'other', text: 'Farhan: Let\'s meet up at the sports center.', timestamp: '3 days ago' },
    { id: 'k2', sender: 'other', text: 'Shafira: Let\'s go to KI for morning runs', timestamp: '3 days ago' }
  ],
  sarini: [
    { id: 'k1', sender: 'other', text: 'LIAT YOSHI GA', timestamp: '3 days ago' }
  ],
  yoshi: [
    { id: 'k1', sender: 'other', text: 'HELP ME PLEASE!!!', timestamp: '3 days ago' }
  ]
};

export const INITIAL_COURSES: Course[] = [
  {
    id: 'bio',
    name: 'Biology',
    type: 'Main Course',
    missingAssignments: 1,
    color: '#1B707B',
    description: 'Structure, function, taxonomy, and distribution of organisms.'
  },
  {
    id: 'art',
    name: 'Art & Design',
    type: 'Majoring',
    missingAssignments: 5,
    color: '#E5F1F4',
    description: 'Visual communication, history of arts, studio projects.'
  },
  {
    id: 'ielts',
    name: 'IELTS Preparation',
    type: 'Extracurricular',
    missingAssignments: 3,
    color: '#E5F1F4',
    description: 'Advanced speaking, writing, listenting, reading guidelines.'
  }
];

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post1',
    author: 'Sakura Miku',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=128',
    time: '2 hours ago',
    content: 'Thank you everyone in X2 - IPA for making my last month so memorable! I will miss trying all the spicy street food here! 😭❤️ Let\'s keep in touch!',
    likes: 42,
    liked: false,
    commentsCount: 8
  },
  {
    id: 'post2',
    author: 'Aji Pramana',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=128',
    time: '5 hours ago',
    content: 'Reminding everyone to pay Friday Blessings through the admin page of our student portal. Don\'t let the class streak reset. High school pride at stake here!',
    likes: 18,
    liked: true,
    commentsCount: 3
  },
  {
    id: 'post3',
    author: 'Pak Romeo',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=128',
    time: '1 day ago',
    content: 'Remember that the Chemistry remedial submissions close tomorrow at 12:00. Please upload your mock laboratory journals directly inside the Academic portal files.',
    likes: 29,
    liked: false,
    commentsCount: 12
  }
];

export const INITIAL_EVENTS: CalendarEvent[] = [
  {
    id: 'e1',
    title: 'Chemistry Lab Remedial Submission',
    date: '2026-06-30',
    type: 'academic',
    time: '12:00',
    description: 'Mr Wilson\'s chemistry lab. Make sure to bind reports cleanly.'
  },
  {
    id: 'e2',
    title: 'Dental Care Day',
    date: '2026-07-03',
    type: 'admin',
    time: '08:00',
    description: 'Gymnasium medical booth checks. Bring signed parent sheets.'
  },
  {
    id: 'e3',
    title: 'BALLA Choir Final Auditions',
    date: '2026-07-05',
    type: 'social',
    time: '14:30',
    description: 'Music room acoustic trials.'
  },
  {
    id: 'e4',
    title: 'Weekly Friday Blessings Drive',
    date: '2026-07-03',
    type: 'social',
    time: '11:30',
    description: 'Weekly donation and charity packet preparation.'
  },
  {
    id: 'e5',
    title: 'Olympiad Physics Training',
    date: '2026-06-29',
    type: 'academic',
    time: '16:00',
    description: 'Special mentorship with external tutors.'
  }
];
