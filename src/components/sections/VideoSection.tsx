import React, { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function VideoSection() {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <section className="py-24 bg-luxury-black border-t border-luxury-gray-dark relative overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-luxury-white mb-6 leading-tight">{t('videoSection.title')}</h2>
          <p className="text-luxury-gray text-lg">{t('videoSection.desc')}</p>
        </div>

        <div className="relative max-w-5xl mx-auto aspect-video bg-luxury-gray-dark border border-luxury-gold/20 group rounded-3xl overflow-hidden shadow-2xl">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1615160352528-97fbdb4eb21b?q=80&w=1200&auto=format&fit=crop"
            loop
            muted={isMuted}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          >
            {/* Fallback to online sample video */}
            <source src="https://player.vimeo.com/external/459389137.sd.mp4?s=d6f85d2eb60b4a8e2cb921ba0c1e6fb64df9e7eb&profile_id=164&oauth2_token_id=57447761" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {/* Custom Controls Overlay */}
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-100 group-hover:opacity-100 transition-opacity">
            {!isPlaying && (
              <button 
                onClick={togglePlay}
                className="w-20 h-20 bg-luxury-gold/90 text-luxury-black rounded-full flex items-center justify-center hover:bg-luxury-gold hover:scale-110 transition-all duration-300"
              >
                <Play size={32} className="ml-2" />
              </button>
            )}
          </div>

          <div className={cn(
            "absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between transition-opacity duration-300",
            isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
          )}>
            <div className="flex items-center gap-4 text-luxury-white">
              <button onClick={togglePlay} className="hover:text-luxury-gold transition-colors">
                {isPlaying ? <Pause size={24} /> : <Play size={24} />}
              </button>
              <button onClick={toggleMute} className="hover:text-luxury-gold transition-colors">
                {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
              </button>
            </div>
            <button onClick={toggleFullscreen} className="text-luxury-white hover:text-luxury-gold transition-colors">
              <Maximize size={24} />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
