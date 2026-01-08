import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, VolumeX, Music } from "lucide-react";

interface MusicPlayerProps {
  autoPlay?: boolean;
}

const MusicPlayer = ({ autoPlay = false }: MusicPlayerProps) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [isExpanded, setIsExpanded] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (autoPlay && audioRef.current) {
      const playAudio = async () => {
        try {
          audioRef.current!.volume = volume;
          await audioRef.current!.play();
          setIsPlaying(true);
        } catch (error) {
          console.log("Auto-play blocked by browser, user interaction required");
        }
      };
      playAudio();
    }
  }, [autoPlay, volume]);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.log("Play failed");
      }
    }
  };

  const toggleMute = () => {
    if (!audioRef.current) return;
    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) {
      audioRef.current.volume = newVolume;
    }
    if (newVolume === 0) {
      setIsMuted(true);
    } else if (isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/assets/music/cancion.mp3"
        loop
        preload="auto"
      />

      <motion.div
        className="fixed bottom-4 left-4 z-40"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <motion.div
          className="bg-card/90 backdrop-blur-md rounded-full border border-border shadow-lg overflow-hidden"
          animate={{ width: isExpanded ? "auto" : "48px" }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex items-center">
            {/* Main button */}
            <motion.button
              onClick={() => {
                if (!isExpanded) {
                  setIsExpanded(true);
                } else {
                  togglePlay();
                }
              }}
              className="w-12 h-12 flex items-center justify-center text-primary hover:bg-primary/10 transition-colors rounded-full"
              whileTap={{ scale: 0.95 }}
            >
              {!isExpanded ? (
                <Music className="w-5 h-5" />
              ) : isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5 ml-0.5" />
              )}
            </motion.button>

            {/* Expanded controls */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: "auto" }}
                  exit={{ opacity: 0, width: 0 }}
                  className="flex items-center pr-3 gap-2"
                >
                  {/* Volume button */}
                  <button
                    onClick={toggleMute}
                    className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-primary transition-colors"
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>

                  {/* Volume slider */}
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.1"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-20 h-1 accent-primary cursor-pointer"
                  />

                  {/* Close button */}
                  <button
                    onClick={() => setIsExpanded(false)}
                    className="w-6 h-6 flex items-center justify-center text-muted-foreground hover:text-foreground text-xs"
                  >
                    ✕
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Pulse indicator when playing */}
        {isPlaying && !isExpanded && (
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-primary/50"
            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>
    </>
  );
};

export default MusicPlayer;
