"use client";

import React, { useState, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const WISHES = [
    "भगवान करे यह नया साल आपके जीवन में सुकून, स्थिरता और ढेर सारी खुशियां लेकर आए।",
    "नया साल आपके लिए नई उम्मीदें, नई शुरुआत और अच्छे अवसर लेकर आए।",
    "Wishing you a New Year filled with peace, growth, and positive energy.",
    "आपको और आपके पूरे परिवार को नया साल 2026 की दिल से शुभकामनाएँ।",
    "जो बीत गया उसे सीख मानकर आगे बढ़ें, आने वाला साल आपके लिए बेहतर हो। नया साल मुबारक!",
    "May this New Year bring new opportunities and happiness into your life.",
    "यह साल आपके जीवन में खुशियों के साथ-साथ संतोष भी लेकर आए।",
    "आपकी मेहनत रंग लाए और हर दिन कुछ अच्छा लेकर आए। शुभ नव वर्ष!",
    "Cheers to new beginnings, fresh goals, and a brighter year ahead.",
    "नया सवेरा, नई सोच और नई ऊर्जा के साथ 2026 का स्वागत करें।",
    "आप हमेशा स्वस्थ रहें, मुस्कुराते रहें और अपने सपनों के करीब पहुँचें।",
    "Wishing you success, good health, and happiness throughout the year.",
    "यह नया साल आपके लिए कामयाबी के नए दरवाज़े खोले। शुभकामनाएँ!",
    "बीते साल की परेशानियाँ पीछे छूटें और आगे का सफर आसान हो। नया साल मुबारक!",
    "May 2026 be kind to you and bring joy in every small moment.",
    "जीवन में शांति, घर में खुशहाली और मन में संतोष बना रहे। यही कामना है।",
    "नया साल आपको आत्मविश्वास, धैर्य और सही फैसले लेने की ताकत दे।",
    "छोटी-छोटी खुशियों को महसूस करें और हर पल को जी भरकर जिएँ।",
    "2026 आपके लिए तरक्की, अच्छे रिश्ते और सकारात्मक बदलाव लेकर आए।",
    "जो अधूरा रह गया था, इस साल पूरा हो—यही दुआ है।",
    "आपके जीवन में खुशियाँ ठहरें और परेशानियाँ दूर रहें। नया साल मंगलमय हो!",
    "हर दिन कुछ नया सीखने और बेहतर बनने का मौका मिले। शुभ नव वर्ष!",
    "इस नए साल में आपका जीवन और भी सरल, सुंदर और संतुलित बने।"
];


export default function NewYearContent() {
    const searchParams = useSearchParams();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [senderName, setSenderName] = useState("");
    const [currentWishIndex, setCurrentWishIndex] = useState(0);
    const [userName, setUserName] = useState("");
    const [generatedLink, setGeneratedLink] = useState("");
    const [copied, setCopied] = useState(false);
    const [canShareNative, setCanShareNative] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [sharesCount, setSharesCount] = useState(0);
    const [hasUnlockedSurprise, setHasUnlockedSurprise] = useState(false);
    const megaFireworkRef = useRef<(() => void) | null>(null);



    // Audio Initialization & Autoplay Handling
    useEffect(() => {
        const audio = new Audio("/Happy-New-Year(chosic.com).mp3");
        audio.loop = true;
        audio.volume = 0.4;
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

    // Initialize from URL
    useEffect(() => {
        const name = searchParams.get("n");
        const msgIndex = searchParams.get("m");

        if (name) setSenderName(decodeURIComponent(name));
        if (msgIndex && WISHES[parseInt(msgIndex)]) {
            setCurrentWishIndex(parseInt(msgIndex));
        } else {
            setCurrentWishIndex(Math.floor(Math.random() * WISHES.length));
        }


        // Detect native share support
        if (typeof navigator !== 'undefined' && !!navigator.share) {
            setCanShareNative(true);
        }

        // Auto-scroll to creation section after 10 seconds
        const timer = setTimeout(() => {
            const createSection = document.getElementById("create");
            if (createSection) {
                createSection.scrollIntoView({ behavior: "smooth" });
            }
        }, 10000);

        return () => clearTimeout(timer);
    }, [searchParams]);

    // Canvas Fireworks Animation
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

        class Particle {
            x: number; y: number; color: string; velocity: { x: number; y: number }; alpha: number; friction: number; gravity: number;
            constructor(x: number, y: number, color: string) {
                this.x = x;
                this.y = y;
                this.color = color;
                const angle = Math.random() * Math.PI * 2;
                const speed = Math.random() * 6 + 2;
                this.velocity = { x: Math.cos(angle) * speed, y: Math.sin(angle) * speed };
                this.alpha = 1;
                this.friction = 0.95;
                this.gravity = 0.15;
            }
            draw() {
                if (!ctx) return;
                ctx.save();
                ctx.globalAlpha = this.alpha;
                ctx.beginPath();
                ctx.arc(this.x, this.y, 2, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
                ctx.restore();
            }
            update() {
                this.velocity.x *= this.friction;
                this.velocity.y *= this.friction;
                this.velocity.y += this.gravity;
                this.x += this.velocity.x;
                this.y += this.velocity.y;
                this.alpha -= 0.01;
            }
        }

        const createFirework = (x: number, y: number, isMega = false) => {
            const colors = isMega ? ["#FFD700", "#FFF700", "#FFA500", "#FFFFFF"] : ["#ff0044", "#00ffcc", "#ffff00", "#ff00ff", "#0088ff", "#ffffff"];
            const color = colors[Math.floor(Math.random() * colors.length)];
            const particleCount = isMega ? 150 : 40;
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle(x, y, color));
            }
        };

        megaFireworkRef.current = () => {
            const count = 5;
            for (let i = 0; i < count; i++) {
                setTimeout(() => {
                    createFirework(Math.random() * canvas.width, Math.random() * canvas.height, true);
                }, i * 300);
            }
        };

        const animate = () => {
            ctx.fillStyle = "rgba(2, 6, 23, 0.2)"; // Slate-950 with trail
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            if (Math.random() < 0.03) {
                createFirework(Math.random() * canvas.width, Math.random() * (canvas.height * 0.7));
            }

            particles = particles.filter(p => p.alpha > 0);
            particles.forEach(p => {
                p.update();
                p.draw();
            });

            animationFrameId = requestAnimationFrame(animate);
        };

        animate();

        // Click to create firework
        const handleClick = (e: MouseEvent) => createFirework(e.clientX, e.clientY);
        window.addEventListener("click", handleClick);

        return () => {
            window.removeEventListener("resize", resize);
            window.removeEventListener("click", handleClick);
            cancelAnimationFrame(animationFrameId);
        };
    }, []);

    const copyToClipboard = (text: string) => {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                setCopied(true);
            }).catch(() => {
                fallbackCopy(text);
            });
        } else {
            fallbackCopy(text);
        }
    };

    const fallbackCopy = (text: string) => {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-9999px";
        textArea.style.top = "0";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            setCopied(true);
        } catch (err) {
            console.error('Fallback copy failed', err);
        }
        document.body.removeChild(textArea);
    };

    const handleShare = async () => {
        if (!userName.trim()) return;
        const baseUrl = window.location.origin + window.location.pathname;
        const link = `${baseUrl}?n=${encodeURIComponent(userName.trim())}&m=${currentWishIndex}`;
        setGeneratedLink(link);

        // Increment share count
        setSharesCount(prev => {
            const newCount = prev + 1;
            if (newCount >= 5 && !hasUnlockedSurprise) {
                setHasUnlockedSurprise(true);
                megaFireworkRef.current?.();
            }
            return newCount;
        });

        if (canShareNative) {
            try {
                await navigator.share({
                    title: 'Happy New Year 2026!',
                    text: `बधाई हो! ${userName} की तरफ से नया साल मुबारक! यहाँ क्लिक करें: `,
                    url: link,
                });
            } catch (err) {
                console.log('Share failed or cancelled', err);
                copyToClipboard(link);
                setTimeout(() => setCopied(false), 2500);
            }
        } else {
            copyToClipboard(link);
            setTimeout(() => setCopied(false), 2500);
        }
    };

    const cycleWish = () => {
        setCurrentWishIndex((prev) => (prev + 1) % WISHES.length);
        setGeneratedLink("");
    };

    return (
        <div className={`min-h-screen ${hasUnlockedSurprise ? 'bg-black' : 'bg-slate-950'} text-white relative font-sans scroll-smooth transition-all duration-1000`}>
            <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" />


            {/* Audio Toggle */}
            <button
                onClick={() => setIsMuted(!isMuted)}
                className="fixed bottom-6 right-6 z-50 bg-white/10 backdrop-blur-xl border border-white/20 p-4 rounded-full shadow-2xl hover:bg-white/20 transition-all active:scale-90 group"
                title={isMuted ? "Unmute Music" : "Mute Music"}
            >
                <span className="text-2xl group-hover:scale-110 transition-transform inline-block">
                    {isMuted ? "🔇" : "🔊"}
                </span>
                {!isMuted && (
                    <span className="absolute -top-1 -right-1 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-purple-500"></span>
                    </span>
                )}
            </button>

            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className={`absolute top-[-10%] left-[-10%] w-[60%] h-[60%] ${hasUnlockedSurprise ? 'bg-yellow-500/20' : 'bg-purple-600/10'} blur-[150px] rounded-full animate-slow-pulse`}></div>
                <div className={`absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] ${hasUnlockedSurprise ? 'bg-amber-600/20' : 'bg-blue-600/10'} blur-[150px] rounded-full animate-slow-pulse`} style={{ animationDelay: "2s" }}></div>
            </div>

            <section className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10 text-center space-y-12 overflow-hidden">
                <div className="w-full max-w-3xl space-y-10 animate-fade-in-up">
                    <div className="space-y-8">
                        {senderName && (
                            <div className="flex flex-col items-center space-y-3 animate-in slide-in-from-bottom-4 duration-1000">
                                <span className="text-slate-400 text-sm uppercase tracking-[0.3em] font-bold opacity-70">A Special Message From</span>
                                <p className="text-4xl md:text-6xl font-black bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl py-2">
                                    {senderName}
                                </p>
                            </div>
                        )}


                        <h1 className={`text-4xl md:text-8xl w-full font-[950] tracking-tighter leading-none bg-gradient-to-br ${hasUnlockedSurprise ? 'from-yellow-200 via-yellow-500 to-amber-600' : 'from-yellow-300 via-orange-400 to-red-600'} bg-clip-text text-transparent drop-shadow-[0_15px_15px_rgba(239,68,68,0.4)] animate-gradient-shift`}>
                            Happy New Year
                        </h1>
                        <h1 className={`text-5xl md:text-9xl w-full font-[950] tracking-tighter leading-none bg-gradient-to-br ${hasUnlockedSurprise ? 'from-yellow-200 via-yellow-500 to-amber-600' : 'from-yellow-300 via-orange-400 to-red-600'} bg-clip-text text-transparent drop-shadow-[0_15px_15px_rgba(239,68,68,0.4)] animate-gradient-shift mb-5 md:mb-10`}>2026</h1>

                        <div className="relative group max-w-2xl mx-auto">
                            <div className="absolute -inset-2 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                            <div className="relative bg-slate-900/40 backdrop-blur-3xl border border-white/10 p-8 md:p-12 rounded-[2rem] shadow-2xl">
                                <p className="text-2xl md:text-4xl text-slate-100 font-semibold italic leading-snug tracking-tight">
                                    "{hasUnlockedSurprise ? "आप हमारे सबसे खास दोस्त हैं! यह नया साल आपके लिए सोने जैसी चमक और असीम खुशियाँ लेकर आए। जय हिंद!" : WISHES[currentWishIndex]}"
                                </p>
                                <button
                                    onClick={cycleWish}
                                    className="mt-8 inline-flex items-center gap-3 text-sm font-bold text-white/80 hover:text-white transition-all bg-white/10 px-6 py-3 rounded-full border border-white/10 hover:border-purple-500/50 hover:bg-purple-500/20 active:scale-95 shadow-lg"
                                >
                                    <span>🔄</span> अगला संदेश देखें
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section id="create" className="min-h-screen flex flex-col items-center justify-center p-6 relative z-10 text-center bg-slate-950/50">
                <div className="w-full max-w-xl space-y-12">
                    <div className="space-y-4">
                        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                            {hasUnlockedSurprise ? "Congratulations !" : "अब आपकी बारी! ✨"}
                        </h2>
                        <p className="text-slate-400 text-lg md:text-xl max-w-md mx-auto leading-relaxed">
                            {hasUnlockedSurprise ? "आप 'Golden Club' के सदस्य बन गए हैं!" : "अपना नाम लिखकर 5 दोस्तों को शेयर करें..."}
                        </p>
                    </div>

                    {!hasUnlockedSurprise && generatedLink && (
                        <div className="w-full max-w-sm mx-auto space-y-3 animate-in fade-in slide-in-from-bottom-2">
                            <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
                                <span>Surprise Progress</span>
                                <span className="text-purple-400">{sharesCount}/5 SHARES</span>
                            </div>
                            <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/10">
                                <div
                                    className="h-full bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-500 shadow-[0_0_15px_rgba(147,51,234,0.5)]"
                                    style={{ width: `${(sharesCount / 5) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    )}

                    <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/10 p-10 md:p-12 rounded-[3rem] shadow-2xl space-y-8 relative overflow-hidden group">
                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30"></div>

                        <div className="space-y-6">
                            <input
                                type="text"
                                placeholder="यहाँ अपना नाम लिखें..."
                                value={userName}
                                onChange={(e) => setUserName(e.target.value)}
                                className="w-full bg-slate-800/40 border border-white/10 rounded-2xl px-8 py-6 focus:ring-4 focus:ring-purple-500/20 focus:border-purple-500/50 focus:outline-none transition-all placeholder:text-slate-600 text-center md:text-2xl text-md font-black italic shadow-inner"
                            />

                            <div className="space-y-6">
                                {!generatedLink ? (
                                    <button
                                        onClick={handleShare}
                                        disabled={!userName.trim()}
                                        className="w-full bg-white text-slate-950 hover:bg-slate-200 disabled:opacity-50 disabled:cursor-not-allowed font-[900] text-md md:text-2xl py-7 px-8 rounded-[2.5rem] transition-all shadow-[0_20px_40px_rgba(255,255,255,0.15)] active:scale-95 flex items-center justify-center gap-4 group"
                                    >
                                        <span>अपना लिंक और कार्ड बनाएं</span>
                                    </button>
                                ) : (
                                    <div className="space-y-8 animate-in fade-in zoom-in-95 duration-700">
                                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                            {/* WhatsApp */}
                                            <a
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                href={`https://wa.me/?text=${encodeURIComponent(`बधाई हो! ${userName} की तरफ से नया साल मुबारक! यहाँ क्लिक करें: `)}${encodeURIComponent(generatedLink)}`}
                                                className="flex flex-col items-center justify-center gap-3 bg-[#25D366]/10 hover:bg-[#25D366]/20 border border-[#25D366]/30 p-6 rounded-3xl transition-all group active:scale-95"
                                            >
                                                <span className="text-4xl group-hover:scale-110 transition-transform">📱</span>
                                                <span className="text-xs font-bold uppercase tracking-widest text-[#25D366]">WhatsApp</span>
                                            </a>

                                            {/* Telegram */}
                                            <a
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                href={`https://t.me/share/url?url=${encodeURIComponent(generatedLink)}&text=${encodeURIComponent(`बधाई हो! ${userName} की तरफ से नया साल मुबारक!`)}`}
                                                className="flex flex-col items-center justify-center gap-3 bg-[#0088cc]/10 hover:bg-[#0088cc]/20 border border-[#0088cc]/30 p-6 rounded-3xl transition-all group active:scale-95"
                                            >
                                                <span className="text-4xl group-hover:scale-110 transition-transform">✈️</span>
                                                <span className="text-xs font-bold uppercase tracking-widest text-[#0088cc]">Telegram</span>
                                            </a>

                                            {/* Facebook */}
                                            <a
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(generatedLink)}`}
                                                className="flex flex-col items-center justify-center gap-3 bg-[#1877F2]/10 hover:bg-[#1877F2]/20 border border-[#1877F2]/30 p-6 rounded-3xl transition-all group active:scale-95"
                                            >
                                                <span className="text-4xl group-hover:scale-110 transition-transform">📘</span>
                                                <span className="text-xs font-bold uppercase tracking-widest text-[#1877F2]">Facebook</span>
                                            </a>

                                            {/* X / Twitter */}
                                            <a
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(generatedLink)}&text=${encodeURIComponent(`बधाई हो! ${userName} की तरफ से नया साल मुबारक!`)}`}
                                                className="flex flex-col items-center justify-center gap-3 bg-white/5 hover:bg-white/10 border border-white/10 p-6 rounded-3xl transition-all group active:scale-95"
                                            >
                                                <span className="text-4xl group-hover:scale-110 transition-transform">✖️</span>
                                                <span className="text-xs font-bold uppercase tracking-widest text-slate-400">X / Twitter</span>
                                            </a>

                                            {/* Native Share */}
                                            {canShareNative && (
                                                <button
                                                    onClick={handleShare}
                                                    className="flex flex-col items-center justify-center gap-3 bg-purple-600/10 hover:bg-purple-600/20 border border-purple-600/30 p-6 rounded-3xl transition-all group active:scale-95"
                                                >
                                                    <span className="text-4xl group-hover:scale-110 transition-transform">📤</span>
                                                    <span className="text-xs font-bold uppercase tracking-widest text-purple-400">More Apps</span>
                                                </button>
                                            )}

                                            {/* Copy Link */}
                                            <button
                                                onClick={() => copyToClipboard(generatedLink)}
                                                className={`flex flex-col items-center justify-center gap-3 ${copied ? 'bg-green-600/20 border-green-500/50' : 'bg-white/5 border-white/10'} p-6 rounded-3xl transition-all group active:scale-95`}
                                            >
                                                <span className="text-4xl group-hover:scale-110 transition-transform">{copied ? '✅' : '🔗'}</span>
                                                <span className={`text-xs font-bold uppercase tracking-widest ${copied ? 'text-green-400' : 'text-slate-400'}`}>
                                                    {copied ? 'Copied!' : 'Copy Link'}
                                                </span>
                                            </button>
                                        </div>

                                        <div className="flex flex-col items-center space-y-4">
                                            <p className="text-sm font-bold text-green-400 animate-pulse uppercase tracking-widest">लिंक तैयार है! अब शेयर करें 👆</p>
                                            <button
                                                onClick={() => { setGeneratedLink(""); setUserName(""); }}
                                                className="text-md text-slate-500 hover:text-slate-300 transition-colors underline underline-offset-4"
                                            >
                                                नया नाम लिखें
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {generatedLink && (
                            <div className="mt-8 animate-in fade-in slide-in-from-top-4 duration-1000">
                                <p className="text-[10px] text-slate-300 font-mono truncate max-w-xs mx-auto">{generatedLink}</p>
                            </div>
                        )}
                    </div>

                    <div className="pt-12 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 via-amber-500 to-orange-600 text-white px-10 py-5 rounded-[2rem] font-black text-xl shadow-[0_20px_40px_rgba(245,158,11,0.3)] hover:scale-105 hover:shadow-[0_25px_50px_rgba(245,158,11,0.4)] transition-all active:scale-95 group relative overflow-hidden"
                        >
                            <span className="relative z-10 flex items-center gap-3">
                                <span className="text-2xl animate-bounce">🎁</span>
                                Open New Year Gift
                            </span>
                        </Link>
                        <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em] font-bold opacity-50">Discover Coding Magic at Think And Code</p>
                    </div>

                    <div className="pt-8 space-y-2 opacity-30 group">
                        <p className="text-white text-[10px] font-mono uppercase tracking-[0.4em]">
                            Think And Code • 2026 Special
                        </p>
                        <p className="text-white text-[9px] italic">Made with love for every developer</p>
                    </div>
                </div>
            </section>

            <style jsx global>{`
                @keyframes slow-pulse {
                    0%, 100% { opacity: 0.1; transform: scale(1); }
                    50% { opacity: 0.2; transform: scale(1.1); }
                }
                @keyframes gradient-shift {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(30px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slow-pulse { animation: slow-pulse 10s ease-in-out infinite; }
                .animate-gradient-shift { background-size: 200% 200%; animation: gradient-shift 5s ease infinite; }
                .animate-fade-in-up { animation: fade-in-up 1s cubic-bezier(0.16, 1, 0.3, 1) forwards; }
                
                html {
                    scroll-behavior: smooth;
                }
            `}</style>
        </div>
    );
}
