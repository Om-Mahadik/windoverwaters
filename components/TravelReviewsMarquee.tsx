'use client';

import React, { useState } from 'react';

interface ChatReview {
  id: number;
  text: string;
  author: string;
  location: string;
  img: string;
  side: 'left' | 'right';
  attachment?: string;
  attachmentType?: 'image' | 'video';
}

const chatReviews: ChatReview[] = [
  { id: 1, text: "Bro, it's an absolute masterpiece. Waking up to total lake fog through pristine container glass walls felt entirely surreal! 🌲", author: "Aarav Deshmukh", location: "Pawna Lake, MH", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80", side: "left", attachment: "/images/twopeople.png", attachmentType: "image" },
  { id: 2, text: "Perfect structural isolation. The wood-fired hot tub under the stars makes you completely forget Mumbai reality. Must book!! ✨", author: "Rohan Kulkarni", location: "Bhandardara, MH", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80", side: "right" },
  { id: 3, text: "Sleek, modular luxury combined flawlessly with raw Sahyadri wilderness. Pour-over coffee in the morning fog was unmatched. ☕", author: "Ananya Patil", location: "Mahabaleshwar, MH", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&h=120&q=80", side: "left" },
  { id: 4, text: "The ultimate digital detox destination. No roads, no traffic noise, just pure physical immersion in nature. Highly recommend.", author: "Kabir Joshi", location: "Karjat, MH", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80", side: "right", attachment: "/images/twopeople.png", attachmentType: "image" },
  { id: 5, text: "Mind blown by the container craftsmanship. It gets incredibly windy outside in the valley, but the acoustic and thermal insulation kept it super quiet. 🔥", author: "Priya Shinde", location: "Lonavala, MH", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&h=120&q=80", side: "left" },
];

function CuteStars() {
  return (
    <div className="flex items-center gap-0.5 text-[#FFDE4D] mt-1">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 fill-current" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function TravelReviewsMarquee() {
  // Modal states for handling clicked images or videos
  const [lightboxMedia, setLightboxMedia] = useState<{ src: string; type: 'image' | 'video' } | null>(null);

  return (
    <section className="w-full bg-[#050505] text-[#f4f4f5] py-28 px-4 sm:px-6 relative border-t border-zinc-900/40">
      
      {/* Traditional Review Header */}
      <div className="max-w-xl mx-auto w-full text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100">
          Guest Experiences
        </h2>
        <p className="text-sm font-light text-zinc-500 mt-2">
          What our explorers have to say about their off-grid stays.
        </p>
      </div>

      {/* Chat Log Stream Wrapper */}
      <div className="max-w-2xl mx-auto flex flex-col gap-8 w-full relative">
        {chatReviews.map((chat) => {
          const isLeft = chat.side === 'left';

          return (
            <div
              key={chat.id}
              className={`
                flex items-end gap-3 w-full max-w-[85%] sm:max-w-[75%]
                ${isLeft ? 'self-start flex-row' : 'self-end flex-row-reverse'}
              `}
              style={{
                viewTimelineName: `--bubble-${chat.id}`,
                viewTimelineAxis: 'block',
                animationTimeline: `--bubble-${chat.id}`,
                animationName: isLeft ? 'popLeft' : 'popRight',
                animationFillMode: 'both',
                animationRange: 'entry 35% cover 55%',
              }}
            >
              {/* User DP Avatar */}
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-zinc-800 flex-shrink-0 bg-zinc-900 shadow-md">
                <img src={chat.img} alt={chat.author} className="w-full h-full object-cover" />
              </div>

              {/* Chat Message Bubble Content */}
              <div className="flex flex-col max-w-full">
                {/* Meta details above text */}
                <div className={`flex items-center gap-2 mb-1 px-1 text-[11px] text-zinc-500 ${isLeft ? 'justify-start' : 'justify-end'}`}>
                  <span className="font-semibold text-zinc-400">{chat.author}</span>
                  <span className="text-zinc-700">•</span>
                  <span>{chat.location}</span>
                </div>

                {/* Pure Black Box Bubble */}
                <div 
                  className={`
                    p-4 bg-[#0d0d0e] border border-white/[0.03] shadow-lg text-zinc-200 text-sm md:text-base leading-relaxed flex flex-col gap-3
                    ${isLeft ? 'rounded-2xl rounded-bl-sm' : 'rounded-2xl rounded-br-sm'}
                  `}
                >
                  {/* Review Text Content */}
                  <p className="tracking-tight">{chat.text}</p>

                  {/* Appended Media Content Layer */}
                  {chat.attachment && chat.attachmentType && (
                    <div 
                      onClick={() => setLightboxMedia({ src: chat.attachment!, type: chat.attachmentType! })}
                      className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-zinc-950 border border-white/[0.02] mt-1 cursor-pointer group/media overflow-hidden"
                    >
                      {chat.attachmentType === 'image' ? (
                        <img 
                          src={chat.attachment} 
                          alt="Staycation snapshot" 
                          className="w-full h-full object-cover opacity-85 group-hover/media:opacity-100 group-hover/media:scale-[1.02] transition-all duration-500"
                        />
                      ) : (
                        <video 
                          src={chat.attachment} 
                          muted 
                          loop 
                          playsInline
                          className="w-full h-full object-cover opacity-85 group-hover/media:opacity-100"
                        />
                      )}
                      
                      {/* Interactive View Indicator Overlay */}
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover/media:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-xs font-medium tracking-wide bg-black/60 px-3 py-1.5 rounded-full text-zinc-200 backdrop-blur-sm border border-white/10">
                          Click to View
                        </span>
                      </div>
                    </div>
                  )}
                  
                  <div className={`w-full flex ${isLeft ? 'justify-start' : 'justify-end'}`}>
                    <CuteStars />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* LIGHTBOX MODAL OVERLAY */}
      {lightboxMedia && (
        <div 
          onClick={() => setLightboxMedia(null)}
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4 backdrop-blur-md animate-fade-in cursor-zoom-out"
        >
          {/* Close Action Trigger */}
          <button 
            onClick={() => setLightboxMedia(null)}
            className="absolute top-6 right-6 w-10 h-10 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            ✕
          </button>

          <div 
            onClick={(e) => e.stopPropagation()} 
            className="relative max-w-4xl max-h-[85vh] w-full h-full flex items-center justify-center"
          >
            {lightboxMedia.type === 'image' ? (
              <img 
                src={lightboxMedia.src} 
                alt="Enlarged staycation viewpoint" 
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-scale-up"
              />
            ) : (
              <video 
                src={lightboxMedia.src} 
                controls 
                autoPlay 
                playsInline
                className="max-w-full max-h-full object-contain rounded-lg shadow-2xl animate-scale-up"
              />
            )}
          </div>
        </div>
      )}

      {/* CSS Timeline & Modal Keyframes */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes popLeft {
          from { opacity: 0; transform: translate3d(-25px, 20px, 0) scale(0.93); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }
        @keyframes popRight {
          from { opacity: 0; transform: translate3d(25px, 20px, 0) scale(0.93); }
          to { opacity: 1; transform: translate3d(0, 0, 0) scale(1); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        .animate-fade-in { animation: fadeIn 0.25s ease-out both; }
        .animate-scale-up { animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) both; }
      `}} />
    </section>
  );
}