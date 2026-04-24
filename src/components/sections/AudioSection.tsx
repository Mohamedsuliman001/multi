import React, { useRef, useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, Pause, Disc3 } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function AudioSection() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseFloat(e.target.value);
    if (audioRef.current && audioRef.current.duration) {
      audioRef.current.currentTime = (value / 100) * audioRef.current.duration;
      setProgress(value);
    }
  };

  return (
    <section className="py-24 bg-luxury-black border-t border-luxury-gray-dark relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        
        <div className="flex flex-col md:flex-row items-center gap-12 bg-luxury-gold/5 border border-luxury-gold/20 p-8 md:p-12 rounded-2xl relative overflow-hidden">
          
          {/* Background Highlight */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-luxury-gold/10 blur-3xl -z-10 rounded-full mix-blend-screen pointer-events-none"></div>
          
          {/* Animated Disc */}
          <div className="relative w-48 h-48 sm:w-64 sm:h-64 rounded-full flex items-center justify-center bg-luxury-black border-8 border-luxury-gray-dark shadow-2xl overflow-hidden shrink-0">
            <img 
              src="https://images.unsplash.com/photo-1615592389070-bcc97e0504d3?q=80&w=400&auto=format&fit=crop" 
              alt="Audio Cover" 
              className={cn("absolute inset-0 w-full h-full object-cover opacity-50 transition-transform duration-[10000ms] ease-linear", isPlaying ? "rotate-[360deg] infinite" : "")}
              style={{ animation: isPlaying ? 'spin 10s linear infinite' : 'none' }}
            />
            <div className="absolute inset-x-0 inset-y-0 flex items-center justify-center">
               <div className="w-12 h-12 bg-luxury-black rounded-full border-2 border-luxury-gold/50 z-10" />
            </div>
            <Disc3 size={200} className="text-luxury-gold/20 absolute z-0" />
          </div>

          <div className="w-full flex-1">
            <h2 className="text-2xl md:text-3xl font-serif text-luxury-white mb-2">{t('audioSection.title')}</h2>
            <p className="text-luxury-gray mb-8">{t('audioSection.desc')}</p>
            
            <p className="text-luxury-gold mb-6 font-medium tracking-wide">
              {t('audioSection.track1')}
            </p>

            <audio 
              ref={audioRef} 
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => setIsPlaying(false)}
            >
              {/* Sample audio track */}
              <source src="https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3" type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>

            {/* Custom Audio Controls */}
            <div className="flex items-center gap-4 mb-4">
              <button 
                onClick={togglePlay}
                className="w-14 h-14 bg-luxury-gold text-black rounded-full flex items-center justify-center hover:bg-luxury-white transition-colors shrink-0 shadow-[0_0_15px_rgba(212,175,55,0.4)]"
              >
                {isPlaying ? <Pause size={24} fill="currentColor" /> : <Play size={24} fill="currentColor" className={isRTL ? "mr-1" : "ml-1"} />}
              </button>

              <div className="flex-1">
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  value={progress}
                  onChange={handleSeek}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer range-sm focus:outline-none overflow-hidden"
                  style={{
                    background: `linear-gradient(to right, #d4af37 ${progress}%, rgba(255,255,255,0.1) ${progress}%)`
                  }}
                />
              </div>
            </div>

          </div>
        </div>

      </div>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        input[type=range]::-webkit-slider-thumb {
          appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #c5a059;
          cursor: pointer;
        }
      `}</style>
    </section>
  );
}
