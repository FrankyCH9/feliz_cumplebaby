"use client";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Heart,
  Music,
  Volume2,
  VolumeX,
  PartyPopper,
  Sparkles,
  Star,
} from "lucide-react";

export default function CumpleanosRubi25() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [celebrationMode, setCelebrationMode] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowMessage(true), 800);
    return () => clearTimeout(timer);
  }, []);

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) audioRef.current.pause();
      else audioRef.current.play();
      setIsPlaying(!isPlaying);
    }
  };

  const handleAudioLoad = () => {
    if (audioRef.current) audioRef.current.volume = 0.7;
  };

  const createConfetti = () => {
    setCelebrationMode(true);
    const colors = [
      "#ff69b4",
      "#ff1493",
      "#ffd700",
      "#ff6347",
      "#9370db",
      "#00ff7f",
      "#ff4500",
      "#1e90ff",
    ];
    const shapes = ["🎉", "🍸", "🍹", "🍾", "💃", "✨", "💖", "🌈", "🎂", "🥳"];

    for (let i = 0; i < 120; i++) {
      setTimeout(() => {
        const confetti = document.createElement("div");
        const isEmoji = Math.random() > 0.4;

        confetti.style.position = "fixed";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-20px";
        confetti.style.pointerEvents = "none";
        confetti.style.zIndex = "1000";
        confetti.style.fontSize = isEmoji ? "1.6rem" : "10px";

        if (isEmoji) {
          confetti.textContent =
            shapes[Math.floor(Math.random() * shapes.length)];
        } else {
          confetti.style.width = Math.random() * 8 + 6 + "px";
          confetti.style.height = confetti.style.width;
          confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];
          confetti.style.borderRadius = Math.random() > 0.5 ? "50%" : "0";
        }

        confetti.style.animation = `confetti-fall ${
          3 + Math.random() * 2
        }s linear forwards`;
        document.body.appendChild(confetti);
        setTimeout(() => confetti.remove(), 5000);
      }, i * 30);
    }

    setTimeout(() => setCelebrationMode(false), 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-rose-200 to-fuchsia-300 relative overflow-hidden font-[Poppins]">
      {/* FONDO DE BRILLOS */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/40 rounded-full animate-twinkle"
            style={{
              width: `${Math.random() * 8 + 4}px`,
              height: `${Math.random() * 8 + 4}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
            }}
          />
        ))}
      </div>

      {/* AUDIO */}
      <audio
        ref={audioRef}
        loop
        onLoadedData={handleAudioLoad}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      >
        <source src="/cumpleanos-feliz.mp3" type="audio/mpeg" />
      </audio>

      {/* BOTÓN DE MÚSICA */}
      <div className="absolute top-6 right-6 z-10">
        <Button
          onClick={toggleMusic}
          variant="outline"
          size="icon"
          className={`bg-white/80 backdrop-blur-md border-pink-300 shadow-lg transition-all duration-300 rounded-full ${
            isPlaying ? "animate-pulse ring-2 ring-pink-400" : ""
          }`}
        >
          {isPlaying ? (
            <Volume2 className="h-5 w-5 text-pink-600 animate-bounce" />
          ) : (
            <VolumeX className="h-5 w-5 text-pink-600" />
          )}
        </Button>
      </div>

      {/* CONTENIDO */}
      <div className="flex items-center justify-center min-h-screen p-4 relative z-10">
        <div
          className={`text-center transform transition-all duration-1000 ${
            showMessage
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-10"
          }`}
        >
          {/* TITULO */}
          <div className="mb-12">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-fuchsia-500 to-rose-500 animate-gradient-x drop-shadow-2xl">
              💖 ¡FELIZ CUMPLEAÑOS RUBI! 💫
            </h1>
            <p className="text-lg sm:text-xl text-pink-700 mt-2 font-semibold animate-bounce">
              25 años brillando como nunca 🌸
            </p>
          </div>

          {/* TARJETA DE MENSAJE */}
          <Card className="bg-white/90 backdrop-blur-lg border-2 border-fuchsia-300 shadow-2xl p-6 sm:p-10 mb-10 max-w-3xl mx-auto rounded-2xl animate-fade-in">
            <div className="flex items-center justify-center mb-6">
              <Heart className="h-8 w-8 sm:h-10 sm:w-10 text-red-500 mr-3 animate-heartbeat" />
              <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-pink-600 to-fuchsia-600 bg-clip-text text-transparent">
                🥂 Un brindis por ti, Rubi 🍸
              </h2>
              <Heart className="h-8 w-8 sm:h-10 sm:w-10 text-red-500 ml-3 animate-heartbeat" />
            </div>

            <div className="space-y-4 text-gray-700 text-justify max-h-[60vh] overflow-y-auto pr-2">
              <p className="text-base sm:text-lg leading-relaxed">
                Hoy celebramos tus 25 vueltas al sol 🌞, llenas de risas,
                aventuras y ese brillo tan tuyo que nunca pasa desapercibido ✨.
              </p>
              <p className="text-base sm:text-lg leading-relaxed">
                Eres energía pura, espontánea y con una chispa que alegra
                cualquier lugar 💃. No cambies nunca esa esencia tuya, fuerte y
                encantadora.
              </p>
              <p className="text-base sm:text-lg leading-relaxed">
                Que este nuevo año te traiga sueños cumplidos, risas sin fin y
                muchos brindis felices 🍹. Porque mereces todo lo bonito del
                mundo.
              </p>
              <p className="text-base sm:text-lg leading-relaxed font-semibold text-pink-600">
                ¡Feliz cumpleaños, Rubi! bebita 🎉 Que la vida te siga mirando con amor
                y tú sigas brillando con fuerza 💫
              </p>
            </div>
          </Card>

          {/* BOTONES */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
            <Button
              onClick={toggleMusic}
              className="shimmer bg-gradient-to-r from-pink-500 via-fuchsia-500 to-rose-600 hover:from-pink-600 hover:via-fuchsia-600 hover:to-pink-700 text-white px-8 sm:px-10 py-3 sm:py-4 text-lg sm:text-xl font-bold shadow-2xl transform hover:scale-105 transition-all duration-300"
              size="lg"
            >
              <Music className="h-5 w-5 mr-2 sm:mr-3" />
              {isPlaying ? "Pausar música" : "🎵 Reproducir música"}
            </Button>

            <Button
              variant="outline"
              size="lg"
              className={`border-2 border-fuchsia-400 text-fuchsia-700 hover:bg-fuchsia-100 px-8 sm:px-10 py-3 sm:py-4 text-lg sm:text-xl font-bold bg-white/80 backdrop-blur-sm shadow-xl transform hover:scale-105 transition-all duration-300 ${
                celebrationMode ? "animate-pulse" : ""
              }`}
              onClick={createConfetti}
            >
              <PartyPopper className="h-5 w-5 mr-2 sm:mr-3" />
              🎊 ¡Celebrar!
            </Button>
          </div>
        </div>
      </div>

      {/* ESTILOS ANIMADOS */}
      <style jsx>{`
        @keyframes confetti-fall {
          0% {
            transform: translateY(-100vh) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }

        @keyframes twinkle {
          0%, 100% {
            opacity: 0.2;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.4);
          }
        }

        .animate-twinkle {
          animation: twinkle 3s infinite ease-in-out;
        }

        .animate-heartbeat {
          animation: heartbeat 1.5s infinite;
        }

        @keyframes heartbeat {
          0%, 100% {
            transform: scale(1);
          }
          25% {
            transform: scale(1.2);
          }
          50% {
            transform: scale(0.95);
          }
          75% {
            transform: scale(1.1);
          }
        }

        .animate-gradient-x {
          background-size: 300% 300%;
          animation: gradient-x 6s ease infinite;
        }

        @keyframes gradient-x {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </div>
  );
}
