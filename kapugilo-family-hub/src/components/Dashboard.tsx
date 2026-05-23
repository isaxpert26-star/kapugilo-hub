import React, { useState, useEffect } from 'react';
import { FamilyMember, Post, FamilyEvent, FamilyNotification } from '../types';
import { Heart, Calendar, Users, Camera, MessageCircle, Star, Cake, Award, Bell, Clock, ChevronRight, Edit3, Save, X, Phone, User, Smile } from 'lucide-react';

interface DashboardProps {
  currentUser: FamilyMember;
  members: FamilyMember[];
  posts: Post[];
  events: FamilyEvent[];
  notifications: FamilyNotification[];
  setActiveTab: (tab: string) => void;
  onPostLike: (postId: string) => void;
  onUpdateMember: (id: string, updated: Partial<FamilyMember>) => void;
  systemSettings?: {
    familyCountOverride: string;
    postsCountOverride: string;
    eventsCountOverride: string;
    featuredEventId: string;
    customWelcomeMessage: string;
  };
}

export default function Dashboard({
  currentUser,
  members,
  posts,
  events,
  notifications,
  setActiveTab,
  onPostLike,
  onUpdateMember,
  systemSettings
}: DashboardProps) {
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  // Profile edit modal in Dashboard
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedName, setEditedName] = useState(currentUser.fullName);
  const [editedPhone, setEditedPhone] = useState(currentUser.phoneNumber);
  const [editedBday, setEditedBday] = useState(currentUser.birthday);
  const [editedGender, setEditedGender] = useState<'Male' | 'Female' | 'Other'>(currentUser.gender);
  const [editedPosition, setEditedPosition] = useState(currentUser.position);
  const [editedBio, setEditedBio] = useState(currentUser.bio || '');
  const [editedAvatar, setEditedAvatar] = useState(currentUser.avatarUrl || '');

  // Reset local state if currentUser updates
  useEffect(() => {
    setEditedName(currentUser.fullName);
    setEditedPhone(currentUser.phoneNumber);
    setEditedBday(currentUser.birthday);
    setEditedGender(currentUser.gender);
    setEditedPosition(currentUser.position);
    setEditedBio(currentUser.bio || '');
    setEditedAvatar(currentUser.avatarUrl || '');
  }, [currentUser]);

  // Find the closest event, matching the administrator's featured event ID, or fallback to the closest
  const targetEvent = events.find(e => e.id === systemSettings?.featuredEventId) || events[0];

  useEffect(() => {
    if (!targetEvent) return;

    const timer = setInterval(() => {
      const targetDate = new Date(`${targetEvent.date}T14:00:00`).getTime();
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (isNaN(distance) || distance < 0) {
        clearInterval(timer);
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setCountdown({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, [targetEvent]);

  // Get dynamic greeting based on East African Local Time hour
  const getSwahiliGreeting = () => {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'Habari za Asubuhi 🌅';
    if (hour >= 12 && hour < 16) return 'Habari za Mchana ☀️';
    if (hour >= 16 && hour < 20) return 'Habari za Jioni 🌇';
    return 'Habari za Usiku 🌙';
  };

  // Convert English months to beautiful Swahili months
  const formatSwahiliDate = (dateString: string) => {
    const dateObj = new Date(dateString);
    const day = dateObj.getDate();
    const monthsSwahili = [
      'Januari', 'Februari', 'Machi', 'Aprili', 'Mei', 'Juni',
      'Julai', 'Agosti', 'Septemba', 'Oktoba', 'Novemba', 'Desemba'
    ];
    return `${day} ${monthsSwahili[dateObj.getMonth()]}`;
  };

  const upcomingBirthdays = members
    .filter(m => m.birthday && !isNaN(new Date(m.birthday).getTime()))
    .map(m => {
      const bday = new Date(m.birthday);
      return {
        member: m,
        month: bday.getMonth() + 1,
        day: bday.getDate(),
        formatted: formatSwahiliDate(m.birthday)
      };
    }).sort((a, b) => a.month - b.month || a.day - b.day).slice(0, 3);

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateMember(currentUser.id, {
      fullName: editedName,
      phoneNumber: editedPhone,
      birthday: editedBday,
      gender: editedGender,
      position: editedPosition,
      bio: editedBio,
      avatarUrl: editedAvatar
    });
    setIsEditingProfile(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans" id="dashboard_view">
      
      {/* 1. Header greeting with colorful border and edit command option */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between bg-gradient-to-r from-white via-indigo-50/10 to-pink-50/10 p-6 rounded-3xl border-2 border-orange-100/50 shadow-md gap-6 hover:shadow-lg transition-all" id="dashboard_greeting">
        <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="relative group">
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.fullName}
              className="w-20 h-20 rounded-2xl object-cover ring-4 ring-orange-400/30 group-hover:scale-105 transition-transform duration-300"
            />
            <button 
              onClick={() => setIsEditingProfile(true)}
              className="absolute -bottom-1 -right-1 bg-gradient-to-tr from-orange-500 to-rose-500 text-white p-1.5 rounded-xl shadow-md hover:scale-110 transition-transform cursor-pointer border border-white"
              title="Hariri Taarifa Zako"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>
          </div>
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#ec4899] block mb-1">
              {getSwahiliGreeting()}
            </span>
            <h1 className="text-xl sm:text-2xl font-black text-slate-800 leading-snug">
              Karibu, {currentUser.fullName.split(' ')[0]}! 👋
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">
              Umeingia kama: <span className="text-orange-600 font-bold">{currentUser.position}</span> ({currentUser.role === 'Admin' ? 'Msimamizi Mkuu' : 'Mwanafamilia'})
            </p>
            {systemSettings?.customWelcomeMessage && (
              <div className="p-3 bg-[#fff5f2] text-xs text-orange-850 rounded-2xl font-bold mt-2.5 border border-orange-100 flex items-center gap-2 shadow-sm">
                <span className="p-1 rounded-lg bg-orange-100 text-sm">📢</span>
                <div>
                  <span className="block text-[10px] uppercase font-black tracking-wider text-orange-600 leading-none mb-0.5">Tangazo la Familia</span>
                  <span className="text-slate-700 leading-relaxed font-semibold">{systemSettings.customWelcomeMessage}</span>
                </div>
              </div>
            )}
            <div className="mt-2 text-xs">
              <button 
                onClick={() => setIsEditingProfile(true)}
                className="text-indigo-600 hover:text-indigo-800 font-black flex items-center gap-1.5 focus:outline-none bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-full border border-indigo-100"
              >
                <Edit3 className="w-3.5 h-3.5 text-indigo-500" />
                Hariri Wasifu Wangu / Badili Taarifa zangu ✏️
              </button>
            </div>
          </div>
        </div>
        
        {/* Quick stats indicators with festive, vibrant colors */}
        <div className="flex items-center gap-3 sm:gap-5 bg-gradient-to-b from-slate-50 to-orange-50/30 px-5 py-4 rounded-2xl border border-orange-100 self-center md:self-auto shadow-inner">
          <div className="text-center px-1 sm:px-3 border-r border-slate-200">
            <span className="block text-2xl font-black text-red-550 bg-gradient-to-r from-red-500 to-rose-600 bg-clip-text text-transparent">
              {systemSettings?.familyCountOverride || members.length}
            </span>
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">Ndugu</span>
          </div>
          <div className="text-center px-1 sm:px-3 border-r border-slate-200">
            <span className="block text-2xl font-black text-sky-550 bg-gradient-to-r from-sky-500 to-indigo-600 bg-clip-text text-transparent">
              {systemSettings?.postsCountOverride || posts.length}
            </span>
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">Hadithi</span>
          </div>
          <div className="text-center px-1 sm:px-3">
            <span className="block text-2xl font-black text-emerald-550 bg-gradient-to-r from-emerald-500 to-teal-600 bg-clip-text text-transparent">
              {systemSettings?.eventsCountOverride || events.length}
            </span>
            <span className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400">Matukio</span>
          </div>
        </div>
      </div>

      {/* 2. Top layout Grid: Countdown Widget & Upcoming Birthdays & Notifications */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" id="dashboard_widgets_grid">
        
        {/* Count Down Core Card (Vibrant Orange-Fuschia Event layout) */}
        {targetEvent && (
          <div className="bg-gradient-to-tr from-[#ff4e50] to-[#f9d423] text-white rounded-3xl p-6 shadow-lg flex flex-col justify-between border-b-8 border-amber-650" id="countdown_card">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className="bg-white/20 backdrop-blur-sm px-3.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider">
                  Tukio Linalofuata ⏱️
                </span>
                <Clock className="w-5 h-5 text-white/80" />
              </div>
              <span className="text-[11px] bg-red-800/30 px-2 py-0.5 rounded font-black uppercase">
                {targetEvent.type === 'Graduation' ? 'Mahafali' : targetEvent.type}
              </span>
              <h3 className="text-lg font-black leading-snug mb-1 mt-1.5 drop-shadow">{targetEvent.title}</h3>
              <p className="text-xs text-white/90 line-clamp-2 italic drop-shadow-sm">{targetEvent.description}</p>
            </div>

            {/* Timers - Swahili names for units */}
            <div className="grid grid-cols-4 gap-2 text-center my-6">
              <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md border border-white/10 shadow">
                <span className="block text-2xl font-black">{countdown.days}</span>
                <span className="text-[9px] uppercase tracking-wider text-white/80 font-bold">Siku</span>
              </div>
              <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md border border-white/10 shadow">
                <span className="block text-2xl font-black">{countdown.hours}</span>
                <span className="text-[9px] uppercase tracking-wider text-white/80 font-bold">Saa</span>
              </div>
              <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md border border-white/10 shadow">
                <span className="block text-2xl font-black">{countdown.minutes}</span>
                <span className="text-[9px] uppercase tracking-wider text-white/80 font-bold">Dakarika</span>
              </div>
              <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-md border border-white/10 shadow">
                <span className="block text-2xl font-black">{countdown.seconds}</span>
                <span className="text-[9px] uppercase tracking-wider text-white/80 font-bold">Seka</span>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('events')}
              className="w-full bg-white text-orange-600 hover:bg-orange-50 py-3 rounded-2xl text-xs font-black transition-colors cursor-pointer text-center shadow"
            >
              TAZAMA TAARIFA ZA TUKIO
            </button>
          </div>
        )}

        {/* Upcoming Birthdays widget (Sunset Yellow & Rose highlight) */}
        <div className="bg-white rounded-3xl p-6 border-2 border-amber-100 shadow-sm flex flex-col justify-between" id="birthdays_card">
          <div>
            <div className="flex items-center gap-2 mb-4 border-b border-amber-50 pb-3 justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-amber-100 p-2.5 rounded-2xl text-amber-600">
                  <Cake className="w-5 h-5 animate-bounce" />
                </div>
                <h3 className="font-extrabold text-slate-800 text-sm sm:text-base">Kuzaliwa kwa Ndugu 🎂</h3>
              </div>
              <span className="text-[10px] uppercase font-black tracking-widest text-[#ec4899] bg-pink-50 px-2 py-0.5 rounded">sherehe</span>
            </div>

            <div className="space-y-4">
              {upcomingBirthdays.map(({ member, formatted }) => (
                <div key={member.id} className="flex items-center justify-between p-2 rounded-2xl hover:bg-amber-50/20 transition-all border border-transparent hover:border-amber-100/50">
                  <div className="flex items-center gap-3">
                    <img
                      src={member.avatarUrl}
                      alt={member.fullName}
                      className="w-10 h-10 rounded-xl object-cover ring-2 ring-amber-400/20"
                    />
                    <div>
                      <h4 className="text-xs font-bold text-slate-800">{member.fullName}</h4>
                      <p className="text-[10px] text-orange-600 font-bold">{member.position}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="inline-block bg-gradient-to-r from-[#ff4e50] to-[#f9d423] text-white px-3 py-1 rounded-full text-[10px] font-black shadow-sm">
                      {formatted}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <button 
            onClick={() => setActiveTab('directory')}
            className="w-full text-center mt-3 text-xs text-amber-600 font-extrabold hover:text-amber-800 flex items-center justify-center gap-1 bg-amber-50/50 py-2 rounded-xl border border-amber-100/20"
          >
            Angalia Orodha Kamili
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Notifications Alert Board (Sky Blue & Lavender layout) */}
        <div className="bg-white rounded-3xl p-6 border-2 border-indigo-100 shadow-sm flex flex-col justify-between" id="alerts_card">
          <div>
            <div className="flex items-center gap-2 mb-4 border-b border-indigo-50 pb-3">
              <div className="bg-indigo-50 p-2.5 rounded-2xl text-indigo-500">
                <Bell className="w-5 h-5 animate-pulse" />
              </div>
              <h3 className="font-extrabold text-slate-800 text-sm sm:text-base">Arifa Mpya za Familia 📣</h3>
            </div>
            
            <div className="space-y-3.5">
              {notifications.slice(0, 3).map((notif) => {
                const isAnnouncement = notif.type === 'Announcement';
                return (
                  <div key={notif.id} className={`p-3 rounded-2xl border transition-all text-xs ${
                    isAnnouncement 
                      ? 'bg-rose-50/40 border-rose-100 text-rose-955' 
                      : 'bg-slate-50 border-slate-100 text-slate-755'
                  }`}>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-extrabold text-slate-850 flex items-center gap-1">
                        {isAnnouncement ? '🚨' : '📅'} {notif.title}
                      </span>
                      {!notif.isRead && (
                        <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping"></span>
                      )}
                    </div>
                    <p className="text-slate-500 leading-normal text-[11px] font-medium">{notif.message}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('notifications')}
            className="w-full text-center mt-3 text-xs text-indigo-600 font-black hover:text-indigo-800 flex items-center justify-center gap-1 bg-indigo-50/50 py-2 rounded-xl border border-indigo-100/20"
          >
            Fungua Sanduku la Arifa
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

      </div>

      {/* 3. Quick Action shortcuts - Colorful Grid Menu */}
      <h2 className="text-sm font-black uppercase text-slate-450 tracking-widest pt-4">Njia za Mkato za Jukwaa</h2>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4" id="dashboard_navigation_grid">
        <button
          onClick={() => setActiveTab('directory')}
          className="bg-white p-5 rounded-2xl border-2 border-rose-50 hover:border-rose-400 shadow-sm text-center hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group"
        >
          <div className="bg-rose-50 p-4 rounded-2xl text-rose-500 group-hover:bg-[#ff4e50] group-hover:text-white transition-all shadow-sm">
            <Users className="w-6 h-6" />
          </div>
          <span className="font-black text-xs text-slate-800">Orodha ya Ndugu</span>
          <p className="text-[10px] text-slate-400">Tafuta ndugu yetu/hariri</p>
        </button>

        <button
          onClick={() => setActiveTab('tree')}
          className="bg-white p-5 rounded-2xl border-2 border-emerald-50 hover:border-emerald-400 shadow-sm text-center hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group"
        >
          <div className="bg-emerald-50 p-4 rounded-2xl text-emerald-500 group-hover:bg-emerald-555 group-hover:bg-gradient-to-r group-hover:from-emerald-500 group-hover:to-teal-500 group-hover:text-white transition-all shadow-sm">
            <Star className="w-6 h-6" />
          </div>
          <span className="font-black text-xs text-slate-800">Mti wa Ukoo</span>
          <p className="text-[10px] text-slate-400">Vizazi na urithi wetu</p>
        </button>

        <button
          onClick={() => setActiveTab('chat')}
          className="bg-white p-5 rounded-2xl border-2 border-sky-50 hover:border-sky-450 shadow-sm text-center hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group"
        >
          <div className="bg-sky-50 p-4 rounded-2xl text-sky-500 group-hover:bg-sky-500 group-hover:text-white transition-all shadow-sm">
            <MessageCircle className="w-6 h-6" />
          </div>
          <span className="font-black text-xs text-slate-800">Soga za Kikundi</span>
          <p className="text-[10px] text-slate-400">Piga gumzo na ndugu zote</p>
        </button>

        <button
          onClick={() => setActiveTab('gallery')}
          className="bg-white p-5 rounded-2xl border-2 border-pink-50 hover:border-pink-400 shadow-sm text-center hover:shadow-md transition-all flex flex-col items-center justify-center gap-2 cursor-pointer group"
        >
          <div className="bg-pink-50 p-4 rounded-2xl text-pink-500 group-hover:bg-pink-500 group-hover:text-white transition-all shadow-sm">
            <Camera className="w-6 h-6" />
          </div>
          <span className="font-black text-xs text-slate-800">Kumbukumbu na Picha</span>
          <p className="text-[10px] text-slate-400">Albamu za sherehe zetu</p>
        </button>
      </div>

      {/* 4. Bottom Grid: Recent Updates and Posts (Stream) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pt-4" id="dashboard_bottom_grid">
        <div className="lg:col-span-2 space-y-4" id="recent_posts_preview">
          <div className="flex items-center justify-between border-b border-orange-100 pb-2">
            <h3 className="font-black text-slate-800 text-sm sm:text-base">Mawasiliano na Shajara za Hivi Karibuni</h3>
            <button
              onClick={() => setActiveTab('posts')}
              className="text-xs text-orange-600 hover:text-orange-850 font-black hover:underline"
            >
              Andika Hadithi +
            </button>
          </div>

          <div className="space-y-5">
            {posts.slice(0, 2).map((post) => {
              const liked = post.likes.includes(currentUser.id);
              return (
                <div key={post.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:translate-y-[-1px] transition-all space-y-4 text-xs">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.authorAvatar}
                      alt={post.authorName}
                      className="w-10 h-10 rounded-xl object-cover ring-2 ring-slate-100"
                    />
                    <div>
                      <h4 className="font-extrabold text-slate-800">{post.authorName}</h4>
                      <p className="text-[10px] text-slate-400 font-bold">
                        {formatSwahiliDate(post.createdAt)} • {new Date(post.createdAt).toLocaleTimeString(undefined, {hour: '2-digit', minute: '2-digit'})}
                      </p>
                    </div>
                  </div>

                  <p className="text-slate-650 leading-relaxed text-xs sm:text-sm">{post.content}</p>

                  {post.imageUrl && (
                    <div className="overflow-hidden rounded-2xl border border-slate-50">
                      <img
                        src={post.imageUrl}
                        alt="Story visual"
                        className="w-full max-h-72 object-cover hover:scale-[1.01] transition-transform duration-300"
                      />
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-slate-50 mt-1">
                    <button
                      onClick={() => onPostLike(post.id)}
                      className={`flex items-center gap-1.5 font-bold transition-transform cursor-pointer hover:scale-105 ${
                        liked ? 'text-rose-500' : 'text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                      <span>{post.likes.length} Kupenda (Likes)</span>
                    </button>

                    <button
                      onClick={() => setActiveTab('posts')}
                      className="flex items-center gap-1 bg-slate-50 hover:bg-slate-100/70 text-slate-600 px-3 py-1.5 rounded-xl text-[11px] font-semibold border border-slate-100"
                    >
                      <span>{post.comments.length} Maelezo / Maoni</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Swahili cultural quote box and helpful links */}
        <div className="bg-white rounded-3xl p-6 border-2 border-slate-50 shadow-sm self-start space-y-4 text-xs" id="quick_info_box">
          <h3 className="font-extrabold text-slate-805 text-sm border-b border-slate-100 pb-2">Mwongozo wa Jukwaa 💡</h3>
          
          <div className="flex gap-3">
            <div className="bg-amber-50 text-amber-500 p-2.5 rounded-2xl self-start">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-700 mb-0.5">Imeboreshwa kwa Simu</h4>
              <p className="text-slate-500 select-all font-medium">
                Sakinisha kwa urahisi kwenye simu janja yoyote. Mtandao huu ni wepesi na unakaa vizuri kwenye kioo cha simu yako!
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="bg-emerald-50 text-emerald-500 p-2.5 rounded-2xl self-start">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <h4 className="font-extrabold text-slate-700 mb-0.5 font-sans">MySQL/PHP & cPanel Backup</h4>
              <p className="text-slate-500">
                Kipe na kihifadhi kwenye shared hosting yako kwa sekunde chache. Bofya kitufe cha <strong>PHP Dev Center</strong> kupata faili zote.
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-tr from-orange-400/10 via-rose-500/10 to-amber-500/10 p-4 rounded-3xl border border-orange-200/50 text-center shadow-inner">
            <span className="block italic text-rose-700 font-extrabold mb-1 bg-gradient-to-r from-rose-600 to-orange-600 bg-clip-text text-transparent">&quot;Umoja ni Nguvu, Utengano ni Udhaifu&quot;</span>
            <span className="text-[10px] text-orange-500 font-black tracking-wider uppercase">— Methali ya Kiswahili</span>
          </div>
        </div>
      </div>

      {/* Brand-new dynamic Profile Editor modal directly inside dashboard */}
      {isEditingProfile && (
        <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-lg w-full rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in duration-200">
            <div className="bg-gradient-to-r from-orange-500 via-rose-550 to-pink-500 p-5 text-white flex justify-between items-center text-xs">
              <div className="flex items-center gap-2">
                <span className="p-1 rounded-lg bg-white/20 text-lg">✏️</span>
                <div>
                  <h3 className="font-black text-base leading-none">Hariri Taarifa Zako</h3>
                  <p className="text-[10px] text-white/80 mt-1 font-semibold">Upo kwenye akaunti ya: {currentUser.fullName}</p>
                </div>
              </div>
              <button onClick={() => setIsEditingProfile(false)} className="text-white text-lg font-black hover:scale-110 p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdateProfile} className="p-6 space-y-4 text-xs" id="dashboard_edit_profile_form">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Majina Kamili ya Familia</label>
                <div className="relative">
                  <User className="absolute left-3 top-2.5 w-4 h-4 text-orange-400" />
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none font-bold"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Namba ya Simu ya Kijamii</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-4 h-4 text-orange-400" />
                    <input
                      type="text"
                      value={editedPhone}
                      onChange={(e) => setEditedPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-550 outline-none"
                      required
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Tarehe ya Kuzaliwa</label>
                  <input
                    type="date"
                    value={editedBday}
                    onChange={(e) => setEditedBday(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-550 outline-none"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Jinsia</label>
                  <select
                    value={editedGender}
                    onChange={(e) => setEditedGender(e.target.value as any)}
                    className="w-full p-2 border border-slate-200 rounded-xl bg-white font-bold focus:ring-2 focus:ring-orange-500 outline-none"
                  >
                    <option value="Male">Mwanaume</option>
                    <option value="Female">Mwanamke</option>
                    <option value="Other">Nyingine</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Nafasi / Uhusiano</label>
                  <input
                    type="text"
                    value={editedPosition}
                    onChange={(e) => setEditedPosition(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl font-bold focus:ring-2 focus:ring-orange-550 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-705 mb-1">Pakia Picha ya Wasifu (Avatar File)</label>
                <div className="relative">
                  <input
                    type="file"
                    id="dashboard-avatar-file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setEditedAvatar(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                  {!editedAvatar ? (
                    <label
                      htmlFor="dashboard-avatar-file"
                      className="flex items-center justify-between w-full text-xs px-3 py-2 border-2 border-dashed border-slate-200 rounded-xl font-semibold text-slate-500 cursor-pointer hover:bg-orange-50/10 transition-colors"
                    >
                      <span>Chagua picha ya wasifu kutoka faili zako...</span>
                      <Camera className="w-4 h-4 text-orange-500" />
                    </label>
                  ) : (
                    <div className="flex items-center justify-between p-1.5 border border-orange-100 rounded-xl bg-orange-50/10">
                      <div className="flex items-center gap-1.5 overflow-hidden">
                        <img
                          src={editedAvatar}
                          alt="Dashboard preview avatar"
                          className="w-8 h-8 roundedobject-cover rounded-lg"
                        />
                        <span className="text-[10px] text-emerald-600 font-bold truncate">Tayari imepakiwa! ✅</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setEditedAvatar('')}
                        className="text-[10px] text-rose-500 hover:text-rose-700 font-black pr-1"
                      >
                        Ondoa picha ❌
                      </button>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Wasifu Mfupi na Mambo unayopenda</label>
                <textarea
                  value={editedBio}
                  onChange={(e) => setEditedBio(e.target.value)}
                  placeholder="Kuhusu wewe, elimu, kazi au nukuu unayoipenda..."
                  rows={3}
                  className="w-full p-2 border border-slate-200 rounded-xl font-medium focus:ring-2 focus:ring-orange-550 outline-none text-slate-700"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsEditingProfile(false)}
                  className="bg-slate-50 border border-slate-200 hover:bg-slate-100/80 text-slate-600 px-4 py-2 rounded-xl font-bold cursor-pointer transition-colors"
                >
                  Ghairi (Funga)
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 via-rose-500 to-pink-500 text-white px-5 py-2 rounded-xl font-black shadow-md shadow-orange-500/10 cursor-pointer flex items-center gap-1.5 hover:opacity-95 transition-all"
                >
                  <Save className="w-4 h-4" />
                  HIFADHI TAARIFA ZANGU
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
