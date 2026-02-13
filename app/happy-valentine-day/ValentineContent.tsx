"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";

const WISHES = [
    "Wishing you a day filled with love and special moments. Happy Valentine's Day! ❤️",
    "May your life be as sweet as your smile. Happy Valentine's Day! ✨",
    "आपको वैलेंटाइन डे की ढेरों शुभकामनाएँ! आपका जीवन प्रेम से सराबोर रहे। ❤️",
    "Sending you loads of love and virtual hugs. Happy Valentine's Day! 🤗",
    "वैलेंटाइन डे की बहुत-बहुत शुभकामनाएँ! आपका साथ हमेशा बना रहे। ✨",
    "May your day be full of joy, laughter, and love. Happy Valentine's Day! ❤️",
    "You are wonderful just the way you are. Happy Valentine's Day! ✨",
    "जीवन के हर मोड़ पर आपको प्यार and खुशियाँ मिलें। शुभ वैलेंटाइन डे! ❤️",
    "A heart full of love for someone special like you. Happy Valentine's Day! 🌹",
    "आपके चेहरे की मुस्कान कभी कम न हो। हैप्पी वैलेंटाइन डे! ✨",
    "May your love grow stronger with each passing day. Happy Valentine's Day! ❤️",
    "Wishing you a lifetime of love and happiness together. Happy Valentine's Day! 🥂",
    "आपकी आँखों में हमेशा प्यार और होठों पर मुस्कान रहे। शुभ वैलेंटाइन डे! ❤️",
    "Every day spent with you is like Valentine's Day. Happy Valentine's Day! ✨",
    "Happy Valentine's Day to the person who makes my heart skip a beat! 💓",
    "प्यार का यह त्यौहार आपके जीवन में नई उमंगें लेकर आए। हैप्पी वैलेंटाइन डे! ❤️",
    "Love is not just a feeling, it's a journey. Happy Valentine's Day! 🗺️",
    "You're my favorite person to annoy and adore. Happy Valentine's Day! 😘",
    "खुदा करे कि प्यार की यह मिठास हमेशा बनी रहे। शुभ वैलेंटाइन डे! ❤️",
    "Wishing you a beautiful day with your loved ones. Happy Valentine's Day! 💖"
];

export default function ValentineContent() {
    const searchParams = useSearchParams();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const wishesRef = useRef<HTMLDivElement>(null);
    const [senderName, setSenderName] = useState("");
    const [currentWishIndex, setCurrentWishIndex] = useState(0);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // Audio Initialization
    useEffect(() => {
        const audio = new Audio("https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3");
        audio.loop = true;
        audio.volume = 0.3;
        audioRef.current = audio;

        const startAudio = () => {
            if (audioRef.current && isMuted) {
                audioRef.current.play().then(() => {
                    setIsMuted(false);
                }).catch(err => console.log("Autoplay blocked:", err));
                window.removeEventListener("click", startAudio);
                window.removeEventListener("touchstart", startAudio);
            }
        };

        window.addEventListener("click", startAudio);
        window.addEventListener("touchstart", startAudio);

        return () => {
            audio.pause();
            window.removeEventListener("click", startAudio);
            window.removeEventListener("touchstart", startAudio);
        };
    }, []);

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.muted = isMuted;
            if (!isMuted) {
                audioRef.current.play().catch(() => { });
            }
        }
    }, [isMuted]);

    // Initialize from URL, Auto-change wishes and Auto-scroll
    useEffect(() => {
        const name = searchParams.get("n");
        const msgIndex = searchParams.get("m");

        if (name) setSenderName(decodeURIComponent(name));

        // Initial wish setup
        if (msgIndex && WISHES[parseInt(msgIndex)]) {
            setCurrentWishIndex(parseInt(msgIndex));
        } else {
            setCurrentWishIndex(Math.floor(Math.random() * WISHES.length));
        }

        // Auto-change wish every 5 seconds
        const wishInterval = setInterval(() => {
            setCurrentWishIndex((prev) => (prev + 1) % WISHES.length);
        }, 7000);

        // Auto-scroll after 8 seconds (give time for the entrance animation)
        const scrollTimeout = setTimeout(() => {
            wishesRef.current?.scrollIntoView({ behavior: "smooth" });
        }, 10000);

        return () => {
            clearInterval(wishInterval);
            clearTimeout(scrollTimeout);
        };
    }, [searchParams]);

    // Canvas Heart Particles Animation
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let particles: any[] = [];
        let animationFrameId: number;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };

        window.addEventListener("resize", resize);
        resize();

        class HeartParticle {
            x: number; y: number; size: number; speedX: number; speedY: number; opacity: number; color: string; rotation: number; rotationSpeed: number;
            constructor(x: number, y: number) {
                this.x = x;
                this.y = y;
                this.size = Math.random() * 10 + 5;
                this.speedX = (Math.random() - 0.5) * 1.2;
                this.speedY = Math.random() * -1.5 - 0.5;
                this.opacity = 0.8;
                this.rotation = Math.random() * Math.PI * 2;
                this.rotationSpeed = (Math.random() - 0.5) * 0.02;
                const colors = ["#ff4d6d", "#ff758f", "#ff8fa3", "#ffb3c1", "#ffccd5", "#c9184a", "#a4133c"];
                this.color = colors[Math.floor(Math.random() * colors.length)];
            }
            draw() {
                if (!ctx) return;
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.rotation);
                ctx.globalAlpha = this.opacity;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                const d = this.size;
                ctx.moveTo(0, d / 4);
                ctx.quadraticCurveTo(0, 0, d / 4, 0);
                ctx.quadraticCurveTo(d / 2, 0, d / 2, d / 4);
                ctx.quadraticCurveTo(d / 2, 0, d * 3 / 4, 0);
                ctx.quadraticCurveTo(d, 0, d, d / 4);
                ctx.quadraticCurveTo(d, d / 2, d * 3 / 4, d * 3 / 4);
                ctx.lineTo(d / 2, d);
                ctx.lineTo(d / 4, d * 3 / 4);
                ctx.quadraticCurveTo(0, d / 2, 0, d / 4);
                ctx.fill();
                ctx.restore();
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;
                this.opacity -= 0.003;
                this.rotation += this.rotationSpeed;
            }
        }

        const createHearts = (x: number, y: number, count = 1) => {
            for (let i = 0; i < count; i++) {
                particles.push(new HeartParticle(x, y));
            }
        };

        const animate = () => {
            ctx.fillStyle = "rgba(10, 0, 5, 0.2)";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            if (Math.random() < 0.12) {
                createHearts(Math.random() * canvas.width, canvas.height + 20);
            }

            particles = particles.filter(p => p.opacity > 0);
            particles.forEach(p => {
                p.update();
                p.draw();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        const handleClick = (e: MouseEvent) => createHearts(e.clientX, e.clientY, 8);
        window.addEventListener("click", handleClick);

        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("click", handleClick);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    return (
        <div className="min-h-screen bg-[#0a0005] text-white relative font-sans scroll-smooth transition-all duration-1000 overflow-x-hidden">
            <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />

            {/* Glowing Orbs */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-25%] left-[-15%] w-[100%] h-[100%] bg-pink-600/10 blur-[200px] rounded-full animate-pulse-slow"></div>
                <div className="absolute bottom-[-25%] right-[-15%] w-[100%] h-[100%] bg-red-600/10 blur-[200px] rounded-full animate-pulse-slow-delay"></div>
            </div>

            <main className="relative z-10 w-full">
                {/* Hero Section - Full Page */}
                <section className="h-screen flex flex-col items-center justify-center p-4 text-center">
                    <div className="animate-float-slow px-4 space-y-4 md:space-y-6">
                        {senderName && (
                            <p className="text-red-400 text-xs md:text-sm font-black uppercase tracking-[0.6em] mb-4 opacity-80 animate-fade-in font-sans">
                                FROM {senderName}
                            </p>
                        )}

                        <div className="space-y-0 md:space-y-2">
                            <h1 className="text-6xl md:text-8xl lg:text-[10rem] font-normal leading-tight text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] animate-romantic-entry opacity-0 font-script" style={{ animationDelay: '0.5s' }}>
                                <span>Happy</span>
                            </h1>

                            <h1 className="text-5xl md:text-7xl lg:text-[8rem] font-normal leading-none text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] animate-romantic-entry opacity-0 font-script" style={{ animationDelay: '2s' }}>
                                <span className="bg-gradient-to-b from-red-300 via-red-500 to-red-900 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(239,68,68,0.5)] animate-gradient-slow break-words px-2">
                                    Valentine's
                                </span>
                            </h1>

                            <h1 className="text-5xl md:text-7xl lg:text-[8rem] font-normal leading-none text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] animate-romantic-entry opacity-0 font-script" style={{ animationDelay: '2.5s' }}>
                                <span className="bg-gradient-to-b from-red-300 via-red-500 to-red-900 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(239,68,68,0.5)] animate-gradient-slow break-words px-2">
                                    Day
                                </span>
                            </h1>

                            <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-normal leading-tight text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] animate-romantic-entry opacity-0 font-script pt-4" style={{ animationDelay: '3.5s' }}>
                                <span className="bg-gradient-to-b from-red-400 via-red-500 to-red-900 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(239,68,68,0.5)] animate-gradient-slow break-words px-2">
                                    Bachha
                                </span>
                            </h1>

                            <h1 className="text-7xl md:text-9xl lg:text-[11rem] font-normal leading-none animate-romantic-entry opacity-0" style={{ animationDelay: '5s' }}>
                                <span className="drop-shadow-[0_0_40px_rgba(239,68,68,0.6)] animate-pulse inline-block">
                                    ❤️
                                </span>
                            </h1>
                        </div>
                    </div>
                </section>

                {/* Wishes Section - Full Page */}
                <section ref={wishesRef} className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-black/20 backdrop-blur-sm">
                    <div className="max-w-4xl w-full mx-auto space-y-12 animate-fade-in">
                        <div className="p-8 md:p-20 rounded-[4rem] border border-white/5 bg-white/5 backdrop-blur-2xl shadow-2xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-50"></div>
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent"></div>

                            <p className="text-3xl md:text-5xl lg:text-7xl text-rose-100 font-romantic leading-relaxed tracking-wide transition-all duration-1000 transform scale-100 drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] relative z-10">
                                "{WISHES[currentWishIndex]}"
                            </p>
                        </div>
                    </div>
                </section>

                {/* Optional Final Footer-like space */}
                <section className="h-40 flex items-center justify-center">
                    <p className="text-white/20 text-[10px] font-sans tracking-[0.3em] uppercase italic bg-white/5 px-4 py-2 rounded-full border border-white/5">
                        Made with whole heart ❤️
                    </p>
                </section>
            </main>

            <style jsx global>{`
                @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&family=Dancing+Script:wght@400;700&family=Playfair+Display:ital,wght@0,400;0,900;1,400;1,900&display=swap');
                
                body {
                    background: #0a0005;
                }

                .font-script {
                    font-family: 'Great Vibes', cursive;
                }

                .font-romantic {
                    font-family: 'Dancing Script', cursive;
                }

                @keyframes float-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-20px); }
                }
                @keyframes pulse-slow {
                    0%, 100% { opacity: 0.1; transform: scale(1); }
                    50% { opacity: 0.15; transform: scale(1.05); }
                }
                @keyframes gradient-slow {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                @keyframes romantic-entry {
                    0% { 
                        opacity: 0; 
                        transform: scale(0.7) translateY(40px) rotate(-2deg); 
                        filter: blur(15px);
                    }
                    100% { 
                        opacity: 1; 
                        transform: scale(1) translateY(0) rotate(0); 
                        filter: blur(0);
                    }
                }
                
                .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
                .animate-pulse-slow { animation: pulse-slow 10s ease-in-out infinite; }
                .animate-pulse-slow-delay { animation: pulse-slow 10s ease-in-out infinite 5s; }
                .animate-gradient-slow { background-size: 200% 200%; animation: gradient-slow 8s linear infinite; }
                .animate-fade-in { animation: fade-in 2s ease-out forwards; }
                .animate-romantic-entry { 
                    animation: romantic-entry 2s cubic-bezier(0.22, 1, 0.36, 1) forwards; 
                }
                
                ::-webkit-scrollbar {
                    width: 0px;
                }
            `}</style>
        </div>
    );
}
