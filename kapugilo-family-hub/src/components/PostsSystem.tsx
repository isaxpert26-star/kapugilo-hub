import React, { useState } from 'react';
import { FamilyMember, Post, Comment } from '../types';
import { Heart, MessageSquare, Send, Image, Trash2, Megaphone, Bookmark, ShieldAlert, Award, Calendar, Sparkles } from 'lucide-react';

interface PostsSystemProps {
  currentUser: FamilyMember;
  posts: Post[];
  onAddPost: (content: string, imageUrl?: string, category?: any) => void;
  onPostLike: (postId: string) => void;
  onAddComment: (postId: string, content: string) => void;
  onDeletePost?: (postId: string) => void;
}

export default function PostsSystem({
  currentUser,
  posts,
  onAddPost,
  onPostLike,
  onAddComment,
  onDeletePost
}: PostsSystemProps) {
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostImage, setNewPostImage] = useState('');
  const [postCategory, setPostCategory] = useState<'update' | 'announcement' | 'memory' | 'milestone'>('update');
  const [commentInputs, setCommentInputs] = useState<{ [postId: string]: string }>({});

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    onAddPost(newPostContent, newPostImage || undefined, postCategory);
    setNewPostContent('');
    setNewPostImage('');
    setPostCategory('update');
  };

  const handleCommentSubmit = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    const commentText = commentInputs[postId];
    if (!commentText || !commentText.trim()) return;

    onAddComment(postId, commentText);
    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const handleCommentChange = (postId: string, value: string) => {
    setCommentInputs({ ...commentInputs, [postId]: value });
  };

  // Swahili categories and beautiful colors
  const swahiliCategoryNames = {
    update: 'Taarifa ya Kawaida 📋',
    announcement: 'Tangazo la Haraka 🚨',
    memory: 'Kumbukumbu Yetu ✨',
    milestone: 'Ushindi / Mafanikio 🎓'
  };

  const categoryBadges = {
    announcement: 'bg-rose-50 text-rose-600 border-rose-100',
    update: 'bg-sky-50 text-sky-600 border-sky-100',
    memory: 'bg-pink-50 text-pink-600 border-pink-100',
    milestone: 'bg-amber-50 text-amber-600 border-amber-205'
  };

  const formatSwahiliDate = (dateString: string) => {
    if (!dateString) return 'Haijawekwa';
    const dateObj = new Date(dateString);
    if (isNaN(dateObj.getTime())) return dateString; // Fallback
    const day = dateObj.getDate();
    const monthsSwahili = [
      'Januari', 'Februari', 'Machi', 'Aprili', 'Mei', 'Juni',
      'Julai', 'Agosti', 'Septemba', 'Oktoba', 'Novemba', 'Desemba'
    ];
    return `${day} ${monthsSwahili[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans space-y-6" id="posts_page">
      
      {/* 1. Header label */}
      <div className="border-b border-orange-100 pb-4">
        <h2 className="text-2xl font-black text-slate-800">Shajara ya Familia & Matangazo 📣</h2>
        <p className="text-xs text-slate-500">Shiriki taarifa, kumbukumbu za kihistoria, picha, mafanikio na matangazo muhimu kwenye ukuta salama wa ukoo wetu.</p>
      </div>

      {/* 2. Write Post Card */}
      <div className="bg-white p-6 rounded-3xl border-2 border-orange-100/30 shadow-sm space-y-4" id="write_post_panel">
        <div className="flex items-center gap-3">
          <img
            src={currentUser.avatarUrl}
            alt={currentUser.fullName}
            className="w-11 h-11 rounded-xl object-cover ring-2 ring-orange-100"
          />
          <div>
            <span className="font-extrabold text-slate-800 text-xs sm:text-sm block">Sema neno, {currentUser.fullName.split(' ')[0]}! ✍️</span>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Shiriki na wanafamilia ya Kapugilo</span>
          </div>
        </div>

        <form onSubmit={handlePostSubmit} className="space-y-4">
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder={`Kuna habari gani mpya ${currentUser.fullName.split(' ')[0]}? Andika tangazo, kumbukumbu, pongezi au salamu hapa...`}
            className="w-full border-2 border-slate-100 rounded-2xl p-3 text-xs focus:outline-none focus:ring-2 focus:ring-orange-500 text-slate-750 font-medium"
            rows={3}
            required
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="post_field_additions">
            <div>
              <label className="block text-[10px] uppercase font-black text-slate-405 mb-1">Aina ya Habari / Kikundi</label>
              <select
                value={postCategory}
                onChange={(e: any) => setPostCategory(e.target.value)}
                className="w-full text-xs p-2.5 border-2 border-slate-50 rounded-xl bg-white font-bold"
              >
                <option value="update">📋 Taarifa ya Kawaida ya Familia</option>
                <option value="announcement">🚨 Tangazo Limara la Familia</option>
                <option value="memory">✨ Kumbukumbu / Historia ya Kale</option>
                <option value="milestone">🎓 Mahafali / Ushindi / Mafanikio</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] uppercase font-black text-slate-405 mb-1">Pakia Picha Toka Kifaa Chako (Sio Lazima)</label>
              <div className="relative">
                <input
                  type="file"
                  id="post-image-file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onloadend = () => {
                        setNewPostImage(reader.result as string);
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                  className="hidden"
                />
                {!newPostImage ? (
                  <label
                    htmlFor="post-image-file"
                    className="flex items-center gap-2 w-full text-xs px-3 py-2.5 border-2 border-dashed border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 font-semibold text-slate-500 cursor-pointer hover:bg-orange-50/20 hover:border-orange-200 transition-all"
                  >
                    <Image className="w-4 h-4 text-orange-500" />
                    <span>Bofya kuchagua picha kutoka kwenye faili zako 📁</span>
                  </label>
                ) : (
                  <div className="flex items-center justify-between p-2 border-2 border-orange-100 rounded-xl bg-orange-50/10">
                    <div className="flex items-center gap-2 overflow-hidden">
                      <img
                        src={newPostImage}
                        alt="Preview"
                        className="w-8 h-8 rounded-lg object-cover ring-1 ring-orange-200"
                      />
                      <span className="text-[10px] text-emerald-600 font-extrabold truncate">Picha Imeandaliwa kikamilifu! ✅</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNewPostImage('')}
                      className="text-xs text-rose-500 hover:text-rose-705 font-black px-2 py-1 rounded-lg hover:bg-rose-50 transition-colors"
                    >
                      Futa Picha ❌
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2 border-t border-slate-50">
            <button
              type="submit"
              className="bg-gradient-to-r from-orange-500 to-rose-500 text-white font-black text-xs px-6 py-2.5 rounded-2xl cursor-pointer shadow-md shadow-orange-500/10 hover:opacity-95 transition-all"
            >
              Shiriki Kwenye Ukuta (Post) ✨
            </button>
          </div>
        </form>
      </div>

      {/* 3. Stream Display List */}
      <div className="space-y-6" id="posts_stream_container">
        {posts.map((post) => {
          const liked = post.likes.includes(currentUser.id);
          const localizedCategory = swahiliCategoryNames[post.category as 'update'] || swahiliCategoryNames.update;
          return (
            <div key={post.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4 text-xs hover:shadow transition-all">
              
              {/* Post Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    className="w-11 h-11 rounded-xl object-cover ring-2 ring-slate-100"
                  />
                  <div>
                    <h3 className="font-extrabold text-[#1c2f42] text-sm flex items-center gap-1.5 leading-none">
                      {post.authorName}
                    </h3>
                    <p className="text-[10px] text-slate-400 font-bold mt-1.5">
                      {formatSwahiliDate(post.createdAt)} • {new Date(post.createdAt).toLocaleTimeString(undefined, {hour: '2-digit', minute: '2-digit'})}
                    </p>
                  </div>
                </div>

                {post.category && (
                  <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border tracking-wider shadow-sm ${categoryBadges[post.category as 'update']}`}>
                    {localizedCategory}
                  </span>
                )}
              </div>

              {/* Content text */}
              <p className="text-[#3b516b] text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-medium">
                {post.content}
              </p>

              {/* Attached Visual */}
              {post.imageUrl && (
                <div className="overflow-hidden rounded-2xl border border-slate-100/50">
                  <img
                    src={post.imageUrl}
                    alt="Post media thumbnail"
                    className="w-full max-h-[420px] object-cover hover:scale-[1.01] transition-transform duration-300"
                  />
                </div>
              )}

              {/* Like / Comment Interaction count row */}
              <div className="flex items-center justify-between border-y border-slate-50 py-3 my-2">
                <button
                  onClick={() => onPostLike(post.id)}
                  className={`flex items-center gap-1.5 font-bold transition-transform cursor-pointer hover:scale-105 ${
                    liked ? 'text-rose-500 font-extrabold' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
                  <span>Wapendao {post.likes.length} (Likes)</span>
                </button>

                <div className="flex items-center gap-2">
                  <span className="text-slate-400 font-black">{post.comments.length} maoni</span>

                  {(currentUser.role === 'Admin' || currentUser.id === post.authorId) && onDeletePost && (
                    <button
                      onClick={() => onDeletePost(post.id)}
                      className="text-red-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all cursor-pointer border border-transparent hover:border-red-100"
                      title="Futa taarifa hii"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Comments List section */}
              {post.comments.length > 0 && (
                <div className="space-y-3 bg-[#fffbf9]/60 p-4 rounded-2xl border border-orange-100/20">
                  <h4 className="text-[10px] uppercase tracking-widest text-slate-400 font-black mb-1">Maoni ya Wanafamilia:</h4>
                  {post.comments.map((comm) => (
                    <div key={comm.id} className="flex gap-2.5 text-xs">
                      <img
                        src={comm.authorAvatar}
                        alt={comm.authorName}
                        className="w-8 h-8 rounded-lg object-cover flex-shrink-0 mt-0.5"
                      />
                      <div className="bg-white p-3 rounded-2xl border border-slate-100 flex-1 leading-relaxed">
                        <div className="flex justify-between items-center mb-1">
                          <span className="font-extrabold text-slate-800 text-[11px]">{comm.authorName}</span>
                          <span className="text-[9px] text-slate-400 font-semibold">
                            {formatSwahiliDate(comm.createdAt)}
                          </span>
                        </div>
                        <p className="text-[#3b4b5e] text-xs font-semibold">{comm.content}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Add Comment input form */}
              <form onSubmit={(e) => handleCommentSubmit(post.id, e)} className="flex items-center gap-2 pt-2">
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.fullName}
                  className="w-8 h-8 rounded-md object-cover flex-shrink-0"
                />
                <input
                  type="text"
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => handleCommentChange(post.id, e.target.value)}
                  placeholder="Andika maoni yako ya heri hapa..."
                  className="flex-1 bg-slate-50 border border-slate-200 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent rounded-xl px-4 py-2 text-xs text-slate-750 font-semibold"
                  required
                />
                <button
                  type="submit"
                  className="p-2.5 bg-gradient-to-r from-orange-400 to-rose-500 hover:opacity-95 rounded-xl text-white font-bold text-xs shadow-sm cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

            </div>
          );
        })}

        {posts.length === 0 && (
          <div className="bg-white p-16 hover:shadow border-2 border-dashed border-orange-100 text-center rounded-3xl">
            <Sparkles className="w-8 h-8 text-orange-400 mx-auto mb-2 animate-bounce" />
            <p className="text-slate-450 font-bold text-xs">Hakuna habari zilizoshirikishwa bado. Kuwa wa kwanza kuandika mwanzo!</p>
          </div>
        )}
      </div>

    </div>
  );
}
