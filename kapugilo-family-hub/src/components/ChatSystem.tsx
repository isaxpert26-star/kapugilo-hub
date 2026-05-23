import React, { useState, useEffect, useRef } from 'react';
import { FamilyMember, Message } from '../types';
import { MessageSquare, Send, Heart, Smile, CheckCheck, Circle, Image, ArrowLeft, Shield, Sparkles } from 'lucide-react';

interface ChatSystemProps {
  currentUser: FamilyMember;
  members: FamilyMember[];
  messages: Message[];
  onSendMessage: (receiverId: 'group' | string, content: string, mediaUrl?: string) => void;
}

export default function ChatSystem({
  currentUser,
  members,
  messages,
  onSendMessage
}: ChatSystemProps) {
  const [selectedChat, setSelectedChat] = useState<'group' | string>('group');
  const [messageText, setMessageText] = useState('');
  const [mediaUrl, setMediaUrl] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showDirectMobileSelector, setShowDirectMobileSelector] = useState(false); // Mobile toggle

  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom
  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, selectedChat]);

  // Recipient details translated
  const currentRecipient = selectedChat === 'group' 
    ? { fullName: 'Soga ya Kikundi cha Familia (Kapugilo)', avatarUrl: null, bio: 'Mjadala mkuu wa kikundi cha familia yetu nzima.' }
    : members.find(m => m.id === selectedChat);

  // Filter messages
  const chatMessages = messages.filter(msg => {
    if (selectedChat === 'group') {
      return msg.receiverId === 'group';
    } else {
      return (msg.senderId === currentUser.id && msg.receiverId === selectedChat) ||
             (msg.senderId === selectedChat && msg.receiverId === currentUser.id);
    }
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim() && !mediaUrl.trim()) return;

    onSendMessage(selectedChat, messageText, mediaUrl || undefined);
    setMessageText('');
    setMediaUrl('');
    setShowEmojiPicker(false);

    // Simulate smart Swahili-speaking AI family chatbot responses!
    setTimeout(() => {
      const answers = [
        "Safi sana! Daima tuendelee kushikamana kwa upendo. ❤️✨",
        "Nakubaliana na hili kabisa! Wazo zuri sana. 👍🏽",
        "Ah mambo safi! Napenda sana kusoma hizi habari zetu.",
        "Hii ni habari njema sana kwa familia yetu ya Kapugilo! 🌟",
        "Hahaha, hii imenivunja mbavu kabisa, asante kwa kuleta kicheko!",
        "Vizuri sana ndugu! Tuendelee kuwasiliana na kupeana habari kila mara. ☕️"
      ];
      const randomAnswer = answers[Math.floor(Math.random() * answers.length)];
      
      const otherMembers = members.filter(m => m.id !== currentUser.id && m.generation >= 1);
      if (otherMembers.length > 0) {
        const randomMember = otherMembers[Math.floor(Math.random() * otherMembers.length)];
        
        const replyReceiver = selectedChat === 'group' ? 'group' : currentUser.id;
        const replySender = selectedChat === 'group' ? randomMember.id : selectedChat;

        onSendMessage(replySender, `[Ujumbe wa Simulizi kutoka kwa ${randomMember.fullName.split(' ')[0]}]: ${randomAnswer}`);
      }
    }, 2200);
  };

  const addEmoji = (emoji: string) => {
    setMessageText(prev => prev + emoji);
  };

  const emojis = ['❤️', '👍', '😊', '🎉', '🌟', '🙏', '😂', '🍰', '🔥', '📍', '🎓', '📣'];

  const getSenderDetails = (senderId: string) => {
    const found = members.find(m => m.id === senderId);
    return found ? { name: found.fullName.split(' ')[0], avatar: found.avatarUrl } : { name: 'Mwanafamilia', avatar: '' };
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 font-sans h-[calc(100vh-140px)] min-h-[500px]" id="chat_panel_page">
      <div className="bg-white rounded-3xl border-2 border-orange-100/30 shadow-sm h-full flex overflow-hidden">
        
        {/* Left column: Direct Member + Group selections */}
        <div className={`w-full md:w-80 border-r border-slate-100 flex flex-col justify-between ${showDirectMobileSelector ? 'hidden' : 'block md:block'}`} id="chat_sidebar">
          <div>
            <div className="p-4 bg-gradient-to-r from-orange-50/10 to-indigo-50/10 border-b border-orange-105">
              <h3 className="font-black text-slate-800 text-sm">Njia za Soga za Kapugilo</h3>
              <p className="text-[10px] text-slate-400 font-extrabold uppercase tracking-wider mt-0.5">Vikundi & Soga za Faragha</p>
            </div>

            <div className="p-2 space-y-1.5 overflow-y-auto max-h-[calc(100vh-250px)]">
              {/* Group Chat selection row */}
              <button
                onClick={() => { setSelectedChat('group'); setShowDirectMobileSelector(true); }}
                className={`w-full flex items-center justify-between p-3 rounded-2xl transition-all ${
                  selectedChat === 'group' 
                    ? 'bg-gradient-to-r from-sky-50 to-indigo-50 text-indigo-700 font-black border border-indigo-100/50' 
                    : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center font-bold relative animate-pulse shadow-sm">
                    👥
                  </div>
                  <div className="text-left font-black text-xs">
                    <span className="block">Kikundi Kuu cha Ukoo</span>
                    <span className="text-[9px] text-indigo-405 font-bold font-mono">Ndugu wote • {members.length} wapo</span>
                  </div>
                </div>
                <div className="w-3 h-3 rounded-full bg-emerald-500 shadow border border-white"></div>
              </button>

              <div className="px-3 py-2 pt-4 text-[10px] uppercase font-black tracking-widest text-[#ec4899]">
                Mazungumzo ya Faragha (DM)
              </div>

              {/* Individual DMs */}
              {members.filter(m => m.id !== currentUser.id).map((member) => (
                <button
                  key={member.id}
                  onClick={() => { setSelectedChat(member.id); setShowDirectMobileSelector(true); }}
                  className={`w-full flex items-center gap-3 p-2.5 rounded-2xl transition-all text-xs border ${
                    selectedChat === member.id 
                      ? 'bg-orange-50/80 border-orange-200 text-orange-700 font-black' 
                      : 'hover:bg-slate-50 text-slate-700 border-transparent'
                  }`}
                >
                  <img
                    src={member.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                    alt={member.fullName}
                    className="w-9 h-9 rounded-xl object-cover ring-2 ring-orange-100/50"
                  />
                  <div className="text-left">
                    <span className="block font-black leading-tight text-slate-800">{member.fullName}</span>
                    <span className="text-[10px] text-orange-600 font-bold">{member.position}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center gap-2 text-xs">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></div>
            <span className="font-extrabold text-slate-500 flex items-center gap-1">
              <span>Umeunganishwa sasa</span>
              <span className="text-[10px] text-[#ec4899]">Live ●</span>
            </span>
          </div>
        </div>

        {/* Right column: Active Chat Display Box */}
        <div className={`flex-1 flex flex-col justify-between bg-slate-50/55 ${!showDirectMobileSelector ? 'hidden md:flex' : 'flex'}`} id="active_chat_box">
          
          {/* Active Chat Header */}
          <div className="bg-white p-4 border-b border-orange-100 flex items-center justify-between text-xs sticky top-0 z-10 shadow-sm" id="chat_hdr">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowDirectMobileSelector(false)}
                className="md:hidden text-slate-400 hover:text-slate-600 p-2 bg-slate-100 rounded-xl"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              
              {currentRecipient?.avatarUrl ? (
                <img
                  src={currentRecipient.avatarUrl}
                  alt={currentRecipient.fullName}
                  className="w-10 h-10 rounded-xl object-cover ring-2 ring-orange-200/50"
                />
              ) : (
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-400 to-[#ec4899] text-white flex items-center justify-center font-black text-sm uppercase shadow">
                  UKOO
                </div>
              )}
              <div>
                <h4 className="font-black text-slate-800 text-xs sm:text-sm leading-tight">{currentRecipient?.fullName}</h4>
                <p className="text-[10px] text-slate-400 font-bold">{currentRecipient?.bio || 'Mstari salama wa mazungumzo ya familia.'}</p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1.5 rounded-xl font-black uppercase tracking-wider">
              <Shield className="w-3.5 h-3.5" />
              <span>Salama Kabisa 🔒</span>
            </div>
          </div>

          {/* Active Chats scroll stream list */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 max-h-[calc(100vh-320px)] bg-gradient-to-b from-[#fdfcfb] to-white" id="messages_scroller">
            {chatMessages.map((msg) => {
              const belongsToUser = msg.senderId === currentUser.id;
              const sender = getSenderDetails(msg.senderId);
              const isAutoReply = msg.content.includes('[Ujumbe wa Simulizi') || msg.content.startsWith('[Auto');

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col max-w-[80%] ${belongsToUser ? 'self-end items-end' : 'self-start items-start'} relative gap-1`}
                  style={{ marginLeft: belongsToUser ? 'auto' : '0', marginRight: belongsToUser ? '0' : 'auto' }}
                >
                  <div className="flex items-center gap-1.5 mb-0.5 text-[10px] font-bold text-slate-400">
                    {!belongsToUser && <span className="text-[#1a2e40] font-black">{sender.name}</span>}
                    <span>
                      {new Date(msg.createdAt).toLocaleTimeString(undefined, {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </span>
                  </div>

                  <div className={`p-3.5 rounded-2xl shadow-sm text-xs select-text border ${
                    belongsToUser 
                      ? 'bg-gradient-to-tr from-orange-500 to-rose-500 text-white border-orange-450/30 rounded-tr-none' 
                      : isAutoReply 
                        ? 'bg-indigo-50/80 text-indigo-900 border-indigo-100 rounded-tl-none font-semibold italic'
                        : 'bg-white text-slate-750 border-slate-100 rounded-tl-none font-semibold'
                  }`}>
                    <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                    
                    {msg.mediaUrl && (
                      <img
                        src={msg.mediaUrl}
                        alt="Picha iliyoambatishwa"
                        className="w-full max-h-56 mt-2 rounded-xl object-cover hover:scale-[1.01] transition-all border border-slate-100"
                      />
                    )}
                  </div>
                </div>
              );
            })}

            {chatMessages.length === 0 && (
              <div className="text-center py-16 flex flex-col items-center justify-center">
                <Sparkles className="w-8 h-8 text-orange-400 mb-2 animate-bounce" />
                <p className="text-slate-400 text-xs italic font-semibold">Hakuna mazungumzo bado hapa. Wasalimie ndugu kwa kusema Jambo! 👋🐾</p>
              </div>
            )}
            
            <div ref={endOfMessagesRef} />
          </div>

          {/* Messaging Drafting Form Inputs */}
          <div className="bg-white p-4 border-t border-slate-100 space-y-2 relative" id="drafting_field">
            
            {showEmojiPicker && (
              <div className="absolute bottom-16 left-4 bg-white border border-slate-200 p-3 rounded-2xl shadow-xl z-20 flex gap-2 animate-fade-in">
                {emojis.map(e => (
                  <button
                    key={e}
                    onClick={() => addEmoji(e)}
                    type="button"
                    className="text-base hover:scale-125 transition-transform p-0.5 cursor-pointer font-sans"
                  >
                    {e}
                  </button>
                ))}
              </div>
            )}

            <form onSubmit={handleSend} className="flex gap-2 items-center" id="chat_submit_form">
              <button
                type="button"
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="p-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-slate-500"
                title="Weka emoji"
              >
                <Smile className="w-4.5 h-4.5 text-orange-400" />
              </button>

              <input
                type="text"
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Andika ujumbe wako wa upendo hapa..."
                className="flex-1 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 rounded-xl px-4 py-2.5 text-xs text-slate-750 font-bold"
                required={!mediaUrl}
              />

              <button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-rose-500 hover:opacity-95 text-white p-3 rounded-xl text-xs font-bold transition-transform cursor-pointer shadow-md shadow-orange-500/10 h-10"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>

            <div className="flex gap-2.5 items-center text-[10px] pt-1.5 border-t border-slate-50 mt-1">
              <span className="text-orange-600 font-black uppercase flex items-center gap-1">
                <Image className="w-3.5 h-3.5 text-orange-500 animate-pulse" />
                <span>Ambatisha Picha:</span>
              </span>
              <input
                type="file"
                id="chat-media-file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setMediaUrl(reader.result as string);
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="hidden"
              />
              {!mediaUrl ? (
                <label
                  htmlFor="chat-media-file"
                  className="text-slate-500 font-extrabold hover:text-orange-600 cursor-pointer bg-slate-50 border border-slate-200/60 px-2.5 py-1 rounded-lg transition-colors"
                >
                  Bofya kuchagua picha kutoka kifaa chako 📁
                </label>
              ) : (
                <div className="flex items-center gap-2 bg-orange-50/40 p-1 px-2 border border-orange-100 rounded-xl max-w-full">
                  <img
                    src={mediaUrl}
                    alt="Chat thumb"
                    className="w-5 h-5 rounded object-cover"
                  />
                  <span className="text-[9px] text-emerald-600 font-black truncate max-w-[120px]">Picha imeambatanishwa vizuri!</span>
                  <button
                    type="button"
                    onClick={() => setMediaUrl('')}
                    className="text-[9px] text-rose-500 hover:text-rose-700 font-black ml-1.5"
                  >
                    Ondoa [X]
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
