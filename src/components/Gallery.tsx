import React, { useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import { galleryData } from '../data/portfolioData';
import { GalleryItem } from '../types';
import { ScrollReveal } from './ScrollReveal';
import { 
  Image as ImageIcon, 
  Layers, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  Maximize2, 
  Camera,
  Tag
} from 'lucide-react';

export const Gallery: React.FC = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const [items, setItems] = useState<GalleryItem[]>(galleryData);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false);

  // New image upload form state
  const [newImage, setNewImage] = useState<{
    title: string;
    category: GalleryItem['category'];
    caption: string;
    imageUrl: string;
  }>({
    title: '',
    category: 'Projects',
    caption: '',
    imageUrl: ''
  });

  const categories: string[] = [
    'All',
    'Projects',
    'Robotics',
    'Electronics',
    'Electrical Work',
    'College',
    'Industrial Training'
  ];

  const filteredItems = selectedCategory === 'All'
    ? items
    : items.filter(item => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  const nextImage = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setNewImage(prev => ({ ...prev, imageUrl: reader.result as string }));
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newImage.title || !newImage.imageUrl) return;

    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: newImage.title,
      category: newImage.category,
      caption: newImage.caption || newImage.title,
      imageUrl: newImage.imageUrl
    };

    setItems(prev => [newItem, ...prev]);
    setShowUploadModal(false);
    setNewImage({
      title: '',
      category: 'Projects',
      caption: '',
      imageUrl: ''
    });
  };

  return (
    <section id="gallery" className="py-20 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-medium text-cyan-400 bg-cyan-500/10 border border-cyan-500/20">
            <ImageIcon className="w-3.5 h-3.5" />
            <span>VISUAL DOCUMENTATION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Engineering <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Gallery</span>
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
            Snapshots of hardware breadboards, circuit testing benches, robotic assemblies, switchyard visits, and technical events.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                id={`gallery-filter-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-xl text-xs font-medium transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-cyan-500 text-white font-semibold shadow-md shadow-cyan-500/25'
                    : isDark
                      ? 'bg-slate-900/70 border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-800'
                      : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <ScrollReveal
              key={item.id}
              delay={(index % 4) * 80}
              direction="up"
              distance={24}
              duration={600}
              className="h-full"
            >
              <div
                id={`gallery-item-${item.id}`}
                onClick={() => openLightbox(index)}
                className={`rounded-2xl border overflow-hidden cursor-pointer group relative transition-all duration-300 hover:-translate-y-1.5 h-full flex flex-col justify-between ${
                  isDark 
                    ? 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/50 shadow-lg shadow-black/20' 
                    : 'bg-white border-slate-200 hover:border-sky-300 shadow-md shadow-slate-200/50'
                }`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  
                  {/* Hover overlay with zoom icon */}
                  <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-cyan-500 text-white flex items-center justify-center shadow-lg shadow-cyan-500/40">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>

                  {/* Category tag */}
                  <div className="absolute top-2.5 left-2.5">
                    <span className="px-2.5 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-950/80 text-cyan-300 border border-cyan-500/20 backdrop-blur-md">
                      {item.category}
                    </span>
                  </div>
                </div>

                {/* Caption */}
                <div className="p-4 text-left">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-cyan-400 transition-colors line-clamp-1">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                    {item.caption}
                  </p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredItems[lightboxIndex] && (
        <div 
          id="gallery-lightbox-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/95 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Close Lightbox */}
          <button
            onClick={closeLightbox}
            aria-label="Close Lightbox"
            className="absolute top-6 right-6 p-3 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white border border-slate-700 cursor-pointer z-50"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation Prev Button */}
          <button
            onClick={(e) => { e.stopPropagation(); prevImage(); }}
            aria-label="Previous Image"
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 hover:bg-cyan-500 text-white border border-slate-700 hover:border-cyan-400 cursor-pointer z-50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Navigation Next Button */}
          <button
            onClick={(e) => { e.stopPropagation(); nextImage(); }}
            aria-label="Next Image"
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-900/80 hover:bg-cyan-500 text-white border border-slate-700 hover:border-cyan-400 cursor-pointer z-50 transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Main Display Container */}
          <div 
            className="max-w-4xl max-h-[85vh] w-full flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative rounded-2xl overflow-hidden border border-cyan-500/30 max-h-[70vh] bg-slate-900 shadow-2xl">
              <img
                src={filteredItems[lightboxIndex].imageUrl}
                alt={filteredItems[lightboxIndex].title}
                className="max-h-[68vh] w-auto object-contain mx-auto"
              />
            </div>

            <div className="mt-4 text-center max-w-2xl px-4 space-y-1">
              <span className="inline-flex items-center gap-1 text-xs font-mono text-cyan-400">
                <Tag className="w-3 h-3" />
                {filteredItems[lightboxIndex].category} &bull; {lightboxIndex + 1} of {filteredItems.length}
              </span>
              <h3 className="text-lg font-bold text-white">
                {filteredItems[lightboxIndex].title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {filteredItems[lightboxIndex].caption}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Upload Photo Modal */}
      {showUploadModal && (
        <div 
          id="upload-gallery-photo-overlay"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          onClick={() => setShowUploadModal(false)}
        >
          <div 
            className={`w-full max-w-lg rounded-2xl border p-6 sm:p-8 shadow-2xl ${
              isDark ? 'bg-slate-900 border-cyan-500/30 text-white' : 'bg-white border-slate-200 text-slate-900'
            }`}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Camera className="w-5 h-5 text-cyan-400" />
                <span>Add Photo to Gallery</span>
              </h3>
              <button
                onClick={() => setShowUploadModal(false)}
                className="p-2 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddPhoto} className="space-y-4 text-left">
              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Photo Title *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Substation Isolator Testing"
                  value={newImage.title}
                  onChange={e => setNewImage({ ...newImage, title: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                    isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Category
                </label>
                <select
                  value={newImage.category}
                  onChange={e => setNewImage({ ...newImage, category: e.target.value as GalleryItem['category'] })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                    isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                >
                  <option value="Projects">Projects</option>
                  <option value="Robotics">Robotics</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Electrical Work">Electrical Work</option>
                  <option value="College">College</option>
                  <option value="Industrial Training">Industrial Training</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Select Image File or URL *
                </label>
                <div className="flex gap-2">
                  <label className="px-4 py-2.5 rounded-xl bg-cyan-500 text-white text-xs font-semibold cursor-pointer hover:bg-cyan-400 flex items-center gap-1.5 shrink-0">
                    <Camera className="w-4 h-4" />
                    <span>Choose File</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="url"
                    placeholder="Or paste image URL (https://...)"
                    value={newImage.imageUrl}
                    onChange={e => setNewImage({ ...newImage, imageUrl: e.target.value })}
                    className={`flex-1 px-3.5 py-2 rounded-xl border text-xs focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                      isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                    }`}
                  />
                </div>
                {newImage.imageUrl && (
                  <div className="mt-2 text-[11px] font-mono text-emerald-400">
                    &check; Image loaded and ready
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                  Caption / Details
                </label>
                <textarea
                  rows={2}
                  placeholder="Describe the hardware, instruments or test scenario..."
                  value={newImage.caption}
                  onChange={e => setNewImage({ ...newImage, caption: e.target.value })}
                  className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-cyan-400 ${
                    isDark ? 'bg-slate-950 border-slate-800 text-white' : 'bg-slate-50 border-slate-300 text-slate-900'
                  }`}
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowUploadModal(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={!newImage.title || !newImage.imageUrl}
                  className="px-5 py-2 rounded-xl text-xs font-semibold bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-white shadow-md cursor-pointer"
                >
                  Add to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
