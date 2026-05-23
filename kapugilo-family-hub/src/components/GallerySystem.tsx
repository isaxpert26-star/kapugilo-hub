import React, { useState } from 'react';
import { FamilyMember, Album, GalleryMedia } from '../types';
import { Camera, FolderPlus, Grid, Image, Plus, FolderOpen, Maximize2, Trash2, ArrowLeft, X, Sparkles, Folder } from 'lucide-react';

interface GallerySystemProps {
  currentUser: FamilyMember;
  albums: Album[];
  media: GalleryMedia[];
  onAddAlbum: (title: string, description: string, category: any, coverUrl?: string) => void;
  onAddMedia: (albumId: string, title: string, url: string, type: 'photo' | 'video') => void;
}

export default function GallerySystem({
  currentUser,
  albums,
  media,
  onAddAlbum,
  onAddMedia
}: GallerySystemProps) {
  const [activeAlbumId, setActiveAlbumId] = useState<string | null>(null);
  const [selectedMedia, setSelectedMedia] = useState<GalleryMedia | null>(null);

  // Adding state
  const [isAddingAlbum, setIsAddingAlbum] = useState(false);
  const [newAlbumTitle, setNewAlbumTitle] = useState('');
  const [newAlbumDesc, setNewAlbumDesc] = useState('');
  const [newAlbumCat, setNewAlbumCat] = useState<'Weddings' | 'Birthdays' | 'Meetings' | 'Graduations' | 'Condolences' | 'General'>('General');
  const [newAlbumCover, setNewAlbumCover] = useState('');

  const [isAddingMedia, setIsAddingMedia] = useState(false);
  const [newMediaTitle, setNewMediaTitle] = useState('');
  const [newMediaUrl, setNewMediaUrl] = useState('');
  const [newMediaType, setNewMediaType] = useState<'photo' | 'video'>('photo');

  const swahiliCategories = {
    General: 'Kawaida (General) 📁',
    Meetings: 'Mikutano ya Ukoo 👥',
    Weddings: 'Harusi & Sherehe 💑',
    Birthdays: 'Kuzaliwa (Birthdays) 🎂',
    Graduations: 'Mahafali (Graduations) 🎓',
    Condolences: 'Siku za Majonzi/Rambirambi 🙏'
  };

  const handleCreateAlbum = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlbumTitle || !newAlbumDesc) return;

    onAddAlbum(
      newAlbumTitle,
      newAlbumDesc,
      newAlbumCat,
      newAlbumCover || 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800&auto=format&fit=crop&q=80'
    );

    setNewAlbumTitle('');
    setNewAlbumDesc('');
    setNewAlbumCover('');
    setIsAddingAlbum(false);
  };

  const handleAddMediaSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeAlbumId || !newMediaUrl) return;

    onAddMedia(activeAlbumId, newMediaTitle || 'Picha ya Familia', newMediaUrl, newMediaType);
    
    setNewMediaTitle('');
    setNewMediaUrl('');
    setNewMediaType('photo');
    setIsAddingMedia(false);
  };

  const currentMedia = media.filter(m => m.albumId === activeAlbumId);
  const activeAlbum = albums.find(a => a.id === activeAlbumId);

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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 font-sans space-y-6" id="gallery_page">
      
      {/* 1. Header label */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-orange-100 pb-4">
        <div>
          <h2 className="text-2xl font-black text-slate-800">Albamu za Picha za Familia 🖼️</h2>
          <p className="text-xs text-slate-500">Kumbukumbu na matukio ya picha za harusi, sherehe za kuzaliwa, mahafali na mikutano yetu ya pamoja ya kihistoria.</p>
        </div>

        <div className="flex items-center gap-2">
          {activeAlbumId ? (
            <button
              onClick={() => setActiveAlbumId(null)}
              className="bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2 rounded-xl text-xs font-black hover:bg-slate-100 cursor-pointer inline-flex items-center gap-1.5 transition-all"
            >
              <ArrowLeft className="w-4 h-4 text-orange-500" />
              Rudi Kwenye Albamu
            </button>
          ) : (
            <button
              onClick={() => setIsAddingAlbum(true)}
              className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-5 py-2.5 rounded-xl text-xs font-black tracking-wide shadow-md shadow-orange-500/10 hover:opacity-95 cursor-pointer inline-flex items-center gap-1.5 transition-all"
            >
              <FolderPlus className="w-4 h-4" />
              Tengeneza Albamu
            </button>
          )}

          {activeAlbumId && (
            <button
              onClick={() => setIsAddingMedia(true)}
              className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-5 py-2.5 rounded-xl text-xs font-black shadow-md shadow-orange-500/10 hover:opacity-95 cursor-pointer inline-flex items-center gap-1.5 transition-all"
            >
              <Plus className="w-4 h-4" />
              Ongeza Picha Albamuni ➕
            </button>
          )}
        </div>
      </div>

      {/* 2. Main Albums Matrix view */}
      {!activeAlbumId ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-200" id="albums_matrix_grid">
          {albums.map((album) => {
            const albumMediaCount = media.filter(m => m.albumId === album.id).length;
            const categoryLabel = swahiliCategories[album.category as 'General'] || album.category;
            return (
              <div
                key={album.id}
                onClick={() => setActiveAlbumId(album.id)}
                className="bg-white rounded-3xl border-2 border-slate-50 hover:border-orange-100 shadow-sm overflow-hidden hover:shadow-md hover:translate-y-[-1px] transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  <img
                    src={album.coverUrl}
                    alt={album.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[9px] font-black text-rose-600 uppercase tracking-wider shadow">
                    {categoryLabel}
                  </div>
                </div>

                <div className="p-5 space-y-2">
                  <h3 className="font-extrabold text-[#1c2e40] text-sm sm:text-base leading-tight">
                    {album.title}
                  </h3>
                  <p className="text-slate-500 text-xs leading-relaxed line-clamp-2 h-8 font-medium">
                    {album.description}
                  </p>
                </div>

                <div className="bg-slate-50/70 p-4 border-t border-slate-100/50 flex justify-between items-center text-xs font-bold text-slate-400">
                  <span className="flex items-center gap-1.5 text-[10px] text-orange-600 font-black">
                    <FolderOpen className="w-3.5 h-3.5 text-orange-500" />
                    Fungua Albamu
                  </span>
                  <span className="bg-orange-100/60 text-orange-700 px-2 py-0.5 rounded-lg text-[10px] font-black">{albumMediaCount} Picha</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* 3. Photos Grid inside target album */
        <div className="space-y-6 animate-in zoom-in-95 duration-200" id="album_photos_interior">
          <div className="bg-amber-50/30 p-5 rounded-3xl border border-amber-200/50 space-y-1.5">
            <span className="text-[10px] bg-amber-100 text-amber-700 px-3 py-1 rounded-full font-black uppercase tracking-wider">
              {swahiliCategories[activeAlbum?.category as 'General'] || activeAlbum?.category} • Kundi
            </span>
            <h3 className="text-lg font-black text-[#112335]">{activeAlbum?.title}</h3>
            <p className="text-slate-500 text-xs font-semibold">{activeAlbum?.description}</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="photos_matrix_gallery">
            {currentMedia.map((m) => (
              <div
                key={m.id}
                onClick={() => setSelectedMedia(m)}
                className="group relative h-48 rounded-2xl overflow-hidden border-2 border-slate-50 shadow-sm bg-slate-100 cursor-pointer hover:border-orange-250 hover:-translate-y-0.5 transition-all"
              >
                <img
                  src={m.url}
                  alt={m.title}
                  className="w-full h-full object-cover group-hover:opacity-90 transition-opacity"
                />
                
                {/* Visual Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all p-3 flex flex-col justify-end text-white text-xs">
                  <span className="font-extrabold leading-tight">{m.title}</span>
                  <span className="text-[9px] text-white/80 font-mono mt-1 font-bold">Kazi ya {m.uploadedBy.split(' ')[0]}</span>
                </div>
              </div>
            ))}

            {currentMedia.length === 0 && (
              <div className="col-span-full py-16 text-center bg-white rounded-3xl border-2 border-dashed border-orange-100/50 flex flex-col items-center justify-center">
                <Sparkles className="w-8 h-8 text-orange-400 mb-2 animate-bounce" />
                <p className="text-slate-500 text-xs font-semibold">Albamu hii haina picha bado. Bofya kitufe cha Ongeza Picha mwanzo kabisa!</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 4. Form integration Modal: Create Album */}
      {isAddingAlbum && (
        <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in duration-150">
            <div className="bg-gradient-to-r from-orange-500 to-rose-500 p-5 text-white flex justify-between items-center text-xs">
              <h3 className="font-black text-base">Tengeneza Albamu Mpya</h3>
              <button onClick={() => setIsAddingAlbum(false)} className="text-white text-lg font-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateAlbum} className="p-6 space-y-4 text-xs" id="gallery_create_album_form">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Jina la Albamu *</label>
                <input
                  type="text"
                  placeholder="Mfano: Sherehe ya Kuzaliwa ya Babu"
                  value={newAlbumTitle}
                  onChange={(e) => setNewAlbumTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-705 mb-1">Maelezo fupi ya Matukio *</label>
                <textarea
                  placeholder="Andika kwa ufupi mpangilio au maelezo ya hafla hii..."
                  value={newAlbumDesc}
                  onChange={(e) => setNewAlbumDesc(e.target.value)}
                  rows={2}
                  className="w-full p-2 border border-slate-200 rounded-xl text-xs font-semibold text-slate-800"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-1">Kikundi la Albamu</label>
                  <select
                    value={newAlbumCat}
                    onChange={(e: any) => setNewAlbumCat(e.target.value)}
                    className="w-full p-2 border border-slate-200 rounded-xl bg-white text-xs font-bold"
                  >
                    <option value="General">Kawaida (General)</option>
                    <option value="Meetings">Mikutano ya Ukoo</option>
                    <option value="Weddings">Harusi / Siku Kuu</option>
                    <option value="Birthdays">Kuzaliwa (Birthdays)</option>
                    <option value="Graduations">Mahafali (Graduations)</option>
                    <option value="Condolences">Majonzi / Rambirambi</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-705 mb-1">Pakia Picha ya Juu (Cover File)</label>
                  <div className="relative">
                    <input
                      type="file"
                      id="album-cover-file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) {
                          const reader = new FileReader();
                          reader.onloadend = () => {
                            setNewAlbumCover(reader.result as string);
                          };
                          reader.readAsDataURL(file);
                        }
                      }}
                      className="hidden"
                    />
                    {!newAlbumCover ? (
                      <label
                        htmlFor="album-cover-file"
                        className="flex items-center justify-between w-full text-xs px-3 py-2.5 border-2 border-dashed border-slate-200 rounded-xl font-semibold text-slate-500 cursor-pointer hover:bg-orange-50/10 transition-colors"
                      >
                        <span className="text-slate-400">Chagua picha ya jalada...</span>
                        <Image className="w-4 h-4 text-orange-500" />
                      </label>
                    ) : (
                      <div className="flex items-center justify-between p-1.5 border border-orange-100 rounded-xl bg-orange-50/10">
                        <div className="flex items-center gap-1.5 overflow-hidden">
                          <img
                            src={newAlbumCover}
                            alt="Preview Album Cover"
                            className="w-8 h-8 rounded object-cover rounded-lg"
                          />
                          <span className="text-[9px] text-emerald-600 font-bold truncate">Imepakiwa! ✅</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setNewAlbumCover('')}
                          className="text-[10px] text-rose-500 hover:text-rose-700 font-extrabold pr-1"
                        >
                          Futa ❌
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddingAlbum(false)}
                  className="bg-slate-50 border border-slate-200 text-slate-600 px-4 py-2 rounded-xl font-bold cursor-pointer hover:bg-slate-100 transition-colors"
                >
                  Ghairi
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-5 py-2 rounded-xl font-black shadow transition-all"
                >
                  Anzisha Albamu ✨
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Upload media item list modal */}
      {isAddingMedia && activeAlbumId && (
        <div className="fixed inset-0 bg-slate-950/45 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white max-w-md w-full rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-r from-orange-500 to-rose-500 p-5 text-white flex justify-between items-center text-xs">
              <h3 className="font-black text-base">Ongeza Picha Kwenye Albamu</h3>
              <button onClick={() => setIsAddingMedia(false)} className="text-white text-lg font-black"><X className="w-5 h-5" /></button>
            </div>

            <form onSubmit={handleAddMediaSubmit} className="p-6 space-y-4 text-xs" id="gallery_add_media_form">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Maelezo fupi ya Picha *</label>
                <input
                  type="text"
                  placeholder="Mfano: Wakati wa Keki au Chereko"
                  value={newMediaTitle}
                  onChange={(e) => setNewMediaTitle(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-bold"
                  required
                />
              </div>

               <div>
                <label className="block text-xs font-bold text-slate-705 mb-1">Chagua Picha ya Kupakia (Upload Photo) *</label>
                <div className="relative">
                  <input
                    type="file"
                    id="album-media-file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        const reader = new FileReader();
                        reader.onloadend = () => {
                          setNewMediaUrl(reader.result as string);
                        };
                        reader.readAsDataURL(file);
                      }
                    }}
                    className="hidden"
                  />
                  {!newMediaUrl ? (
                    <label
                      htmlFor="album-media-file"
                      className="flex flex-col items-center gap-2 w-full text-xs px-3.5 py-4 border-2 border-dashed border-slate-200 rounded-xl font-semibold text-slate-500 cursor-pointer hover:bg-orange-50/20 hover:border-orange-200 transition-all text-center justify-center bg-slate-50/50"
                    >
                      <Camera className="w-6 h-6 text-orange-400" />
                      <span>Pakia picha yako moja kwa moja kutoka kifaa chako 📁</span>
                    </label>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2 border border-orange-100 rounded-xl bg-orange-50/10">
                        <div className="flex items-center gap-2 overflow-hidden">
                          <img
                            src={newMediaUrl}
                            alt="Media Preview"
                            className="w-10 h-10 rounded-lg object-cover ring-1 ring-orange-200"
                          />
                          <span className="text-[10px] text-emerald-600 font-extrabold truncate">Picha itaonekana sasa! ✅</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => setNewMediaUrl('')}
                          className="text-xs text-rose-500 hover:text-rose-700 font-black px-2 py-1 rounded-lg hover:bg-rose-50"
                        >
                          Ghairi ❌
                        </button>
                      </div>
                      <input type="hidden" value={newMediaUrl} required />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Aina ya Hati</label>
                <select
                  value={newMediaType}
                  onChange={(e: any) => setNewMediaType(e.target.value)}
                  className="w-full p-2 border border-slate-200 rounded-xl bg-white text-xs font-bold"
                >
                  <option value="photo">🖼️ Picha (Photo)</option>
                  <option value="video">🎥 Video (Simulated Video Clip)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddingMedia(false)}
                  className="bg-slate-50 border border-slate-200 text-slate-600 px-4 py-2 rounded-xl font-bold cursor-pointer"
                >
                  Ghairi
                </button>
                <button
                  type="submit"
                  className="bg-gradient-to-r from-orange-500 to-rose-500 text-white px-5 py-2 rounded-xl font-black shadow"
                >
                  Pakia Picha Sasa 🚀
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. Lightbox Overlay zoom media */}
      {selectedMedia && (
        <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4 z-50 animate-in fade-in duration-150">
          <button
            onClick={() => setSelectedMedia(null)}
            className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 p-2.5 rounded-full text-white cursor-pointer hover:scale-105 transition-transform"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
            <img
              src={selectedMedia.url}
              alt={selectedMedia.title}
              className="max-w-full max-h-[70vh] rounded-2xl object-contain shadow-2xl border border-white/10"
            />
            
            <div className="text-white text-center mt-5 max-w-lg space-y-1.5 p-3 rounded-2xl bg-black/40 backdrop-blur-sm border border-white/5">
              <h4 className="font-extrabold text-base">{selectedMedia.title}</h4>
              <p className="text-xs text-slate-300 font-bold">Picha imetolewa na {selectedMedia.uploadedBy} mnamo {formatSwahiliDate(selectedMedia.createdAt)}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
