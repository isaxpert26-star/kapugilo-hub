import React, { useState, useEffect } from 'react';
import { FamilyMember, Post, Message, FamilyEvent, Album, GalleryMedia, FamilyNotification } from './types';
import {
  initialMembers,
  initialPosts,
  initialMessages,
  initialEvents,
  initialAlbums,
  initialMedia,
  initialNotifications
} from './data/dummyData';

import AuthSystem from './components/AuthSystem';
import Dashboard from './components/Dashboard';
import Directory from './components/Directory';
import FamilyTreeViewer from './components/FamilyTreeViewer';
import PostsSystem from './components/PostsSystem';
import ChatSystem from './components/ChatSystem';
import GallerySystem from './components/GallerySystem';
import EventsSystem from './components/EventsSystem';
import AdminPanel from './components/AdminPanel';
import DevCenter from './components/DevCenter';

import {
  Home,
  Users,
  GitMerge,
  MessageSquare,
  Image,
  Calendar,
  Settings,
  Shield,
  LogOut,
  Bell,
  Code2,
  Heart
} from 'lucide-react';

export default function App() {
  // --- STATE PERSISTENCE IN LOCAL STORAGE ---
  const [currentUser, setCurrentUser] = useState<FamilyMember | null>(() => {
    const saved = localStorage.getItem('kapugilo_current_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [members, setMembers] = useState<FamilyMember[]>(() => {
    const saved = localStorage.getItem('kapugilo_members');
    return saved ? JSON.parse(saved) : initialMembers;
  });

  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('kapugilo_posts');
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('kapugilo_messages');
    return saved ? JSON.parse(saved) : initialMessages;
  });

  const [events, setEvents] = useState<FamilyEvent[]>(() => {
    const saved = localStorage.getItem('kapugilo_events');
    return saved ? JSON.parse(saved) : initialEvents;
  });

  const [albums, setAlbums] = useState<Album[]>(() => {
    const saved = localStorage.getItem('kapugilo_albums');
    return saved ? JSON.parse(saved) : initialAlbums;
  });

  const [media, setMedia] = useState<GalleryMedia[]>(() => {
    const saved = localStorage.getItem('kapugilo_media');
    return saved ? JSON.parse(saved) : initialMedia;
  });

  const [notifications, setNotifications] = useState<FamilyNotification[]>(() => {
    const saved = localStorage.getItem('kapugilo_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  const [systemSettings, setSystemSettings] = useState<{
    familyCountOverride: string;
    postsCountOverride: string;
    eventsCountOverride: string;
    featuredEventId: string;
    customWelcomeMessage: string;
  }>(() => {
    const saved = localStorage.getItem('kapugilo_system_settings');
    return saved ? JSON.parse(saved) : {
      familyCountOverride: '',
      postsCountOverride: '',
      eventsCountOverride: '',
      featuredEventId: '',
      customWelcomeMessage: '',
    };
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Sync to outer localStorage whenever variables modify
  useEffect(() => {
    localStorage.setItem('kapugilo_members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('kapugilo_posts', JSON.stringify(posts));
  }, [posts]);

  useEffect(() => {
    localStorage.setItem('kapugilo_messages', JSON.stringify(messages));
  }, [messages]);

  useEffect(() => {
    localStorage.setItem('kapugilo_events', JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem('kapugilo_albums', JSON.stringify(albums));
  }, [albums]);

  useEffect(() => {
    localStorage.setItem('kapugilo_media', JSON.stringify(media));
  }, [media]);

  useEffect(() => {
    localStorage.setItem('kapugilo_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('kapugilo_system_settings', JSON.stringify(systemSettings));
  }, [systemSettings]);

  const handleUpdateSystemSettings = (updates: Partial<typeof systemSettings>) => {
    setSystemSettings(prev => ({ ...prev, ...updates }));
  };

  const handleDeleteEvent = (eventId: string) => {
    setEvents(prev => prev.filter(e => e.id !== eventId));
  };

  const handleUpdateEvent = (eventId: string, updatedFields: Partial<FamilyEvent>) => {
    setEvents(prev => prev.map(e => e.id === eventId ? { ...e, ...updatedFields } : e));
  };

  // Handle Login State changes
  const handleLoginSuccess = (user: FamilyMember) => {
    setCurrentUser(user);
    localStorage.setItem('kapugilo_current_user', JSON.stringify(user));
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    localStorage.removeItem('kapugilo_current_user');
    setActiveTab('dashboard');
  };

  // --- CONTROLLER HANDLERS ---

  // 1. SignUp / Member registration
  const handleRegisterMember = (newMember: Omit<FamilyMember, 'id'>): FamilyMember => {
    const fresh: FamilyMember = {
      ...newMember,
      id: 'm_' + Date.now()
    };
    setMembers(prev => [...prev, fresh]);

    // Log the user in immediately
    handleLoginSuccess(fresh);

    // Send notifications
    const announcement: FamilyNotification = {
      id: 'n_' + Date.now(),
      type: 'Announcement',
      title: 'Mwanachama Mpya Amejisajili 👥',
      message: `${fresh.fullName} amejisajili kwenye mfumo kama ${fresh.position}!`,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [announcement, ...prev]);

    return fresh;
  };

  const handleUpdateMember = (id: string, updatedFields: Partial<FamilyMember>) => {
    setMembers(prev => prev.map(m => (m.id === id ? { ...m, ...updatedFields } : m)));

    // Safely update currentUser using a functional state updater to guarantee the latest state gets updated without stale closure issues
    setCurrentUser(current => {
      if (current && current.id === id) {
        const fullUpdated = { ...current, ...updatedFields };
        localStorage.setItem('kapugilo_current_user', JSON.stringify(fullUpdated));
        return fullUpdated;
      }
      return current;
    });
  };

  const handleAddMember = (m: FamilyMember) => {
    setMembers(prev => [...prev, m]);
    // Send notifications of inclusion
    const alertNotif: FamilyNotification = {
      id: 'n_' + Date.now(),
      type: 'Announcement',
      title: 'Member Added by Admin',
      message: `${m.fullName} has been welcomed onto the family matrix.`,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [alertNotif, ...prev]);
  };

  // 2. Social blog updates
  const handleAddPost = (content: string, imageUrl?: string, category?: any) => {
    if (!currentUser) return;
    const fresh: Post = {
      id: 'p_' + Date.now(),
      authorId: currentUser.id,
      authorName: currentUser.fullName,
      authorAvatar: currentUser.avatarUrl,
      content,
      imageUrl,
      category: category || 'update',
      createdAt: new Date().toISOString(),
      likes: [],
      comments: []
    };
    setPosts(prev => [fresh, ...prev]);

    // Push notification log
    const notif: FamilyNotification = {
      id: 'n_' + Date.now(),
      type: 'Post',
      title: `Story shared by ${currentUser.fullName.split(' ')[0]}`,
      message: `${currentUser.fullName.split(' ')[0]} added a new ${category || 'update'} stream!`,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const handlePostLike = (postId: string) => {
    if (!currentUser) return;
    setPosts(prev => prev.map(p => {
      if (p.id !== postId) return p;
      const alreadyLiked = p.likes.includes(currentUser.id);
      return {
        ...p,
        likes: alreadyLiked 
          ? p.likes.filter(id => id !== currentUser.id)
          : [...p.likes, currentUser.id]
      };
    }));
  };

  const handleAddComment = (postId: string, text: string) => {
    if (!currentUser) return;
    setPosts(prev => prev.map(p => {
      if (p.id !== postId) return p;
      const freshComm = {
        id: 'c_' + Date.now(),
        postId,
        authorId: currentUser.id,
        authorName: currentUser.fullName,
        authorAvatar: currentUser.avatarUrl,
        content: text,
        createdAt: new Date().toISOString()
      };
      
      return {
        ...p,
        comments: [...p.comments, freshComm]
      };
    }));

    // Alert commenter notification
    const alertNotif: FamilyNotification = {
      id: 'n_' + Date.now(),
      type: 'Comment',
      title: `New comment on story`,
      message: `${currentUser.fullName.split(' ')[0]} commented: "${text.substring(0, 30)}..."`,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [alertNotif, ...prev]);
  };

  const handleDeletePost = (postId: string) => {
    setPosts(prev => prev.filter(p => p.id !== postId));
  };

  // 3. Dynamic chat submissions
  const handleSendMessage = (receiverId: 'group' | string, content: string, mediaUrl?: string) => {
    if (!currentUser) return;
    const freshMsg: Message = {
      id: 'msg_' + Date.now(),
      senderId: currentUser.id,
      receiverId,
      content,
      mediaUrl,
      mediaType: mediaUrl ? 'photo' : undefined,
      createdAt: new Date().toISOString()
    };
    setMessages(prev => [...prev, freshMsg]);

    // If direct message receiver is not logged-in, trigger a simulated system notification count in notifications grid
    if (receiverId !== 'group' && !content.startsWith('[Auto-Reply')) {
      const chatNotif: FamilyNotification = {
        id: 'notmsg_' + Date.now(),
        type: 'Message',
        title: `Direct message sent`,
        message: `You messaged ${members.find(m => m.id === receiverId)?.fullName.split(' ')[0]} direct.`,
        isRead: false,
        createdAt: new Date().toISOString()
      };
      setNotifications(prev => [chatNotif, ...prev]);
    }
  };

  // 4. Photogallery handling
  const handleAddAlbum = (title: string, description: string, category: any, coverUrl?: string) => {
    const fresh: Album = {
      id: 'alb_' + Date.now(),
      title,
      description,
      category,
      coverUrl: coverUrl || 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80'
    };
    setAlbums(prev => [...prev, fresh]);

    const notif: FamilyNotification = {
      id: 'not_alb_' + Date.now(),
      type: 'Event',
      title: 'New Gallery Album created',
      message: `An album called "${title}" was setup to map shared records.`,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [notif, ...prev]);
  };

  const handleAddMedia = (albumId: string, title: string, url: string, type: 'photo' | 'video') => {
    if (!currentUser) return;
    const fresh: GalleryMedia = {
      id: 'md_' + Date.now(),
      albumId,
      title,
      url,
      type,
      uploadedBy: currentUser.fullName,
      createdAt: new Date().toISOString()
    };
    setMedia(prev => [...prev, fresh]);
  };

  // 5. Gatherings and appointments
  const handleAddEvent = (title: string, type: any, description: string, date: string, time: string, location: string) => {
    if (!currentUser) return;
    const fresh: FamilyEvent = {
      id: 'evt_' + Date.now(),
      title,
      type,
      description,
      date,
      time,
      location,
      creatorId: currentUser.id,
      createdAt: new Date().toISOString()
    };
    setEvents(prev => [fresh, ...prev]);

    // Notification broadcast
    const alertNotif: FamilyNotification = {
      id: 'not_evt_' + Date.now(),
      type: 'Event',
      title: 'Family Gathering Scheduled',
      message: `The event "${title}" was put on the calendar for ${date}.`,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [alertNotif, ...prev]);
  };

  // 6. Family Relations mapping tree linkages
  const handleAddTreeRelationship = (parent: string, child: string) => {
    setMembers(prev => prev.map(m => {
      if (m.id === child) {
        return { ...m, parentId: parent };
      }
      return m;
    }));
  };

  // 7. Mod privileges assignments
  const handleToggleRole = (memberId: string) => {
    let finalNextRole: 'Admin' | 'Member' = 'Member';
    setMembers(prev => prev.map(m => {
      if (m.id === memberId) {
        const nextRole = m.role === 'Admin' ? 'Member' : 'Admin';
        finalNextRole = nextRole as any;
        return { ...m, role: nextRole as any };
      }
      return m;
    }));

    // Safely update currentUser state using functional state updater to prevent stale closures/renders in React
    setCurrentUser(current => {
      if (current && current.id === memberId) {
        const syncUser = { ...current, role: finalNextRole };
        localStorage.setItem('kapugilo_current_user', JSON.stringify(syncUser));
        return syncUser;
      }
      return current;
    });
  };

  const handleDeleteMember = (memberId: string) => {
    setMembers(prev => prev.filter(m => m.id !== memberId));
  };

  const handleSendAnnouncement = (msg: string) => {
    const freshAnnouncement: FamilyNotification = {
      id: 'ann_' + Date.now(),
      type: 'Announcement',
      title: '🚨 Emergency Family Notice',
      message: msg,
      isRead: false,
      createdAt: new Date().toISOString()
    };
    setNotifications(prev => [freshAnnouncement, ...prev]);
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  const handleClearAllNotifications = () => {
    setNotifications([]);
  };

  // Select View Tab conditional routing
  const renderActiveView = () => {
    if (!currentUser) return null;

    switch (activeTab) {
      case 'dashboard':
        return (
          <Dashboard
            currentUser={currentUser}
            members={members}
            posts={posts}
            events={events}
            notifications={notifications}
            setActiveTab={setActiveTab}
            onPostLike={handlePostLike}
            onUpdateMember={handleUpdateMember}
            systemSettings={systemSettings}
          />
        );
      case 'directory':
        return (
          <Directory
            currentUser={currentUser}
            members={members}
            onUpdateMember={handleUpdateMember}
            onAddMember={handleAddMember}
            onDeleteMember={handleDeleteMember}
          />
        );
      case 'tree':
        return (
          <FamilyTreeViewer
            members={members}
            onAddRelationship={handleAddTreeRelationship}
          />
        );
      case 'posts':
        return (
          <PostsSystem
            currentUser={currentUser}
            posts={posts}
            onAddPost={handleAddPost}
            onPostLike={handlePostLike}
            onAddComment={handleAddComment}
            onDeletePost={handleDeletePost}
          />
        );
      case 'chat':
        return (
          <ChatSystem
            currentUser={currentUser}
            members={members}
            messages={messages}
            onSendMessage={handleSendMessage}
          />
        );
      case 'gallery':
        return (
          <GallerySystem
            currentUser={currentUser}
            albums={albums}
            media={media}
            onAddAlbum={handleAddAlbum}
            onAddMedia={handleAddMedia}
          />
        );
      case 'events':
        return (
          <EventsSystem
            currentUser={currentUser}
            events={events}
            onAddEvent={handleAddEvent}
          />
        );
      case 'dev':
        return <DevCenter />;
      case 'admin':
        return (
          <AdminPanel
            currentUser={currentUser}
            members={members}
            posts={posts}
            events={events}
            onToggleRole={handleToggleRole}
            onDeleteMember={handleDeleteMember}
            onDeletePost={handleDeletePost}
            onSendAnnouncement={handleSendAnnouncement}
            onUpdateMember={handleUpdateMember}
            onAddEvent={handleAddEvent}
            onDeleteEvent={handleDeleteEvent}
            onUpdateEvent={handleUpdateEvent}
            systemSettings={systemSettings}
            onUpdateSystemSettings={handleUpdateSystemSettings}
          />
        );
      case 'notifications':
        return (
          <div className="max-w-2xl mx-auto px-4 py-8 space-y-4 font-sans text-xs">
            <div className="flex justify-between items-center border-b pb-3 border-slate-100">
              <div>
                <h3 className="text-xl font-bold text-slate-800">All System Alerts</h3>
                <p className="text-slate-500 text-[11px]">Keep track of commentary updates, member sign-ins, and announcements.</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleClearAllNotifications}
                  className="px-3 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded font-bold transition-all"
                >
                  Clear Logs
                </button>
                <button
                  onClick={handleMarkAllNotificationsRead}
                  className="px-3 py-1 bg-sky-50 hover:bg-sky-100 text-sky-600 rounded font-bold transition-all"
                >
                  Mark Read
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {notifications.map((n) => (
                <div key={n.id} className={`p-4 rounded-xl border flex items-start gap-3 transition-colors ${n.isRead ? 'bg-white border-slate-100' : 'bg-sky-50/40 border-sky-100'}`}>
                  <div className="w-2.5 h-2.5 rounded-full bg-sky-500 mt-1.5 flex-shrink-0"></div>
                  <div className="flex-1 leading-normal">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="font-extrabold text-[#112335] text-sm">{n.title}</span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(n.createdAt).toLocaleDateString(undefined, {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </span>
                    </div>
                    <p className="text-slate-600 font-medium">{n.message}</p>
                  </div>
                </div>
              ))}

              {notifications.length === 0 && (
                <p className="text-slate-400 text-center py-12 italic">Alert logs are currently clear.</p>
              )}
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  // Render registration/login panels if no user logged-in
  if (!currentUser) {
    return (
      <AuthSystem
        members={members}
        onLoginSuccess={handleLoginSuccess}
        onRegisterMember={handleRegisterMember}
      />
    );
  }

  // Define counts of unread notices
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" id="kapugilo_workspace">
      
      {/* 2. Sleek Desktop Header Frame */}
      <header className="bg-white border-b border-slate-200/50 h-20 sticky top-0 z-40 px-4 sm:px-6 lg:px-8 flex items-center justify-between shadow-sm relative">
        {/* Left spacer for balance */}
        <div className="flex items-center gap-1">
          <span className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider hidden sm:inline-block">Kapugilo Portal</span>
        </div>

        {/* Centered KP Logo & Elegant Typography Title */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-1">
          <div className="bg-gradient-to-tr from-[#9055ff] via-rose-500 to-orange-500 text-white px-3.5 py-1 rounded-xl font-black text-xs tracking-widest shadow-md shadow-rose-500/10 hover:scale-105 transition-all duration-300">
            KP
          </div>
          <h1 
            className="text-[9px] sm:text-[11px] text-[#1a3045] font-black tracking-[0.22em] uppercase whitespace-nowrap"
            style={{ fontFamily: '"Space Grotesk", sans-serif' }}
          >
            KAPUGILO FAMILY HUB
          </h1>
        </div>

        {/* Action icons row */}
        <div className="flex items-center gap-2 sm:gap-4 text-xs">
          
          {/* Notifications indicator badge */}
          <button
            onClick={() => setActiveTab('notifications')}
            className="p-1.5 hover:bg-slate-50 rounded-xl text-slate-500 relative cursor-pointer"
            title="Notification alerts"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white w-4 h-4 rounded-full text-[9px] font-black flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          <div className="hidden sm:flex items-center gap-3 border-l pl-4 border-slate-200">
            <span className="font-extrabold text-slate-700">{currentUser.fullName.split(' ')[0]}</span>
            <span className="text-[10px] bg-slate-100 text-slate-600 px-2.5 py-0.5 rounded-full font-bold">
              {currentUser.position}
            </span>
          </div>

          <button
            onClick={handleSignOut}
            className="p-1.5 hover:bg-slate-50 rounded-xl text-red-500 cursor-pointer flex items-center gap-1.5 font-bold hover:text-red-650"
            title="Disconnect authentication"
          >
            <LogOut className="w-4.5 h-4.5" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col md:flex-row">
        
        {/* Navigation panel sidebar for Mid and Large Devices */}
        <aside className="hidden md:block w-64 bg-white border-r border-slate-200/50 p-4 space-y-1 select-none">
          <div className="px-3 py-2 text-[10px] uppercase font-black tracking-widest text-slate-400 mb-2 border-b border-slate-50">
            Navigation Hub
          </div>

          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 p-3 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'dashboard' ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-55 text-slate-655'
            }`}
          >
            <Home className="w-4.5 h-4.5 text-sky-500" />
            <span>Dashboard view</span>
          </button>

          <button
            onClick={() => setActiveTab('directory')}
            className={`w-full flex items-center gap-3 p-3 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'directory' ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-55 text-slate-655'
            }`}
          >
            <Users className="w-4.5 h-4.5 text-sky-500" />
            <span>Members Directory</span>
          </button>

          <button
            onClick={() => setActiveTab('tree')}
            className={`w-full flex items-center gap-3 p-3 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'tree' ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-55 text-slate-655'
            }`}
          >
            <GitMerge className="w-4.5 h-4.5 text-sky-500" />
            <span>Family Tree chart</span>
          </button>

          <button
            onClick={() => setActiveTab('posts')}
            className={`w-full flex items-center gap-3 p-3 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'posts' ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-55 text-slate-655'
            }`}
          >
            <MessageSquare className="w-4.5 h-4.5 text-sky-500" />
            <span>Stories & Updates</span>
          </button>

          <button
            onClick={() => setActiveTab('chat')}
            className={`w-full flex items-center gap-3 p-3 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'chat' ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-55 text-slate-655'
            }`}
          >
            <MessageSquare className="w-4.5 h-4.5 text-indigo-505" />
            <span>Family Chat box</span>
          </button>

          <button
            onClick={() => setActiveTab('gallery')}
            className={`w-full flex items-center gap-3 p-3 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'gallery' ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-55 text-slate-655'
            }`}
          >
            <Image className="w-4.5 h-4.5 text-sky-500" />
            <span>Shared Gallery</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`w-full flex items-center gap-3 p-3 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'events' ? 'bg-sky-50 text-sky-600' : 'hover:bg-slate-55 text-slate-655'
            }`}
          >
            <Calendar className="w-4.5 h-4.5 text-sky-500" />
            <span>Gatherings calendar</span>
          </button>

          <div className="px-3 py-2 text-[10px] uppercase font-black tracking-widest text-slate-450 mt-4 border-b border-slate-50 mb-2">
            Workspace Tools
          </div>

          <button
            onClick={() => setActiveTab('dev')}
            className={`w-full flex items-center gap-3 p-3 text-xs font-bold rounded-xl transition-all ${
              activeTab === 'dev' ? 'bg-indigo-50 text-indigo-650 font-black' : 'hover:bg-slate-55 text-slate-655'
            }`}
          >
            <Code2 className="w-4.5 h-4.5 text-indigo-500" />
            <span>PHP & MySQL Scripts</span>
          </button>

          {currentUser.role === 'Admin' && (
            <button
              onClick={() => setActiveTab('admin')}
              className={`w-full flex items-center gap-3 p-3 text-xs font-bold rounded-xl transition-all ${
                activeTab === 'admin' ? 'bg-rose-50 text-rose-600' : 'hover:bg-slate-55 text-slate-655'
              }`}
            >
              <Shield className="w-4.5 h-4.5 text-rose-500" />
              <span>Admin moderation</span>
            </button>
          )}
        </aside>

        {/* Dynamic Display Area */}
        <main className="flex-1 overflow-x-hidden min-h-[calc(100vh-140px)] pb-20 md:pb-6">
          {renderActiveView()}
        </main>

      </div>

      {/* 3. Responsive Bottom Nav for Mobile/Tablet Screens */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-slate-200/60 flex items-center justify-around px-2 z-40 shadow-lg select-none">
        <button
          onClick={() => setActiveTab('dashboard')}
          className={`flex flex-col items-center gap-1 p-1 cursor-pointer text-slate-400 font-bold ${activeTab === 'dashboard' ? 'text-sky-500' : ''}`}
        >
          <Home className="w-5 h-5 animate-pulse" />
          <span className="text-[9px]">Home</span>
        </button>

        <button
          onClick={() => setActiveTab('directory')}
          className={`flex flex-col items-center gap-1 p-1 cursor-pointer text-slate-400 font-bold ${activeTab === 'directory' ? 'text-sky-500' : ''}`}
        >
          <Users className="w-5 h-5" />
          <span className="text-[9px]">Members</span>
        </button>

        <button
          onClick={() => setActiveTab('tree')}
          className={`flex flex-col items-center gap-1 p-1 cursor-pointer text-slate-400 font-bold ${activeTab === 'tree' ? 'text-sky-500' : ''}`}
        >
          <GitMerge className="w-5 h-5" />
          <span className="text-[9px]">Tree</span>
        </button>

        <button
          onClick={() => setActiveTab('posts')}
          className={`flex flex-col items-center gap-1 p-1 cursor-pointer text-slate-400 font-bold ${activeTab === 'posts' ? 'text-sky-500' : ''}`}
        >
          <MessageSquare className="w-5 h-5" />
          <span className="text-[9px]">Posts</span>
        </button>

        <button
          onClick={() => setActiveTab('chat')}
          className={`flex flex-col items-center gap-1 p-1 cursor-pointer text-slate-400 font-bold ${activeTab === 'chat' ? 'text-sky-500' : ''}`}
        >
          <MessageSquare className="w-5 h-5 text-indigo-500" />
          <span className="text-[9px]">Chat</span>
        </button>

        <button
          onClick={() => setActiveTab('gallery')}
          className={`flex flex-col items-center gap-1 p-1 cursor-pointer text-slate-400 font-bold ${activeTab === 'gallery' ? 'text-sky-500' : ''}`}
        >
          <Image className="w-5 h-5" />
          <span className="text-[9px]">Photos</span>
        </button>

        <button
          onClick={() => setActiveTab('dev')}
          className={`flex flex-col items-center gap-1 p-1 cursor-pointer text-slate-400 font-bold ${activeTab === 'dev' ? 'text-sky-500' : ''}`}
        >
          <Code2 className="w-5 h-5 text-indigo-500" />
          <span className="text-[9px]">PHP Dev</span>
        </button>
      </nav>

    </div>
  );
}
