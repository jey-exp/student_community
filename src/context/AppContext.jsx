import React, { createContext, useContext, useState } from "react";

// ─── Mock Data ────────────────────────────────────────────────────────────────

const INITIAL_USER = {
  id: "u1",
  name: "Fahadh Faasil",
  email: "fahadh.faasil@cit.edu.in",
  college: "Chennai Institute of Technology",
  department: "Computer Science",
  year: "3rd Year",
  avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=fahadh",
};

const INITIAL_COMMUNITIES = [
  { id: "c1",  name: "New to Campusji", joined: true,  icon: "🏠", members: 1240 },
  { id: "c2",  name: "App Dev",         joined: true,  icon: "📱", members: 890  },
  { id: "c3",  name: "UI/UX",           joined: true,  icon: "🎨", members: 654  },
  { id: "c4",  name: "Full Stack",      joined: false, icon: "🧱", members: 1102 },
  { id: "c5",  name: "Back-End",        joined: false, icon: "⚙️", members: 730  },
  { id: "c6",  name: "Front-End",       joined: false, icon: "🖥️", members: 810  },
  { id: "c7",  name: "Machine Learning",joined: true,  icon: "🤖", members: 540  },
  { id: "c8",  name: "Data Science",    joined: false, icon: "📊", members: 460  },
  { id: "c9",  name: "Cyber Security",  joined: false, icon: "🔒", members: 320  },
  { id: "c10", name: "Cloud",           joined: false, icon: "☁️", members: 280  },
  { id: "c11", name: "AR/VR",           joined: false, icon: "🥽", members: 195  },
  { id: "c12", name: "Design",          joined: false, icon: "✏️", members: 430  },
  { id: "c13", name: "Discussion",      joined: true,  icon: "💬", members: 960  },
  { id: "c14", name: "Power BI",        joined: false, icon: "📈", members: 170  },
  { id: "c15", name: "Figma",           joined: false, icon: "🔷", members: 390  },
];

const INITIAL_POSTS = [
  {
    id: "p1",
    communityId: "c1",
    communityName: "New to Campusji",
    author: { id: "u2", name: "Mammootty",       avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=mammootty"   },
    content: "Welcome everyone! This is Campusji — your one-stop hub to connect with fellow students, share notes, discover events, and find your community. Glad to have you here 🎉",
    imageUrl: "https://picsum.photos/seed/welcome/700/380",
    likesCount: 142,
    likedByMe: false,
    savedByMe: false,
    timestamp: "2024-09-01T08:14:00Z",
  },
  {
    id: "p2",
    communityId: "c2",
    communityName: "App Dev",
    author: { id: "u3", name: "Mohanlal",         avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=mohanlal"     },
    content: "Just shipped my first Flutter app — a campus bus tracker with real-time location. Here's what I learned about BLoC state management the hard way 👇",
    imageUrl: "https://picsum.photos/seed/flutter/700/380",
    likesCount: 87,
    likedByMe: true,
    savedByMe: false,
    timestamp: "2024-09-03T10:30:00Z",
  },
  {
    id: "p3",
    communityId: "c3",
    communityName: "UI/UX",
    author: { id: "u4", name: "Dulquer Salmaan",  avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=dulquer"      },
    content: "Sharing my case study for redesigning our college's mess feedback portal. Went from a confusing table-heavy form to a clean 3-step flow. Figma link in comments!",
    imageUrl: "https://picsum.photos/seed/uxcase/700/380",
    likesCount: 64,
    likedByMe: false,
    savedByMe: true,
    timestamp: "2024-09-05T14:20:00Z",
  },
  {
    id: "p4",
    communityId: "c7",
    communityName: "Machine Learning",
    author: { id: "u5", name: "Tovino Thomas",    avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=tovino"       },
    content: "Built a sentiment analyser for student reviews using BERT fine-tuning. Accuracy hit 91% on our test set. Code + dataset on GitHub — link below 🔗",
    imageUrl: "https://picsum.photos/seed/mlbert/700/380",
    likesCount: 103,
    likedByMe: false,
    savedByMe: false,
    timestamp: "2024-09-07T09:00:00Z",
  },
  {
    id: "p5",
    communityId: "c13",
    communityName: "Discussion",
    author: { id: "u6", name: "Nivin Pauly",      avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=nivin"        },
    content: "Honest question — does anyone else feel like internship applications start way too early in the 3rd year? Feels like we barely have time to build solid projects before the season starts.",
    imageUrl: null,
    likesCount: 211,
    likedByMe: true,
    savedByMe: true,
    timestamp: "2024-09-08T17:45:00Z",
  },
];

const INITIAL_EVENTS = [
  {
    id: "e1",
    title: "Takshashila 2024",
    posterUrl: "https://picsum.photos/seed/taksh/400/220",
    location: "Chennai Institute of Technology, Main Auditorium",
    entryFee: "₹300",
    eligibility: "Open to all college students",
    socialLinks: { instagram: "https://instagram.com", website: "https://example.com" },
    dates: "13th Aug – 14th Aug 2024",
    lastDateToApply: "2024-08-10",
    enrolledByMe: true,
    communityId: "c1",
  },
  {
    id: "e2",
    title: "Design Meetup Vol.3",
    posterUrl: "https://picsum.photos/seed/designmeet/400/220",
    location: "The Quad, Block C",
    entryFee: "Free",
    eligibility: "UI/UX & Design community members",
    socialLinks: { instagram: "https://instagram.com" },
    dates: "20th Sep 2024",
    lastDateToApply: "2024-09-17",
    enrolledByMe: true,
    communityId: "c3",
  },
  {
    id: "e3",
    title: "Hack the Campus",
    posterUrl: "https://picsum.photos/seed/hackathon/400/220",
    location: "CS Block, Lab 4",
    entryFee: "₹150 per team",
    eligibility: "Teams of 2–4, any department",
    socialLinks: { website: "https://example.com" },
    dates: "5th Oct 2024",
    lastDateToApply: "2024-10-01",
    enrolledByMe: false,
    communityId: "c2",
  },
  {
    id: "e4",
    title: "ML Workshop: LLMs 101",
    posterUrl: "https://picsum.photos/seed/llmworkshop/400/220",
    location: "Seminar Hall, Block A",
    entryFee: "₹200",
    eligibility: "3rd & 4th year CSE/IT",
    socialLinks: { instagram: "https://instagram.com", website: "https://example.com" },
    dates: "12th Oct 2024",
    lastDateToApply: "2024-10-08",
    enrolledByMe: false,
    communityId: "c7",
  },
  {
    id: "e5",
    title: "Cultural Night — Euphoria",
    posterUrl: "https://picsum.photos/seed/culturalnight/400/220",
    location: "Open Air Theatre",
    entryFee: "Free for all students",
    eligibility: "All students with valid ID",
    socialLinks: { instagram: "https://instagram.com" },
    dates: "25th Oct 2024",
    lastDateToApply: "2024-10-20",
    enrolledByMe: true,
    communityId: "c1",
  },
];

const INITIAL_NOTES = [
  { id: "n1", subjectName: "Data Structures & Algorithms", subjectCode: "CS3301", department: "CSE", semester: 3, uploadedBy: "Mammootty",      downloadUrl: "#", fileType: "PDF", uploadDate: "2024-08-15" },
  { id: "n2", subjectName: "Operating Systems",            subjectCode: "CS3401", department: "CSE", semester: 4, uploadedBy: "Mohanlal",        downloadUrl: "#", fileType: "PDF", uploadDate: "2024-08-18" },
  { id: "n3", subjectName: "Database Management Systems",  subjectCode: "CS3501", department: "CSE", semester: 5, uploadedBy: "Fahadh Faasil",   downloadUrl: "#", fileType: "PDF", uploadDate: "2024-08-20" },
  { id: "n4", subjectName: "Computer Networks",            subjectCode: "CS3601", department: "CSE", semester: 6, uploadedBy: "Dulquer Salmaan", downloadUrl: "#", fileType: "PDF", uploadDate: "2024-08-22" },
  { id: "n5", subjectName: "Engineering Mathematics II",   subjectCode: "MA2201", department: "ALL", semester: 2, uploadedBy: "Tovino Thomas",   downloadUrl: "#", fileType: "PDF", uploadDate: "2024-08-25" },
  { id: "n6", subjectName: "Machine Learning Fundamentals",subjectCode: "CS4701", department: "CSE", semester: 7, uploadedBy: "Nivin Pauly",     downloadUrl: "#", fileType: "PDF", uploadDate: "2024-09-01" },
  { id: "n7", subjectName: "UI/UX Design Principles",      subjectCode: "IT3301", department: "IT",  semester: 3, uploadedBy: "Prithviraj",      downloadUrl: "#", fileType: "PDF", uploadDate: "2024-09-03" },
];

const INITIAL_CHATS = [
  {
    id: "ch1",
    contact: { id: "u2", name: "Mammootty",      avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=mammootty"  },
    messages: [
      { from: "u2", text: "Machan, DSA notes upload cheythu. Njan share cheyyam.",          time: "10:02 AM" },
      { from: "u1", text: "Super helpful aayirunnu, nanni! 🙌",                             time: "10:05 AM" },
      { from: "u2", text: "Paravailla. OS notes venam enkil paranju.",                      time: "10:06 AM" },
    ],
    unread: 0,
  },
  {
    id: "ch2",
    contact: { id: "u3", name: "Mohanlal",        avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=mohanlal"    },
    messages: [
      { from: "u3", text: "Adutha masam hackathon und. Panikkan varuo?",                    time: "Yesterday" },
      { from: "u1", text: "Oru koodi nokkanam. Team undakano?",                             time: "Yesterday" },
      { from: "u3", text: "Theerachum! Njan athu thanne cheyyaan nokki 😄",                 time: "Yesterday" },
    ],
    unread: 1,
  },
  {
    id: "ch3",
    contact: { id: "u5", name: "Tovino Thomas",   avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=tovino"      },
    messages: [
      { from: "u5", text: "Ente ML project proposal oru thaval nokkuvo?",                  time: "Mon" },
      { from: "u1", text: "Sure, doc share cheyyuu!",                                      time: "Mon" },
    ],
    unread: 2,
  },
  {
    id: "ch4",
    contact: { id: "u4", name: "Dulquer Salmaan", avatarUrl: "https://api.dicebear.com/7.x/thumbs/svg?seed=dulquer"     },
    messages: [
      { from: "u4", text: "Campus redesign post valare nannayirunnu bro!",                  time: "Sun" },
    ],
    unread: 0,
  },
];

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user]            = useState(INITIAL_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isOnboarded,     setIsOnboarded]     = useState(false);
  const [communities, setCommunities] = useState(INITIAL_COMMUNITIES);
  const [posts,       setPosts]       = useState(INITIAL_POSTS);
  const [events,      setEvents]      = useState(INITIAL_EVENTS);
  const [notes]       = useState(INITIAL_NOTES);
  const [chats,       setChats]       = useState(INITIAL_CHATS);
  const [activeTab,   setActiveTab]   = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [communityFilter, setCommunityFilter] = useState(null);
  const [recentSearches, setRecentSearches]   = useState([
    "Machine Learning", "Design Meetup", "Operating Systems", "App Dev", "Hack the Campus",
  ]);

  // ── Post actions ────────────────────────────────────
  const toggleLike = (postId) => {
    setPosts(prev => prev.map(p =>
      p.id === postId
        ? { ...p, likedByMe: !p.likedByMe, likesCount: p.likedByMe ? p.likesCount - 1 : p.likesCount + 1 }
        : p
    ));
  };

  const toggleSave = (postId) => {
    setPosts(prev => prev.map(p =>
      p.id === postId ? { ...p, savedByMe: !p.savedByMe } : p
    ));
  };

  // ── Event actions ────────────────────────────────────
  const toggleEnroll = (eventId) => {
    setEvents(prev => prev.map(e =>
      e.id === eventId ? { ...e, enrolledByMe: !e.enrolledByMe } : e
    ));
  };

  // ── Community actions ────────────────────────────────
  const toggleJoin = (communityId) => {
    setCommunities(prev => prev.map(c =>
      c.id === communityId ? { ...c, joined: !c.joined } : c
    ));
  };

  // ── Onboarding: bulk-set joined communities then flip isOnboarded ──────────
  const completeOnboarding = (selectedIds) => {
    setCommunities(prev => prev.map(c => ({
      ...c,
      joined: selectedIds.includes(c.id),
    })));
    setIsOnboarded(true);
  };

  // ── Recent searches ──────────────────────────────────
  const addRecentSearch = (q) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setRecentSearches(prev => [
      trimmed,
      ...prev.filter(s => s.toLowerCase() !== trimmed.toLowerCase()),
    ].slice(0, 8));
  };

  const removeRecentSearch = (q) => {
    setRecentSearches(prev => prev.filter(s => s !== q));
  };
  const sendMessage = (chatId, text) => {
    setChats(prev => prev.map(ch =>
      ch.id === chatId
        ? { ...ch, messages: [...ch.messages, { from: user.id, text, time: "now" }], unread: 0 }
        : ch
    ));
  };

  const markRead = (chatId) => {
    setChats(prev => prev.map(ch =>
      ch.id === chatId ? { ...ch, unread: 0 } : ch
    ));
  };

  return (
    <AppContext.Provider value={{
      user,
      isAuthenticated, setIsAuthenticated,
      isOnboarded,     setIsOnboarded, completeOnboarding,
      communities, toggleJoin,
      posts, toggleLike, toggleSave,
      events, toggleEnroll,
      notes,
      chats, sendMessage, markRead,
      activeTab, setActiveTab,
      searchQuery, setSearchQuery,
      communityFilter, setCommunityFilter,
      recentSearches, addRecentSearch, removeRecentSearch,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside <AppProvider>");
  return ctx;
}
