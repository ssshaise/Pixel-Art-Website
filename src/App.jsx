import React, { useState, useEffect, useRef, createContext, useContext } from 'react';
import { ChevronsLeft, ChevronsRight, User, Mail, Briefcase, GitBranch, Award, GraduationCap, Code, Star, ExternalLink, Moon, Sun, BookOpen, Cpu, Database, Cloud, Cog, Zap, Linkedin, Github, Globe, ArrowLeft, Image as ImageIcon } from 'lucide-react';

const ThemeContext = createContext('dark');

// --- Mock Data ---
const personalInfo = {
    name: "Ruchir Srivastava",
    title: "Data Scientist / Full Stack Developer",
    location: "New Delhi, IN",
};

const aboutMe = {
    icon: <User />,
    title: "About Me",
    points: [
        "Data Scientist - AI Engineer",
        "Full Stack Developer",
        "prev - ML intern @ MmtBioEnzymes",
        "based in new delhi",
        "builds ai solutions for real-world problems",
        "loves ai, machine learning & cats",
        "obsessed with solving real-world problems",
    ],
};

const contactInfo = {
    icon: <Mail />,
    title: "Contact",
    description: "I'm always open to new opportunities and collaborations. Feel free to reach out!",
    email: "work.sruchir@gmail.com",
    linkedin: "https://www.linkedin.com//in/ruchir-srivastava-a6b568282/",
    github: "https://github.com/ssshaise",
    website: "https://example.com"
};

const experiences = [
    {
        role: "ML Intern",
        company: "Mamta BioEnzymes | New Delhi, IN",
        duration: "Jan 2025 - April 2025",
        description: "At Mamta BioEnzymes, I contributed to projects aimed at enhancing production efficiency and disease monitoring using machine learning.",
    },
    {
        role: "Web Dev Intern",
        company: "Neuramonks | New Delhi, IN",
        duration: "Jan 2024 - March 2024",
        description: "Worked with the dev team to build user-friendly web apps using ReactJS. Wrote clean code, handled integration and debugging, and contributed to code reviews. Enhanced skills in React, JavaScript, HTML/CSS, and RESTful APIs.",
    },
];

const projects = [
    {
        slug: "glance",
        title: "Glance",
        tagline: "A context-aware multimodal AI companion that understands what's on your screen.",
        description: "Glance is a Windows AI desktop assistant that uses text, images, PDFs, and voice to provide context-aware, step-by-step explanations of what you're viewing.",
        tags: ["Electron", "LangGraph", "Python", "LangChain"],
        repoUrl: "https://github.com/ssshaise/Glance",
        story: {
            problem: "Switching tabs to copy-paste screenshots, equations, or paragraphs into a chat window breaks focus whenever you are reading papers, docs, or debugging code.",
            journey: "I built Glance as a lightweight Windows desktop companion pairing Electron and React for instant capture shortcuts (Alt+G for text, Alt+Shift+G for region capture) with a FastAPI and LangGraph backend that supports images, PDFs, and voice input.",
            outcome: "Instead of generic answers, Glance stays grounded in your active window and delivers intuition-first, step-by-step explanations right where you are working."
        },
        showcase: {
            image: "",
            caption: "Demo in Progress",
            demoUrl: ""
        }
    },
    {
        slug: "researchgpt",
        title: "ReasearchGpt",
        tagline: "Turning dense PDFs, images, and notes into fast, conversational research.",
        description: "Built and deployed an AI chatbot using LangChain for fast, accurate document analysis across PDFs, images, and text with FAISS-based retrieval.",
        tags: ["Python", "LangChain", "Streamlit", "FAISS"],
        repoUrl: "https://github.com/ssshaise/Doc-Analysis-and-Theme-Synthesis-CB",
        story: {
            problem: "Going through large collections of research documents, PDFs, and scanned notes manually makes synthesizing themes and finding specific answers slow and repetitive.",
            journey: "Using LangChain and FAISS vector retrieval wrapped in a Streamlit interface, I wired up a pipeline that indexes uploaded PDFs, images, and text for grounded Q&A.",
            outcome: "The result is an interactive assistant that quickly retrieves relevant context and helps synthesize themes across multiple documents in one place."
        },
        showcase: {
            image: "",
            caption: "Demo in Progress",
            demoUrl: ""
        }
    },
    {
        slug: "rcie",
        title: "Real-Time Causal Inference Engine",
        tagline: "Answering \"What if?\" questions beyond surface-level correlations.",
        description: "Real-Time Causal Inference Engine (RCIE) is a research-grade decision support system designed to answer - What If? questions.",
        tags: ["Python", "PyTorch", "sklearn", "causalml", "torch-SEM", "FastAPI"],
        repoUrl: "https://github.com/ssshaise/Real-Time-Causal-Inference-Engine",
        story: {
            problem: "Standard predictive models excel at spotting correlations, but real-world decisions depend on understanding what actually happens when you intervene.",
            journey: "I designed RCIE around structural equation modeling and causal inference tooling — combining PyTorch, torch-SEM, scikit-learn, and causalml behind a FastAPI service.",
            outcome: "It serves as a research-grade decision support engine built to reason about counterfactuals and answer real-time \"What if?\" questions."
        },
        showcase: {
            image: "",
            caption: "Demo in Progress",
            demoUrl: ""
        }
    },
];

const education = {
    degree: "Bachelors Degree in Computer Science",
    college: "Jaypee Institute of Information Technology",
    location: "Noida, UP, IN",
    duration: "July 2023 - Present"
};

const skills = [
    {
        category: "Languages",
        icon: <Code size={20} className="text-purple-400" />,
        items: ["Python", "SQL", "C++", "JavaScript", "TypeScript", "Ruby", "Java"]

    },
    {
        category: "AI/ML",
        icon: <Zap size={20} className="text-blue-400" />,
        items: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "NLTK", "LangChain"]

    },
    {
        category: "Frontend",
        icon: <Cpu size={20} className="text-green-400" />,
        items: ["React.js", "Next.js", "Tailwind", "Streamlit"]
    },
    {
        category: "Backend",
        icon: <Cloud size={20} className="text-blue-400" />,
        items: ["Node.js", "Express.js", "FastAPI", "Flask"]
    },
    {
        category: "Database",
        icon: <Database size={20} className="text-yellow-400" />,
        items: ["MongoDB", "PostgreSQL", "Supabase"]
    },
    {
        category: "DevOps",
        icon: <Cog size={20} className="text-red-400" />,
        items: ["AWS", "Docker", "Vercel", "CI/CD"]
    },

];

const achievements = [
    {
        icon: <Award size={20} className="text-yellow-400" />,
        title: "Applied Data Science with Python Specialization",
        description: "University of Michigan",
    },
    {
        icon: <Star size={20} className="text-yellow-400" />,
        title: "Data science Fundamentals with Python and SQL",
        description: "IBM",
    },
    {
        icon: <Star size={20} className="text-yellow-400" />,
        title: "Machine Learning A-Z",
        description: "Udemy - Kirill Eremenko",
    },
    {
        icon: <Star size={20} className="text-yellow-400" />,
        title: "Deep Learning A-Z",
        description: "Udemy - Kirill Eremenko",
    }
]

const latestPosts = [
    {
        date: "May 20, 2024",
        title: "From Correlation to Causation: Building a Real-Time Causal Inference Engine in Python",
        image: "https://i.postimg.cc/BQfmdKvH/img4.png",
        link: "https://medium.com/@ruchir412393/from-correlation-to-causation-building-a-real-time-causal-inference-engine-in-python-7eb2033c3008"
    }
];


// --- Pixel Art FX Components ---
const PixelWorldCanvas = ({ theme }) => {
    const canvasRef = useRef(null);
    const themeRef = useRef(theme);
    themeRef.current = theme;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const SCALE = 4;
        let W = 0;
        let H = 0;
        let rafId = null;
        let lastFrame = 0;
        const FRAME_MS = 1000 / 16; // crisp 16 FPS pixel-art cadence

        const resize = () => {
            W = Math.max(120, Math.ceil(window.innerWidth / SCALE));
            H = Math.max(80, Math.ceil(window.innerHeight / SCALE));
            canvas.width = W;
            canvas.height = H;
            ctx.imageSmoothingEnabled = false;
        };
        resize();

        // Seed stars/sparkles
        const stars = Array.from({ length: 24 }, (_, i) => ({
            x: Math.floor(((i * 73 + 17) % 97) / 97 * W),
            y: Math.floor(((i * 41 + 11) % 89) / 89 * H * 0.85),
            phase: (i * 0.7) % 6.28,
            speed: 0.06 + (i % 4) * 0.025,
            big: i % 5 === 0,
        }));

        // Seed dark-mode rain drops
        const drops = Array.from({ length: 22 }, (_, i) => ({
            x: Math.random() * W,
            y: Math.random() * H,
            vy: 3.6 + (i % 3) * 1.1,
            len: 3 + (i % 2) * 2,
        }));
        const splashes = [];

        // Seed shooting stars (dark mode)
        const meteors = [];
        let meteorTimer = 28;

        // Seed light-mode petals
        const petals = Array.from({ length: 18 }, (_, i) => ({
            x: Math.random() * W,
            y: Math.random() * H,
            vy: 0.32 + (i % 3) * 0.14,
            sway: i * 0.9,
            color: i % 3 === 0 ? '#f9a8d4' : i % 3 === 1 ? '#f5d0fe' : '#fef3c7',
        }));

        // Seed light-mode pixel birds
        const birds = Array.from({ length: 5 }, (_, i) => ({
            x: (i / 5) * W + Math.random() * 20,
            y: 12 + (i % 3) * 16 + Math.random() * 8,
            vx: 0.45 + (i % 3) * 0.12,
            flapOffset: i * 3,
        }));

        const drawCrossSparkle = (x, y, color, bright) => {
            ctx.fillStyle = color;
            const ix = Math.round(x);
            const iy = Math.round(y);
            ctx.fillRect(ix, iy, 1, 1);
            if (bright) {
                ctx.fillRect(ix - 1, iy, 1, 1);
                ctx.fillRect(ix + 1, iy, 1, 1);
                ctx.fillRect(ix, iy - 1, 1, 1);
                ctx.fillRect(ix, iy + 1, 1, 1);
            }
        };

        const renderFrame = (tick) => {
            const isDark = themeRef.current === 'dark';
            ctx.clearRect(0, 0, W, H);

            if (isDark) {
                // Twinkling stars / fireflies
                for (let i = 0; i < stars.length; i++) {
                    const s = stars[i];
                    const pulse = Math.sin(tick * s.speed + s.phase);
                    if (pulse > -0.25) {
                        const color = ['#818cf8', '#38bdf8', '#fde68a', '#c084fc'][i % 4];
                        ctx.globalAlpha = pulse > 0.55 ? 0.95 : 0.45;
                        drawCrossSparkle(s.x, s.y, color, s.big && pulse > 0.6);
                    }
                }
                ctx.globalAlpha = 1;

                // Shooting stars / pixel comets
                meteorTimer--;
                if (meteorTimer <= 0 && meteors.length < 2) {
                    meteors.push({
                        x: Math.floor(Math.random() * W * 0.7),
                        y: Math.floor(Math.random() * H * 0.25),
                        vx: 4.5 + Math.random() * 2,
                        vy: 2.2 + Math.random() * 1.2,
                        life: 0,
                        maxLife: 22 + Math.floor(Math.random() * 14),
                    });
                    meteorTimer = 42 + Math.floor(Math.random() * 50);
                }
                for (let i = meteors.length - 1; i >= 0; i--) {
                    const m = meteors[i];
                    m.x += m.vx;
                    m.y += m.vy;
                    m.life++;
                    const tailSteps = 8;
                    for (let t = tailSteps; t >= 0; t--) {
                        const tx = Math.round(m.x - m.vx * t * 0.55);
                        const ty = Math.round(m.y - m.vy * t * 0.55);
                        ctx.globalAlpha = Math.max(0, (1 - t / (tailSteps + 1)) * (1 - m.life / m.maxLife));
                        ctx.fillStyle = t === 0 ? '#f8fafc' : t < 3 ? '#7dd3fc' : '#818cf8';
                        ctx.fillRect(tx, ty, t === 0 ? 2 : 1, t === 0 ? 2 : 1);
                    }
                    if (m.life >= m.maxLife || m.x > W + 10 || m.y > H + 10) {
                        meteors.splice(i, 1);
                    }
                }
                ctx.globalAlpha = 1;

                // Crisp pixel rain + bottom splashes
                ctx.fillStyle = 'rgba(148, 163, 184, 0.34)';
                for (let i = 0; i < drops.length; i++) {
                    const d = drops[i];
                    d.y += d.vy;
                    d.x -= 0.45;
                    ctx.fillRect(Math.round(d.x), Math.round(d.y), 1, d.len);
                    if (d.y >= H - 2) {
                        if (splashes.length < 18) {
                            splashes.push({ x: Math.round(d.x), y: H - 2, life: 0 });
                        }
                        d.y = -Math.random() * 20;
                        d.x = Math.random() * (W + 25);
                    }
                }
                ctx.fillStyle = 'rgba(186, 230, 253, 0.55)';
                for (let i = splashes.length - 1; i >= 0; i--) {
                    const sp = splashes[i];
                    sp.life++;
                    const spread = sp.life;
                    ctx.globalAlpha = Math.max(0, 1 - sp.life / 5);
                    ctx.fillRect(sp.x - spread, sp.y - Math.max(0, 2 - sp.life), 1, 1);
                    ctx.fillRect(sp.x + spread, sp.y - Math.max(0, 2 - sp.life), 1, 1);
                    if (sp.life >= 5) splashes.splice(i, 1);
                }
                ctx.globalAlpha = 1;
            } else {
                // Light mode: twinkling pastel 4-point pixel sparkles
                for (let i = 0; i < stars.length; i++) {
                    const s = stars[i];
                    const pulse = Math.sin(tick * s.speed + s.phase);
                    if (pulse > 0.1) {
                        const color = i % 2 === 0 ? '#ffffff' : '#fef3c7';
                        ctx.globalAlpha = pulse > 0.65 ? 0.95 : 0.5;
                        drawCrossSparkle(s.x, s.y * 0.72, color, s.big && pulse > 0.55);
                    }
                }
                ctx.globalAlpha = 1;

                // Gliding pixel birds (2-frame V wings)
                for (let i = 0; i < birds.length; i++) {
                    const b = birds[i];
                    b.x += b.vx;
                    if (b.x > W + 12) {
                        b.x = -10;
                        b.y = 10 + Math.floor(Math.random() * H * 0.32);
                    }
                    const bx = Math.round(b.x);
                    const by = Math.round(b.y + Math.sin((tick + b.flapOffset) * 0.18) * 1.5);
                    const wingUp = Math.floor((tick + b.flapOffset) / 5) % 2 === 0;
                    ctx.fillStyle = '#3b0764';
                    ctx.globalAlpha = 0.68;
                    ctx.fillRect(bx, by, 2, 1);
                    if (wingUp) {
                        ctx.fillRect(bx - 1, by - 1, 1, 1);
                        ctx.fillRect(bx - 2, by - 2, 1, 1);
                        ctx.fillRect(bx + 2, by - 1, 1, 1);
                        ctx.fillRect(bx + 3, by - 2, 1, 1);
                    } else {
                        ctx.fillRect(bx - 1, by + 1, 1, 1);
                        ctx.fillRect(bx + 2, by + 1, 1, 1);
                    }
                }
                ctx.globalAlpha = 1;

                // Drifting sakura / lavender pixel petals
                for (let i = 0; i < petals.length; i++) {
                    const p = petals[i];
                    p.y += p.vy;
                    p.x += Math.sin(tick * 0.08 + p.sway) * 0.35 + 0.18;
                    if (p.y > H + 3 || p.x > W + 4) {
                        p.y = -3;
                        p.x = Math.random() * W;
                    }
                    ctx.fillStyle = p.color;
                    ctx.fillRect(Math.round(p.x), Math.round(p.y), i % 4 === 0 ? 2 : 1, 1);
                }
            }
        };

        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let tick = 0;
        renderFrame(tick);

        if (!reduceMotion) {
            const loop = (now) => {
                if (now - lastFrame >= FRAME_MS) {
                    lastFrame = now;
                    tick++;
                    renderFrame(tick);
                }
                rafId = requestAnimationFrame(loop);
            };
            rafId = requestAnimationFrame(loop);
        }

        const handleResize = () => {
            resize();
            renderFrame(tick);
        };
        window.addEventListener('resize', handleResize);
        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 0, imageRendering: 'pixelated', contain: 'strict' }}
        />
    );
};

// Roaming 16-bit Pixel Black Cat Companion along the bottom edge
const PixelRoamingCat = ({ theme }) => {
    const canvasRef = useRef(null);
    const themeRef = useRef(theme);
    themeRef.current = theme;

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const SCALE = 3;
        const BAR_H = 26; // internal px (78px screen height)
        let W = 0;
        let rafId = null;
        let lastFrame = 0;
        const FRAME_MS = 1000 / 12; // authentic 12 FPS sprite cadence

        const resize = () => {
            W = Math.max(120, Math.ceil(window.innerWidth / SCALE));
            canvas.width = W;
            canvas.height = BAR_H;
            ctx.imageSmoothingEnabled = false;
        };
        resize();

        const state = {
            x: Math.min(80, W * 0.25),
            dir: 1,
            mode: 'walk', // walk | sit | sleep | chase | hop
            timer: 55,
            pointerX: null,
            pointerNear: false,
            hopY: 0,
            hopVy: 0,
            hearts: [],
            zs: [],
        };

        const handleMouseMove = (e) => {
            state.pointerX = e.clientX / SCALE;
            state.pointerNear = e.clientY > window.innerHeight - 150;
        };
        const handleMouseLeave = () => {
            state.pointerNear = false;
        };
        const handleClick = (e) => {
            const cx = e.clientX / SCALE;
            const cy = (e.clientY - (window.innerHeight - BAR_H * SCALE)) / SCALE;
            if (cy >= 0 && cy <= BAR_H && cx >= state.x - 10 && cx <= state.x + 14) {
                state.mode = 'hop';
                state.hopVy = -3.4;
                state.hopY = 0;
                state.timer = 24;
                for (let i = 0; i < 3; i++) {
                    state.hearts.push({
                        x: state.x + (i - 1) * 5,
                        y: BAR_H - 14 - i * 2,
                        vx: (i - 1) * 0.35,
                        vy: -0.75 - i * 0.15,
                        life: 0,
                    });
                }
            }
        };

        const drawHeart = (x, y, color) => {
            const ix = Math.round(x);
            const iy = Math.round(y);
            ctx.fillStyle = color;
            ctx.fillRect(ix - 2, iy, 2, 1);
            ctx.fillRect(ix + 1, iy, 2, 1);
            ctx.fillRect(ix - 3, iy + 1, 7, 1);
            ctx.fillRect(ix - 2, iy + 2, 5, 1);
            ctx.fillRect(ix - 1, iy + 3, 3, 1);
            ctx.fillRect(ix, iy + 4, 1, 1);
        };

        const drawZ = (x, y, color) => {
            const ix = Math.round(x);
            const iy = Math.round(y);
            ctx.fillStyle = color;
            ctx.fillRect(ix, iy, 3, 1);
            ctx.fillRect(ix + 1, iy + 1, 1, 1);
            ctx.fillRect(ix, iy + 2, 3, 1);
        };

        const drawCat = (tick, isDark) => {
            const eyeColor = isDark ? '#fde047' : '#e879f9';
            const body = '#0f172a';
            const shade = '#1e293b';
            const rim = '#475569';
            const baseY = BAR_H - 3 + Math.round(state.hopY);
            const cx = Math.round(state.x);
            const frame = Math.floor(tick / 3) % 2;

            // Ground shadow
            ctx.fillStyle = 'rgba(2, 6, 23, 0.35)';
            ctx.fillRect(cx - 5, BAR_H - 2, 11, 1);

            ctx.save();
            ctx.translate(cx, baseY);
            if (state.dir < 0) ctx.scale(-1, 1);

            if (state.mode === 'sleep') {
                // Curled sleeping cat
                ctx.fillStyle = body;
                ctx.fillRect(-5, -4, 10, 4);
                ctx.fillRect(-4, -5, 8, 1);
                // Ears
                ctx.fillRect(2, -7, 1, 2);
                ctx.fillRect(4, -6, 1, 1);
                // Subtle back sheen
                ctx.fillStyle = rim;
                ctx.fillRect(-3, -4, 5, 1);
                // Curled tail
                ctx.fillStyle = shade;
                ctx.fillRect(-6, -2, 2, 2);
                // Closed eye line
                ctx.fillStyle = eyeColor;
                ctx.fillRect(3, -3, 2, 1);
            } else {
                const bodyBob = (state.mode === 'walk' || state.mode === 'chase') && frame === 1 ? -1 : 0;
                // Tail (2-frame wag)
                ctx.fillStyle = body;
                if (frame === 0) {
                    ctx.fillRect(-6, -4 + bodyBob, 2, 1);
                    ctx.fillRect(-7, -6 + bodyBob, 1, 2);
                    ctx.fillRect(-8, -8 + bodyBob, 1, 2);
                } else {
                    ctx.fillRect(-6, -5 + bodyBob, 2, 1);
                    ctx.fillRect(-7, -7 + bodyBob, 1, 2);
                    ctx.fillRect(-6, -9 + bodyBob, 1, 2);
                }
                // Body
                ctx.fillStyle = body;
                ctx.fillRect(-4, -5 + bodyBob, 8, 4);
                ctx.fillStyle = rim;
                ctx.fillRect(-3, -5 + bodyBob, 5, 1);
                // Legs (walk cycle or seated)
                ctx.fillStyle = shade;
                if (state.mode === 'walk' || state.mode === 'chase') {
                    if (frame === 0) {
                        ctx.fillRect(-3, -1, 2, 2);
                        ctx.fillRect(2, -1, 2, 2);
                    } else {
                        ctx.fillRect(-4, -1, 2, 2);
                        ctx.fillRect(1, -1, 2, 2);
                    }
                } else {
                    ctx.fillRect(-3, -1, 2, 2);
                    ctx.fillRect(2, -1, 2, 2);
                }
                // Head
                ctx.fillStyle = body;
                ctx.fillRect(0, -10 + bodyBob, 7, 5);
                ctx.fillRect(1, -11 + bodyBob, 5, 1);
                // Ears
                ctx.fillRect(0, -12 + bodyBob, 2, 2);
                ctx.fillRect(5, -12 + bodyBob, 2, 2);
                ctx.fillStyle = isDark ? '#334155' : '#f0abfc';
                ctx.fillRect(1, -11 + bodyBob, 1, 1);
                ctx.fillRect(5, -11 + bodyBob, 1, 1);
                // Eyes (blink periodically)
                const blinking = tick % 34 >= 31;
                ctx.fillStyle = eyeColor;
                if (blinking) {
                    ctx.fillRect(2, -7 + bodyBob, 1, 1);
                    ctx.fillRect(5, -7 + bodyBob, 1, 1);
                } else {
                    ctx.fillRect(2, -8 + bodyBob, 1, 2);
                    ctx.fillRect(5, -8 + bodyBob, 1, 2);
                }
            }
            ctx.restore();
        };

        const step = (tick) => {
            const isDark = themeRef.current === 'dark';
            ctx.clearRect(0, 0, W, BAR_H);

            if (state.mode === 'hop') {
                state.hopY += state.hopVy;
                state.hopVy += 0.65;
                if (state.hopY >= 0) {
                    state.hopY = 0;
                    state.hopVy = 0;
                    state.mode = 'sit';
                    state.timer = 26;
                }
            } else if (state.pointerNear && state.pointerX !== null) {
                const dx = state.pointerX - state.x;
                if (Math.abs(dx) > 10) {
                    state.dir = dx > 0 ? 1 : -1;
                    state.mode = 'chase';
                    state.x += state.dir * 2.2;
                } else {
                    state.mode = 'sit';
                }
            } else {
                state.timer--;
                if (state.mode === 'chase') {
                    state.mode = 'walk';
                    state.timer = 50;
                }
                if (state.mode === 'walk') {
                    state.x += state.dir * 1.1;
                    if (state.x < 14) { state.x = 14; state.dir = 1; }
                    if (state.x > W - 14) { state.x = W - 14; state.dir = -1; }
                }
                if (state.timer <= 0) {
                    const roll = Math.random();
                    if (roll < 0.5) {
                        state.mode = 'walk';
                        if (Math.random() < 0.45) state.dir *= -1;
                        state.timer = 50 + Math.floor(Math.random() * 60);
                    } else if (roll < 0.8) {
                        state.mode = 'sit';
                        state.timer = 35 + Math.floor(Math.random() * 40);
                    } else {
                        state.mode = 'sleep';
                        state.timer = 65 + Math.floor(Math.random() * 50);
                    }
                }
            }

            if (state.mode === 'sleep' && tick % 14 === 0 && state.zs.length < 3) {
                state.zs.push({ x: state.x + state.dir * 4, y: BAR_H - 9, life: 0 });
            }

            drawCat(tick, isDark);

            // Floating Zzz
            for (let i = state.zs.length - 1; i >= 0; i--) {
                const z = state.zs[i];
                z.y -= 0.45;
                z.x += 0.2;
                z.life++;
                ctx.globalAlpha = Math.max(0, 1 - z.life / 24);
                drawZ(z.x, z.y, isDark ? '#93c5fd' : '#f5d0fe');
                if (z.life >= 24) state.zs.splice(i, 1);
            }
            ctx.globalAlpha = 1;

            // Floating pixel hearts
            for (let i = state.hearts.length - 1; i >= 0; i--) {
                const h = state.hearts[i];
                h.x += h.vx;
                h.y += h.vy;
                h.life++;
                ctx.globalAlpha = Math.max(0, 1 - h.life / 18);
                drawHeart(h.x, h.y, isDark ? '#f472b6' : '#e879f9');
                if (h.life >= 18) state.hearts.splice(i, 1);
            }
            ctx.globalAlpha = 1;
        };

        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let tick = 0;
        if (reduceMotion) {
            state.mode = 'sleep';
            step(tick);
        } else {
            const loop = (now) => {
                if (now - lastFrame >= FRAME_MS) {
                    lastFrame = now;
                    tick++;
                    step(tick);
                }
                rafId = requestAnimationFrame(loop);
            };
            rafId = requestAnimationFrame(loop);
        }

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        document.addEventListener('mouseleave', handleMouseLeave);
        window.addEventListener('click', handleClick);
        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            window.removeEventListener('resize', resize);
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseleave', handleMouseLeave);
            window.removeEventListener('click', handleClick);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed bottom-0 left-0 right-0 w-full pointer-events-none"
            style={{ height: '78px', zIndex: 30, imageRendering: 'pixelated', contain: 'strict' }}
        />
    );
};

// Retro RPG pixel-block wipe triggered when switching themes or returning to Home
const PixelThemeWipe = ({ wipeId, color, mode = 'diagonal', onMidpoint }) => {
    const canvasRef = useRef(null);
    const midpointRef = useRef(onMidpoint);
    midpointRef.current = onMidpoint;

    useEffect(() => {
        if (!wipeId) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
            if (midpointRef.current) midpointRef.current();
            return;
        }

        const COLS = 16;
        const ROWS = 10;
        canvas.width = COLS;
        canvas.height = ROWS;
        canvas.style.display = 'block';
        ctx.imageSmoothingEnabled = false;

        let swapped = false;
        let rafId = null;
        const start = performance.now();
        const DURATION = mode === 'center-out' ? 280 : 460;
        const cx = (COLS - 1) / 2;
        const cy = (ROWS - 1) / 2;
        const maxDist = cx + cy;

        const animate = (now) => {
            const p = Math.min(1, (now - start) / DURATION);
            ctx.clearRect(0, 0, COLS, ROWS);
            ctx.fillStyle = color;

            if (mode === 'center-out') {
                // Fast pixel-block diamond uncover from center outward revealing the home page
                for (let y = 0; y < ROWS; y++) {
                    for (let x = 0; x < COLS; x++) {
                        const dist = (Math.abs(x - cx) + Math.abs(y - cy)) / maxDist;
                        if (p < dist * 0.92 + 0.05) {
                            ctx.fillRect(x, y, 1, 1);
                        }
                    }
                }
            } else if (p < 0.5) {
                const t = p * 2; // 0 -> 1 cover diagonally from top-right
                for (let y = 0; y < ROWS; y++) {
                    for (let x = 0; x < COLS; x++) {
                        const order = ((COLS - 1 - x) + y) / (COLS + ROWS - 2);
                        if (t >= order * 0.85) {
                            ctx.fillRect(x, y, 1, 1);
                        }
                    }
                }
            } else {
                if (!swapped) {
                    swapped = true;
                    if (midpointRef.current) midpointRef.current();
                }
                const t = (p - 0.5) * 2; // 0 -> 1 uncover diagonally
                for (let y = 0; y < ROWS; y++) {
                    for (let x = 0; x < COLS; x++) {
                        const order = ((COLS - 1 - x) + y) / (COLS + ROWS - 2);
                        if (t < order * 0.85) {
                            ctx.fillRect(x, y, 1, 1);
                        }
                    }
                }
            }

            if (p < 1) {
                rafId = requestAnimationFrame(animate);
            } else {
                ctx.clearRect(0, 0, COLS, ROWS);
                canvas.style.display = 'none';
            }
        };

        rafId = requestAnimationFrame(animate);
        return () => {
            if (rafId) cancelAnimationFrame(rafId);
            canvas.style.display = 'none';
        };
    }, [wipeId, color, mode]);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="fixed inset-0 w-full h-full pointer-events-none"
            style={{ zIndex: 9998, display: 'none', imageRendering: 'pixelated' }}
        />
    );
};

// Opt-in Subtle Pixel Cursor Trail
const PixelCursorTrail = ({ enabled, theme }) => {
    useEffect(() => {
        if (!enabled) return;
        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) return;

        const container = document.createElement('div');
        container.setAttribute('aria-hidden', 'true');
        container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9997;overflow:hidden;';
        document.body.appendChild(container);

        const palette = theme === 'dark'
            ? ['#818cf8', '#38bdf8', '#c084fc', '#94a3b8']
            : ['#e879f9', '#f9a8d4', '#c4b5fd', '#fef3c7'];
        let lastTime = 0;
        let lastX = -100;
        let lastY = -100;
        let idx = 0;

        const onMove = (e) => {
            const now = performance.now();
            if (now - lastTime < 34) return;
            if (Math.hypot(e.clientX - lastX, e.clientY - lastY) < 10) return;
            lastTime = now;
            lastX = e.clientX;
            lastY = e.clientY;
            if (container.childElementCount > 14) {
                container.firstChild?.remove();
            }
            const dot = document.createElement('span');
            const size = idx % 3 === 0 ? 6 : 4;
            dot.className = 'pixel-trail-dot';
            dot.style.left = `${e.clientX - size / 2}px`;
            dot.style.top = `${e.clientY - size / 2}px`;
            dot.style.width = `${size}px`;
            dot.style.height = `${size}px`;
            dot.style.backgroundColor = palette[idx % palette.length];
            idx++;
            dot.addEventListener('animationend', () => dot.remove(), { once: true });
            container.appendChild(dot);
        };

        window.addEventListener('mousemove', onMove, { passive: true });
        return () => {
            window.removeEventListener('mousemove', onMove);
            container.remove();
        };
    }, [enabled, theme]);

    return null;
};

// Procedural Web Audio Lo-fi Chill Synth + Pixel Equalizer
const LOFI_CHORDS = [
    [174.61, 220.00, 261.63, 329.63], // Fmaj7
    [164.81, 196.00, 246.94, 293.66], // Em7
    [146.83, 174.61, 220.00, 261.63], // Dm7
    [130.81, 164.81, 196.00, 246.94], // Cmaj7
];
const LOFI_MELODY = [523.25, 493.88, 440.00, 392.00, 349.23, 329.63, 440.00, 523.25];

const PixelLofiToggle = () => {
    const [playing, setPlaying] = useState(false);
    const audioRef = useRef(null);

    const stopAudio = () => {
        const ref = audioRef.current;
        if (!ref) return;
        window.clearInterval(ref.timer);
        try {
            ref.master.gain.cancelScheduledValues(ref.ctx.currentTime);
            ref.master.gain.setTargetAtTime(0, ref.ctx.currentTime, 0.06);
            window.setTimeout(() => {
                try { ref.ctx.close(); } catch { /* ignore */ }
            }, 220);
        } catch {
            try { ref.ctx.close(); } catch { /* ignore */ }
        }
        audioRef.current = null;
    };

    const startAudio = () => {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        const ctx = new AudioCtx();
        const master = ctx.createGain();
        master.gain.setValueAtTime(0, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 0.35);

        const filter = ctx.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 680;
        filter.Q.value = 0.8;
        filter.connect(master);
        master.connect(ctx.destination);

        // Soft vinyl/rain bed
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * (Math.random() > 0.997 ? 0.55 : 0.08);
        }
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        noise.loop = true;
        const noiseGain = ctx.createGain();
        noiseGain.gain.value = 0.06;
        noise.connect(noiseGain);
        noiseGain.connect(filter);
        noise.start();

        let step = 0;
        const playBeat = () => {
            const now = ctx.currentTime;
            // Warm chord pad every 4 steps
            if (step % 4 === 0) {
                const chord = LOFI_CHORDS[(step / 4) % LOFI_CHORDS.length];
                chord.forEach((freq, idx) => {
                    const osc = ctx.createOscillator();
                    const g = ctx.createGain();
                    osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
                    osc.frequency.setValueAtTime(freq, now);
                    osc.detune.setValueAtTime((idx - 1.5) * 4, now);
                    g.gain.setValueAtTime(0.0001, now);
                    g.gain.linearRampToValueAtTime(0.09, now + 0.18);
                    g.gain.exponentialRampToValueAtTime(0.0008, now + 3.1);
                    osc.connect(g);
                    g.connect(filter);
                    osc.start(now);
                    osc.stop(now + 3.2);
                });
            }
            // Delicate music-box note on selected beats
            if (step % 2 === 1 || step % 4 === 0) {
                const noteFreq = LOFI_MELODY[(step * 3 + Math.floor(step / 4)) % LOFI_MELODY.length];
                const osc = ctx.createOscillator();
                const g = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(noteFreq, now);
                g.gain.setValueAtTime(0.0001, now);
                g.gain.linearRampToValueAtTime(0.055, now + 0.03);
                g.gain.exponentialRampToValueAtTime(0.0008, now + 0.9);
                osc.connect(g);
                g.connect(filter);
                osc.start(now);
                osc.stop(now + 0.95);
            }
            step++;
        };

        playBeat();
        const timer = window.setInterval(playBeat, 760);
        audioRef.current = { ctx, master, timer };
        return true;
    };

    useEffect(() => {
        return () => stopAudio();
    }, []);

    const toggle = () => {
        if (playing) {
            stopAudio();
            setPlaying(false);
        } else {
            const ok = startAudio();
            if (ok) setPlaying(true);
        }
    };

    return (
        <button
            type="button"
            onClick={toggle}
            className={`pixel-hud-btn inline-flex items-center gap-2 px-3 py-2 rounded-full border text-xs md:text-sm tracking-wider transition-colors ${playing
                ? 'bg-purple-950/85 border-purple-400/70 text-purple-200'
                : 'bg-slate-800/80 border-slate-700/50 text-slate-300 hover:border-purple-500/80 hover:text-slate-100'
                }`}
            aria-label={playing ? 'Mute lo-fi music' : 'Play lo-fi music'}
            title={playing ? 'Mute lo-fi synth' : 'Play chill lo-fi synth'}
        >
            <span className={`inline-flex items-end gap-[2px] h-3.5 ${playing ? 'eq-playing' : ''}`} aria-hidden="true">
                <span className="pixel-eq-bar eq-1" />
                <span className="pixel-eq-bar eq-2" />
                <span className="pixel-eq-bar eq-3" />
                <span className="pixel-eq-bar eq-4" />
            </span>
            <span>{playing ? 'ON' : 'LO-FI'}</span>
        </button>
    );
};

// First-visit Retro BIOS / RPG Boot Screen
const PixelBootScreen = () => {
    const [visible, setVisible] = useState(() => {
        try {
            if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                return false;
            }
            return sessionStorage.getItem('pixel_boot_seen') !== '1';
        } catch {
            return false;
        }
    });
    const [fading, setFading] = useState(false);

    useEffect(() => {
        if (!visible) return;
        const dismiss = () => {
            try { sessionStorage.setItem('pixel_boot_seen', '1'); } catch { /* ignore */ }
            setFading(true);
            window.setTimeout(() => setVisible(false), 260);
        };
        const t = window.setTimeout(dismiss, 1450);
        const onKey = () => dismiss();
        window.addEventListener('keydown', onKey, { once: true });
        return () => {
            window.clearTimeout(t);
            window.removeEventListener('keydown', onKey);
        };
    }, [visible]);

    if (!visible) return null;

    const handleSkip = () => {
        try { sessionStorage.setItem('pixel_boot_seen', '1'); } catch { /* ignore */ }
        setFading(true);
        window.setTimeout(() => setVisible(false), 220);
    };

    return (
        <div
            onClick={handleSkip}
            role="status"
            aria-label="Loading portfolio"
            className={`fixed inset-0 flex items-center justify-center p-6 cursor-pointer transition-opacity duration-200 ${fading ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
            style={{ zIndex: 10000, backgroundColor: '#070b14' }}
        >
            <div className="w-full max-w-sm border-2 border-slate-700 bg-slate-950 p-6 font-mono text-slate-200 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                    <span className="text-xl tracking-widest text-purple-300">RUCHIR.OS</span>
                    <span className="text-xs text-slate-500">v2.6</span>
                </div>
                <div className="space-y-1.5 text-base text-slate-300 mb-5">
                    <p className="boot-line" style={{ animationDelay: '0.05s' }}>
                        <span className="text-emerald-400">&gt;</span> loading neural nets... <span className="text-emerald-400">OK</span>
                    </p>
                    <p className="boot-line" style={{ animationDelay: '0.32s' }}>
                        <span className="text-emerald-400">&gt;</span> waking pixel cat... <span className="text-emerald-400">OK</span>
                    </p>
                    <p className="boot-line" style={{ animationDelay: '0.58s' }}>
                        <span className="text-purple-400">&gt;</span> mounting portfolio... <span className="text-purple-300">READY</span>
                    </p>
                </div>
                <div className="w-full h-4 border border-slate-600 p-[2px] bg-slate-900">
                    <div className="boot-bar h-full" />
                </div>
                <p className="text-xs text-slate-500 mt-3 text-right">tap / press any key to skip</p>
            </div>
        </div>
    );
};

const PixelClickSparks = ({ theme }) => {
    useEffect(() => {
        const container = document.createElement('div');
        container.className = 'pixel-spark-root';
        container.setAttribute('aria-hidden', 'true');
        container.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999;overflow:hidden;';
        document.body.appendChild(container);

        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduceMotion) {
            return () => container.remove();
        }

        const handleClick = (e) => {
            const palette = theme === 'dark'
                ? ['#818cf8', '#38bdf8', '#c084fc', '#fde68a']
                : ['#e879f9', '#f9a8d4', '#fef3c7', '#c4b5fd'];
            const count = 6;
            for (let i = 0; i < count; i++) {
                const spark = document.createElement('span');
                const angle = (Math.PI * 2 * i) / count + (i % 2 === 0 ? 0.2 : -0.2);
                const dist = 18 + (i % 3) * 8;
                const size = i % 2 === 0 ? 6 : 4;
                spark.className = 'pixel-click-spark';
                spark.style.left = `${e.clientX - size / 2}px`;
                spark.style.top = `${e.clientY - size / 2}px`;
                spark.style.width = `${size}px`;
                spark.style.height = `${size}px`;
                spark.style.backgroundColor = palette[i % palette.length];
                spark.style.setProperty('--dx', `${Math.round(Math.cos(angle) * dist)}px`);
                spark.style.setProperty('--dy', `${Math.round(Math.sin(angle) * dist)}px`);
                spark.addEventListener('animationend', () => spark.remove(), { once: true });
                container.appendChild(spark);
            }
        };

        window.addEventListener('click', handleClick);
        return () => {
            window.removeEventListener('click', handleClick);
            container.remove();
        };
    }, [theme]);

    return null;
};

const PixelCat = ({ isDark }) => {
    const [heartKey, setHeartKey] = useState(0);
    const eyeColor = isDark ? '#fde047' : '#e879f9';
    const heartColor = isDark ? '#f472b6' : '#e879f9';

    return (
        <div
            className="relative inline-flex items-center shrink-0"
            onClick={() => setHeartKey((k) => k + 1)}
            title="Pet the cat"
        >
            {heartKey > 0 && (
                <svg
                    key={heartKey}
                    width="18"
                    height="15"
                    viewBox="0 0 7 6"
                    shapeRendering="crispEdges"
                    className="pixel-heart pointer-events-none absolute -top-5 left-1/2 -translate-x-1/2"
                    aria-hidden="true"
                >
                    <rect x="1" y="0" width="2" height="1" fill={heartColor} />
                    <rect x="4" y="0" width="2" height="1" fill={heartColor} />
                    <rect x="0" y="1" width="7" height="2" fill={heartColor} />
                    <rect x="1" y="3" width="5" height="1" fill={heartColor} />
                    <rect x="2" y="4" width="3" height="1" fill={heartColor} />
                    <rect x="3" y="5" width="1" height="1" fill={heartColor} />
                </svg>
            )}
            <svg
                width="44"
                height="36"
                viewBox="0 0 16 13"
                shapeRendering="crispEdges"
                className="pixel-cat shrink-0 cursor-pointer"
                role="img"
                aria-label="Pixel cat — click to pet"
                style={{ imageRendering: 'pixelated' }}
            >
                {/* Ears */}
                <rect x="3" y="2" width="1" height="1" fill="#0f172a" />
                <rect x="4" y="3" width="1" height="1" fill="#0f172a" />
                <rect x="9" y="3" width="1" height="1" fill="#0f172a" />
                <rect x="10" y="2" width="1" height="1" fill="#0f172a" />
                <rect x="3" y="3" width="1" height="1" fill="#1e293b" />
                <rect x="10" y="3" width="1" height="1" fill="#1e293b" />
                {/* Head */}
                <rect x="3" y="4" width="8" height="4" fill="#0f172a" />
                <rect x="4" y="3" width="6" height="1" fill="#0f172a" />
                <rect x="4" y="4" width="6" height="1" fill="#1e293b" />
                {/* Eyes (blink) */}
                <g className="pixel-cat-eyes">
                    <rect x="5" y="5" width="1" height="2" fill={eyeColor} />
                    <rect x="8" y="5" width="1" height="2" fill={eyeColor} />
                </g>
                {/* Body */}
                <rect x="4" y="8" width="6" height="4" fill="#0f172a" />
                <rect x="5" y="8" width="4" height="1" fill="#334155" />
                {/* Paws */}
                <rect x="4" y="12" width="2" height="1" fill="#1e293b" />
                <rect x="8" y="12" width="2" height="1" fill="#1e293b" />
                {/* Animated Tail Frame A */}
                <g className="pixel-cat-tail-a">
                    <rect x="10" y="10" width="2" height="1" fill="#0f172a" />
                    <rect x="12" y="9" width="1" height="2" fill="#0f172a" />
                    <rect x="13" y="7" width="1" height="2" fill="#1e293b" />
                </g>
                {/* Animated Tail Frame B */}
                <g className="pixel-cat-tail-b">
                    <rect x="10" y="10" width="2" height="1" fill="#0f172a" />
                    <rect x="12" y="8" width="1" height="2" fill="#0f172a" />
                    <rect x="11" y="6" width="1" height="2" fill="#1e293b" />
                </g>
            </svg>
        </div>
    );
};

const PixelCoffee = () => (
    <svg
        width="22"
        height="22"
        viewBox="0 0 11 11"
        shapeRendering="crispEdges"
        aria-hidden="true"
        style={{ imageRendering: 'pixelated' }}
    >
        {/* Steam Frame A */}
        <g className="pixel-steam-a">
            <rect x="3" y="1" width="1" height="1" fill="#cbd5e1" />
            <rect x="4" y="2" width="1" height="1" fill="#94a3b8" />
            <rect x="6" y="0" width="1" height="1" fill="#cbd5e1" />
            <rect x="7" y="1" width="1" height="1" fill="#94a3b8" />
        </g>
        {/* Steam Frame B */}
        <g className="pixel-steam-b">
            <rect x="4" y="0" width="1" height="1" fill="#cbd5e1" />
            <rect x="3" y="1" width="1" height="1" fill="#94a3b8" />
            <rect x="7" y="1" width="1" height="1" fill="#cbd5e1" />
            <rect x="6" y="2" width="1" height="1" fill="#94a3b8" />
        </g>
        {/* Mug body */}
        <rect x="2" y="4" width="6" height="5" fill="#e2e8f0" />
        <rect x="3" y="4" width="4" height="1" fill="#92400e" />
        <rect x="2" y="9" width="6" height="1" fill="#94a3b8" />
        {/* Handle */}
        <rect x="8" y="5" width="2" height="1" fill="#e2e8f0" />
        <rect x="9" y="6" width="1" height="2" fill="#e2e8f0" />
        <rect x="8" y="8" width="2" height="1" fill="#e2e8f0" />
    </svg>
);

const PixelScrollBar = ({ theme }) => {
    const barRef = useRef(null);

    useEffect(() => {
        let rafId = null;
        const update = () => {
            const el = barRef.current;
            if (!el) return;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
            el.style.transform = `scaleX(${ratio.toFixed(4)})`;
        };
        const onScroll = () => {
            if (rafId) return;
            rafId = requestAnimationFrame(() => {
                update();
                rafId = null;
            });
        };
        update();
        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            window.removeEventListener('resize', onScroll);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, []);

    return (
        <div
            aria-hidden="true"
            className="fixed top-0 left-0 right-0 h-1 pointer-events-none"
            style={{ zIndex: 60 }}
        >
            <div
                ref={barRef}
                className="h-full origin-left"
                style={{
                    transform: 'scaleX(0)',
                    background: theme === 'dark'
                        ? 'repeating-linear-gradient(to right, #64748b 0px, #64748b 8px, #475569 8px, #475569 10px)'
                        : 'repeating-linear-gradient(to right, #c084fc 0px, #c084fc 8px, #f472b6 8px, #f472b6 10px)',
                }}
            />
        </div>
    );
};

// --- Helper Components ---
const Card = ({ children, className = '', style = {}, onClick }) => {
    const theme = useContext(ThemeContext);
    const isDark = theme === 'dark';
    const cardRef = useRef(null);
    const glareRef = useRef(null);
    const rafRef = useRef(null);

    useEffect(() => {
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
        };
    }, []);

    const handleMouseMove = (e) => {
        const cardEl = cardRef.current;
        const glareEl = glareRef.current;
        if (!cardEl || !glareEl) return;
        const rect = cardEl.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const gx = (x / rect.width) * 100;
        const gy = (y / rect.height) * 100;
        const rx = ((y - rect.height / 2) / (rect.height / 2)) * -4;
        const ry = ((x - rect.width / 2) / (rect.width / 2)) * 4;
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => {
            cardEl.style.setProperty('--rx', `${rx.toFixed(2)}deg`);
            cardEl.style.setProperty('--ry', `${ry.toFixed(2)}deg`);
            glareEl.style.setProperty('--gx', `${gx}%`);
            glareEl.style.setProperty('--gy', `${gy}%`);
        });
    };

    const handleMouseLeave = () => {
        const cardEl = cardRef.current;
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        if (cardEl) {
            cardEl.style.setProperty('--rx', '0deg');
            cardEl.style.setProperty('--ry', '0deg');
        }
    };

    const themeCardClasses = isDark
        ? 'portfolio-card-dark bg-black/50 border-white/10 hover:border-slate-700/90 hover:bg-black/65'
        : 'portfolio-card-light bg-black/45 border-white/15 hover:border-purple-400/60 hover:bg-black/60';

    return (
        <div className={className} style={{ ...style, perspective: '1000px' }}>
            <div
                ref={cardRef}
                onClick={onClick}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className={`portfolio-card relative overflow-hidden w-full border rounded-2xl p-4 md:p-6 ${themeCardClasses} ${onClick ? 'cursor-pointer' : ''}`}
            >
                <div
                    ref={glareRef}
                    aria-hidden="true"
                    className={`portfolio-card-glare pointer-events-none absolute inset-0 rounded-2xl ${isDark ? 'portfolio-glare-dark' : 'portfolio-glare-light'}`}
                />
                <div className="relative z-10">{children}</div>
            </div>
        </div>
    );
};


const SectionTitle = ({ icon, title }) => (
    <div className="flex items-center gap-3 mb-4 md:mb-6">
        <div className="section-icon bg-slate-800/60 p-2 rounded-full border border-white/10">
            {React.cloneElement(icon, { size: 20, className: "text-slate-300" })}
        </div>
        <h2 className="text-2xl md:text-3xl text-slate-200 tracking-wider">{title}</h2>
    </div>
);

// --- Main Sections ---

const Header = ({ className = '', style = {} }) => {
    const theme = useContext(ThemeContext);
    const isDark = theme === 'dark';
    return (
        <div className={className} style={style}>
            <div className="flex items-center gap-3 flex-wrap">
                <h1 className="text-5xl md:text-6xl text-slate-100 tracking-tighter inline-flex items-center">
                    <span>{personalInfo.name}</span>
                    <span
                        aria-hidden="true"
                        className={`pixel-cursor inline-block ml-2 ${isDark ? 'bg-purple-400' : 'bg-purple-200'}`}
                    />
                </h1>
                <PixelCat isDark={isDark} />
            </div>
            <p className={`${!isDark ? 'text-slate-100' : 'text-slate-300'} mt-2 text-lg md:text-xl`}>{personalInfo.title}</p>
            <p className={`${!isDark ? 'text-slate-200' : 'text-slate-400'} text-sm md:text-base`}>{personalInfo.location}</p>
        </div>
    );
};

const AboutCard = ({ className = '', style = {} }) => (
    <Card className={className} style={style}>
        <SectionTitle icon={aboutMe.icon} title={aboutMe.title} />
        <div className="space-y-3 text-slate-300 text-base md:text-lg leading-relaxed">
            {aboutMe.points.map((point, i) => (
                <p key={i} className="transition-colors duration-200 hover:text-purple-300 cursor-default">
                    {point}
                </p>
            ))}
        </div>
    </Card>
);

const ContactCard = ({ className = '', style = {} }) => (
    <Card className={className} style={style}>
        <SectionTitle icon={contactInfo.icon} title={contactInfo.title} />
        <p className="text-sm md:text-base mb-4">{contactInfo.description}</p>
        <div className="flex flex-col gap-3">
            <a href={`mailto:${contactInfo.email}`} className="flex items-center gap-3 text-sm md:text-base text-slate-200 hover:text-purple-400 transition-colors">
                <Mail size={16} />
                <span>{contactInfo.email}</span>
            </a>
            <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm md:text-base text-slate-200 hover:text-purple-400 transition-colors">
                <Linkedin size={16} />
                <span>LinkedIn</span>
            </a>
            <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm md:text-base text-slate-200 hover:text-purple-400 transition-colors">
                <Github size={16} />
                <span>GitHub</span>
            </a>
            <a href={contactInfo.website} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-sm md:text-base text-slate-200 hover:text-purple-400 transition-colors">
                <Globe size={16} />
                <span>Website</span>
            </a>
        </div>
    </Card>
);

const GithubActivity = React.memo(({ className = '', style = {} }) => {
    // Static contribution data to ensure consistency
    const contributions = [
        0, 1, 0, 0, 1, 0, 0, 0, 0, 1, 2, 0, 0, 0, 1, 0, 3, 2, 1, 0, 0,
        0, 1, 0, 2, 0, 0, 0, 0, 2, 1, 0, 0, 0, 1, 0, 3, 2, 0, 0, 0, 1,
        1, 2, 0, 1, 2, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        2, 1, 0, 1, 2, 0, 1, 3, 1, 2, 0, 1, 0, 1, 2, 0, 1, 2, 1, 0, 0,
        1, 2, 3, 2, 1, 0, 0, 1, 2, 1, 2, 0, 1, 2, 3, 2, 1, 0, 0, 1, 2,
        1, 2, 0, 1, 2, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 1, 2, 0, 1, 3, 1, 0, 0, 1, 2, 1, 2, 0, 1, 2, 3, 2, 1, 0, 0,
        1, 2, 3, 2, 1, 0, 0, 1, 2, 1, 2, 0, 1, 2, 3, 2, 1, 0, 0, 1, 2,
        1, 2, 0, 1, 2, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
        0, 1, 2, 0, 1, 3, 1, 0, 0, 1, 2, 1, 2, 0, 1, 2, 3, 2, 1, 0, 0,
        1, 2, 3, 2, 1, 0, 0, 1, 2, 1, 2, 0, 1, 2, 3, 2, 1, 0, 0, 1, 2,
        1, 2, 0, 1, 2, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
    ];
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    const getColor = (level) => {
        if (level === 0) return 'bg-slate-800/80';
        if (level === 1) return 'bg-green-900';
        if (level === 2) return 'bg-green-700';
        if (level === 3) return 'bg-green-500';
        return 'bg-green-400';
    };

    return (
        <a href={contactInfo.github} target="_blank" rel="noopener noreferrer">
            <Card className={className} style={style}>
                <SectionTitle icon={<GitBranch />} title="GitHub Activity" />
                <div className="overflow-x-auto overflow-y-hidden hide-scrollbar p-1">
                    <div className="flex justify-between text-xs text-slate-400 mb-2 min-w-[600px]">
                        {months.map(month => <span key={month} className="flex-1 text-center">{month}</span>)}
                    </div>
                    <div className="grid grid-flow-col grid-rows-7 gap-1 min-w-[600px]">
                        {contributions.map((level, i) => (
                            <div
                                key={i}
                                className={`pixel-grid-cell w-full aspect-square rounded-sm ${getColor(level)}`}
                                title={`Contribution level: ${level}`}
                            ></div>
                        ))}
                    </div>
                </div>
                <div className="flex flex-wrap justify-between items-center mt-2 text-xs md:text-sm text-slate-400">
                    <span>343 contributions in the last year</span>
                    <div className="flex items-center gap-1 mt-2 md:mt-0">
                        <span>Less</span>
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-sm bg-slate-800/80"></div>
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-sm bg-green-900"></div>
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-sm bg-green-700"></div>
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-sm bg-green-500"></div>
                        <div className="w-2 h-2 md:w-3 md:h-3 rounded-sm bg-green-400"></div>
                        <span>More</span>
                    </div>
                </div>
            </Card>
        </a>
    );
});


const ProjectCard = ({ className = '', style = {}, onOpenStories }) => {
    const theme = useContext(ThemeContext);
    const isDark = theme === 'dark';
    const [current, setCurrent] = useState(0);
    const [dir, setDir] = useState(1);

    const nextProject = (e) => {
        e.stopPropagation();
        setDir(1);
        setCurrent(prev => (prev + 1) % projects.length);
    };
    const prevProject = (e) => {
        e.stopPropagation();
        setDir(-1);
        setCurrent(prev => (prev - 1 + projects.length) % projects.length);
    };

    const project = projects[current];
    const doodleInk = isDark ? '#e9d5ff' : '#f5d0fe';
    const doodleDot = isDark ? '#c084fc' : '#e879f9';

    return (
        <div className={`relative ${className}`} style={style}>
            {/* Hand-drawn pixel annotation pointing down at the Projects card */}
            <button
                type="button"
                onClick={() => onOpenStories(current)}
                className="project-doodle group absolute -top-6 right-3 z-20 inline-flex items-end gap-1 cursor-pointer select-none"
                style={{
                    color: doodleInk,
                    textShadow: isDark ? '0 1px 6px rgba(2, 6, 23, 0.9)' : 'none',
                }}
                aria-label="Open project stories"
            >
                <span className="text-base md:text-lg font-bold tracking-wide whitespace-nowrap pb-1 transition-opacity">
                    click card for the full story
                </span>
                <svg
                    width="30"
                    height="24"
                    viewBox="0 0 15 12"
                    shapeRendering="crispEdges"
                    className="project-doodle-arrow shrink-0"
                    aria-hidden="true"
                    style={{ imageRendering: 'pixelated' }}
                >
                    {/* Dotted curved pixel path */}
                    <rect x="1" y="1" width="1" height="1" fill={doodleDot} />
                    <rect x="3" y="1" width="1" height="1" fill={doodleDot} />
                    <rect x="5" y="2" width="1" height="1" fill={doodleDot} />
                    <rect x="7" y="3" width="1" height="1" fill={doodleDot} />
                    <rect x="8" y="5" width="1" height="1" fill={doodleDot} />
                    <rect x="9" y="7" width="1" height="1" fill={doodleDot} />
                    {/* Crisp pixel arrowhead pointing down onto card */}
                    <rect x="9" y="9" width="1" height="1" fill={doodleInk} />
                    <rect x="8" y="8" width="1" height="1" fill={doodleInk} />
                    <rect x="10" y="8" width="1" height="1" fill={doodleInk} />
                    <rect x="7" y="7" width="1" height="1" fill={doodleInk} />
                    <rect x="11" y="7" width="1" height="1" fill={doodleInk} />
                    {/* Tiny pixel sparkle */}
                    <rect x="13" y="2" width="1" height="1" fill={doodleDot} opacity="0.8" />
                </svg>
            </button>

            <Card onClick={() => onOpenStories(current)}>
                <div className="flex justify-between items-center mb-4">
                    <SectionTitle icon={<Briefcase />} title="Projects" />
                    <div className="flex items-center gap-2">
                        <button onClick={prevProject} className="p-2 bg-slate-800/80 rounded-full border border-slate-700 hover:bg-slate-700 active:scale-90 transition-transform duration-100">
                            <ChevronsLeft size={16} className="text-slate-300" />
                        </button>
                        <button onClick={nextProject} className="p-2 bg-slate-800/80 rounded-full border border-slate-700 hover:bg-slate-700 active:scale-90 transition-transform duration-100">
                            <ChevronsRight size={16} className="text-slate-300" />
                        </button>
                    </div>
                </div>
                <div
                    key={project.slug}
                    className="project-slide-in"
                    style={{ '--slide-x': dir > 0 ? '14px' : '-14px' }}
                >
                    <div className="mb-4">
                        <h3 className="font-bold text-xl md:text-2xl text-slate-200">
                            {project.title}
                        </h3>
                        <p className="text-slate-400 text-sm md:text-base mt-1">
                            {project.description}
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-4">
                        {project.tags.map(tag => (
                            <span key={tag} className="bg-slate-800/80 text-purple-300 text-xs md:text-sm px-2 py-1 rounded-full border border-slate-700">{tag}</span>
                        ))}
                    </div>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 text-sm md:text-base text-slate-200 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700 hover:bg-slate-700 hover:text-purple-400 transition-colors"
                    >
                        <Github size={16} />
                        <span>View on GitHub</span>
                    </a>
                    <button
                        type="button"
                        onClick={(e) => {
                            e.stopPropagation();
                            onOpenStories(current);
                        }}
                        className="pixel-story-btn inline-flex items-center gap-2 text-sm md:text-base text-slate-100 bg-slate-900/95 px-4 py-2 border border-slate-600/80 hover:border-purple-400/80 hover:text-purple-200 cursor-pointer"
                    >
                        <span>Read story</span>
                        <span className="pixel-story-arrow" aria-hidden="true">→</span>
                    </button>
                </div>
            </Card>
        </div>
    );
};

const ProjectsStoryPage = ({ activeIndex, onSelectIndex, onBack }) => {
    const theme = useContext(ThemeContext);
    const project = projects[activeIndex] ?? projects[0];
    const prevIndex = (activeIndex - 1 + projects.length) % projects.length;
    const nextIndex = (activeIndex + 1) % projects.length;

    return (
        <main className="min-h-screen w-full p-4 sm:p-6 md:p-8 lg:p-12 story-view-in">
            <div className="max-w-5xl mx-auto flex flex-col gap-6">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <button
                        onClick={onBack}
                        className="inline-flex items-center gap-2 text-base md:text-lg text-slate-200 bg-black/55 px-4 py-2 rounded-full border border-white/15 hover:border-slate-500 transition-colors"
                    >
                        <ArrowLeft size={18} />
                        <span>Back to Portfolio</span>
                    </button>
                    <span className={`text-sm md:text-base ${theme === 'light' ? 'text-slate-100' : 'text-slate-400'}`}>
                        {String(activeIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                    </span>
                </div>

                <div>
                    <h1 className="text-4xl md:text-6xl text-slate-100 tracking-tighter">Behind the Builds</h1>
                    <p className={`${theme === 'light' ? 'text-slate-100' : 'text-slate-300'} text-lg md:text-xl mt-2`}>
                        Every project starts with a problem worth solving. Pick a chapter below.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {projects.map((item, idx) => {
                        const isActive = idx === activeIndex;
                        return (
                            <button
                                key={item.slug}
                                onClick={() => onSelectIndex(idx)}
                                className={`text-left rounded-2xl p-4 border transition-all duration-200 ${isActive
                                    ? 'bg-black/70 border-slate-500 text-slate-100 -translate-y-0.5'
                                    : 'bg-black/45 border-white/15 text-slate-300 hover:bg-black/60 hover:border-white/25 hover:text-slate-100'
                                    }`}
                            >
                                <span className="text-xs md:text-sm text-purple-400 block mb-1">
                                    Chapter {String(idx + 1).padStart(2, '0')}
                                </span>
                                <span className="text-lg md:text-xl font-bold block leading-snug">
                                    {item.title}
                                </span>
                            </button>
                        );
                    })}
                </div>

                <div key={project.slug} className="story-chapter-in">
                    <Card className="w-full">
                        <div className="flex flex-col gap-6">
                            <div className="border-b border-white/10 pb-5">
                                <p className="text-sm md:text-base text-purple-400 mb-1">
                                    Chapter {String(activeIndex + 1).padStart(2, '0')}
                                </p>
                                <h2 className="text-3xl md:text-5xl text-slate-100 tracking-tight">
                                    {project.title}
                                </h2>
                                <p className="text-slate-300 text-lg md:text-xl mt-2">
                                    {project.tagline}
                                </p>
                            </div>

                            {/* Showcase Area */}
                            <div className="flex flex-col gap-2">
                                <div className="flex items-center justify-between gap-2">
                                    <h3 className="text-xl text-purple-300">Showcase</h3>
                                    {project.showcase?.demoUrl && (
                                        <a
                                            href={project.showcase.demoUrl}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-sm md:text-base text-purple-300 hover:underline"
                                        >
                                            Live Demo <ExternalLink size={14} />
                                        </a>
                                    )}
                                </div>
                                {project.showcase?.image ? (
                                    <div className="overflow-hidden rounded-xl border border-white/10 bg-slate-950/60">
                                        <img
                                            src={project.showcase.image}
                                            alt={`${project.title} showcase`}
                                            className="w-full aspect-video object-cover"
                                        />
                                    </div>
                                ) : (
                                    <div className="w-full aspect-video rounded-xl border border-dashed border-white/25 bg-slate-950/45 flex flex-col items-center justify-center text-center p-6 gap-2">
                                        <div className="bg-slate-800/70 p-3 rounded-full border border-white/10">
                                            <ImageIcon size={24} className="text-slate-300" />
                                        </div>
                                        <p className="text-slate-200 text-lg md:text-xl">
                                            {project.title} Showcase
                                        </p>
                                        <p className="text-slate-400 text-sm md:text-base max-w-md">
                                            {project.showcase?.caption || "Drop a screenshot, GIF, or demo image in public/projects/ and set showcase.image."}
                                        </p>
                                    </div>
                                )}
                                {project.showcase?.image && project.showcase?.caption && (
                                    <p className="text-slate-400 text-sm md:text-base">
                                        {project.showcase.caption}
                                    </p>
                                )}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="bg-slate-900/40 rounded-xl p-4 border border-white/5">
                                    <h3 className="text-xl text-purple-300 mb-2">01. The Problem</h3>
                                    <p className="text-slate-300 text-base leading-relaxed">
                                        {project.story.problem}
                                    </p>
                                </div>
                                <div className="bg-slate-900/40 rounded-xl p-4 border border-white/5">
                                    <h3 className="text-xl text-purple-300 mb-2">02. The Build</h3>
                                    <p className="text-slate-300 text-base leading-relaxed">
                                        {project.story.journey}
                                    </p>
                                </div>
                                <div className="bg-slate-900/40 rounded-xl p-4 border border-white/5">
                                    <h3 className="text-xl text-purple-300 mb-2">03. Outcome</h3>
                                    <p className="text-slate-300 text-base leading-relaxed">
                                        {project.story.outcome}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-lg text-slate-300 mb-2">Overview</h3>
                                <p className="text-slate-400 text-base md:text-lg leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {project.tags.map(tag => (
                                    <span key={tag} className="bg-slate-800/80 text-purple-300 text-sm md:text-base px-3 py-1 rounded-full border border-slate-700">
                                        {tag}
                                    </span>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
                                <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 text-base md:text-lg text-slate-100 bg-slate-800/80 px-5 py-2.5 rounded-full border border-slate-700 hover:bg-slate-700 hover:text-purple-300 transition-colors"
                                >
                                    <Github size={18} />
                                    <span>View on GitHub</span>
                                </a>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => onSelectIndex(prevIndex)}
                                        className="inline-flex items-center gap-1 text-sm md:text-base text-slate-200 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700 hover:bg-slate-700 transition-colors"
                                    >
                                        <ChevronsLeft size={16} />
                                        <span>Prev</span>
                                    </button>
                                    <button
                                        onClick={() => onSelectIndex(nextIndex)}
                                        className="inline-flex items-center gap-1 text-sm md:text-base text-slate-200 bg-slate-800/80 px-4 py-2 rounded-full border border-slate-700 hover:bg-slate-700 transition-colors"
                                    >
                                        <span>Next</span>
                                        <ChevronsRight size={16} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </Card>
                </div>
            </div>
        </main>
    );
};

const ExperienceCard = ({ className = '', style = {} }) => (
    <Card className={className} style={style}>
        <SectionTitle icon={<Briefcase />} title="Experience" />
        <div className="space-y-6">
            {experiences.map((exp, i) => (
                <div key={i} className="flex gap-4">
                    <div className="w-1 bg-slate-700 rounded-full"></div>
                    <div>
                        <div className="flex justify-between items-baseline">
                            <h3 className="font-bold text-slate-200 text-base md:text-lg">{exp.role}</h3>
                            <span className="text-xs md:text-sm text-slate-500">{exp.duration}</span>
                        </div>
                        <p className="text-purple-400 text-sm md:text-base">{exp.company}</p>
                        <p className="text-slate-400 text-sm md:text-base mt-1">{exp.description}</p>
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

const EducationCard = ({ className = '', style = {} }) => (
    <Card className={className} style={style}>
        <SectionTitle icon={<GraduationCap />} title="Education" />
        <h3 className="font-bold text-slate-200 text-base md:text-lg">{education.degree}</h3>
        <p className="text-purple-400 text-sm md:text-base">{education.college}</p>
        <p className="text-slate-500 text-xs md:text-sm mt-1">{education.location}</p>
        <p className="text-slate-500 text-xs md:text-sm">{education.duration}</p>
    </Card>
)

const SkillsCard = ({ className = '', style = {} }) => (
    <Card className={className} style={style}>
        <SectionTitle icon={<Star />} title="Skills" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {skills.map(skillGroup => (
                <div key={skillGroup.category}>
                    <div className="flex items-center gap-2 mb-3">
                        {skillGroup.icon}
                        <h3 className="font-bold text-slate-300 text-base md:text-lg">{skillGroup.category}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {skillGroup.items.map(item => (
                            <span key={item} className="bg-slate-800/80 text-slate-300 text-xs md:text-sm px-3 py-1.5 rounded-full border border-slate-700">{item}</span>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    </Card>
);

const AchievementsCard = ({ className = '', style = {} }) => (
    <Card className={className} style={style}>
        <SectionTitle icon={<Award />} title="Certifications" />
        <div className="space-y-4">
            {achievements.map((ach, i) => (
                <div key={i} className="flex items-start gap-3">
                    {ach.icon}
                    <div>
                        <h4 className="font-bold text-slate-200 leading-tight text-base md:text-lg">{ach.title}</h4>
                        <p className="text-sm md:text-base text-slate-400">{ach.description}</p>
                    </div>
                </div>
            ))}
        </div>
    </Card>
)

const LatestPostsCard = ({ className = '', style = {} }) => (
    <Card className={className} style={style}>
        <SectionTitle icon={<BookOpen />} title="Latest Posts" />
        {latestPosts.map((post, i) => (
            <div key={i}>
                <img src={post.image} alt={post.title} className="rounded-lg mb-3" />
                <p className="text-xs md:text-sm text-slate-500">{post.date}</p>
                <h3 className="font-bold text-slate-200 mb-2 text-base md:text-lg">{post.title}</h3>
                <a href={post.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-sm md:text-base text-purple-400 hover:underline">
                    Read more <ExternalLink size={14} />
                </a>
            </div>
        ))}
    </Card>
)

const ThemeToggle = ({ theme, onToggle }) => {
    return (
        <div className="fixed top-5 right-5 z-50 flex items-center gap-2">
            <PixelLofiToggle />
            <button
                onClick={onToggle}
                className="pixel-toggle p-2 bg-slate-800/80 rounded-full border border-slate-700/50 hover:border-purple-500/80 transition-all"
                aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            >
                {theme === 'dark' ? <Sun className="text-yellow-300" /> : <Moon className="text-purple-300" />}
            </button>
        </div>
    );
};


// --- Main App Component ---

export default function App() {
    const [theme, setTheme] = useState('light'); // 'light' or 'dark'
    const [wipe, setWipe] = useState({ id: 0, color: '#0f172a', mode: 'diagonal' });
    const [returnAnim, setReturnAnim] = useState(false);

    const isWipingRef = useRef(false);
    const returnTimerRef = useRef(null);

    const handleToggleTheme = () => {
        if (isWipingRef.current) return;
        isWipingRef.current = true;
        setWipe((prev) => ({
            id: prev.id + 1,
            color: theme === 'dark' ? '#581c87' : '#0f172a',
            mode: 'diagonal',
        }));
        window.setTimeout(() => {
            isWipingRef.current = false;
        }, 500);
    };

    const triggerHomeReturnAnim = () => {
        setWipe((prev) => ({
            id: prev.id + 1,
            color: theme === 'dark' ? '#581c87' : '#7e22ce',
            mode: 'center-out',
        }));
        setReturnAnim(true);
        if (returnTimerRef.current) window.clearTimeout(returnTimerRef.current);
        returnTimerRef.current = window.setTimeout(() => setReturnAnim(false), 300);
    };
    const [activeProjectStory, setActiveProjectStory] = useState(() => {
        const hash = window.location.hash;
        if (!hash.startsWith('#projects/')) return null;
        const slug = hash.replace('#projects/', '');
        const found = projects.findIndex(p => p.slug === slug);
        return found >= 0 ? found : 0;
    });
    const homeScrollRef = useRef(0);

    const themeConfig = {
        light: {
            bgImage: '/assetss/light.webp',
        },
        dark: {
            bgImage: '/assetss/dark.jpg',
        },
    };

    // Sync view with browser back/forward navigation
    useEffect(() => {
        const syncFromHash = () => {
            const hash = window.location.hash;
            if (!hash.startsWith('#projects/')) {
                setHomeEntered(true);
                setActiveProjectStory(null);
                return;
            }
            const slug = hash.replace('#projects/', '');
            const found = projects.findIndex(p => p.slug === slug);
            setHomeEntered(true);
            setActiveProjectStory(found >= 0 ? found : 0);
        };
        window.addEventListener('popstate', syncFromHash);
        window.addEventListener('hashchange', syncFromHash);
        return () => {
            window.removeEventListener('popstate', syncFromHash);
            window.removeEventListener('hashchange', syncFromHash);
        };
    }, []);

    const openProjectStories = (index = 0) => {
        const safeIndex = index >= 0 && index < projects.length ? index : 0;
        if (activeProjectStory === null) {
            homeScrollRef.current = window.scrollY;
        }
        setHomeEntered(true);
        setActiveProjectStory(safeIndex);
        const nextHash = `#projects/${projects[safeIndex].slug}`;
        if (window.location.hash !== nextHash) {
            window.history.pushState(null, '', nextHash);
        }
        window.scrollTo(0, 0);
    };

    const closeProjectStories = () => {
        setHomeEntered(true);
        setActiveProjectStory(null);
        if (window.location.hash) {
            window.history.pushState(null, '', window.location.pathname + window.location.search);
        }
        const savedY = homeScrollRef.current;
        requestAnimationFrame(() => window.scrollTo(0, savedY));
        triggerHomeReturnAnim();
    };

    // Lock home entrance animations after first play so returning from Projects never replays them
    const [homeEntered, setHomeEntered] = useState(false);
    useEffect(() => {
        const t = window.setTimeout(() => setHomeEntered(true), 1600);
        return () => window.clearTimeout(t);
    }, []);

    // Preload background images to prevent twitching
    useEffect(() => {
        const lightBg = new Image();
        lightBg.src = themeConfig.light.bgImage;
        const darkBg = new Image();
        darkBg.src = themeConfig.dark.bgImage;
    }, []);

    useEffect(() => {
        document.body.style.backgroundImage = 'none';
        document.body.style.color = '#E2E8F0';
        document.body.style.backgroundColor = theme === 'light' ? '#1e293b' : '#020617';
        document.body.style.fontFamily = "'VT323', monospace";
        document.body.classList.toggle('theme-light-text', theme === 'light');
    }, [theme]);

    return (
        <ThemeContext.Provider value={theme}>
            <style>
                {`
                    @import url('https://fonts.googleapis.com/css2?family=VT323&display=swap');
                    .fade-in {
                        animation: pixelFadeIn 0.45s steps(6, end) both;
                    }

                    .home-entered .fade-in {
                        animation: none !important;
                        opacity: 1 !important;
                        transform: none !important;
                    }

                    @keyframes pixelFadeIn {
                        from {
                            opacity: 0;
                            transform: translateY(16px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    .project-slide-in {
                        animation: projectSlideIn 0.18s cubic-bezier(0.22, 1, 0.36, 1) both;
                    }

                    @keyframes projectSlideIn {
                        from {
                            opacity: 0.25;
                            transform: translate3d(var(--slide-x, 14px), 0, 0);
                        }
                        to {
                            opacity: 1;
                            transform: translate3d(0, 0, 0);
                        }
                    }

                    .home-return-in {
                        animation: homeReturnIn 0.26s cubic-bezier(0.22, 1, 0.36, 1) both;
                    }

                    @keyframes homeReturnIn {
                        from {
                            opacity: 0.7;
                            transform: translate3d(0, 8px, 0) scale(0.992);
                        }
                        to {
                            opacity: 1;
                            transform: translate3d(0, 0, 0) scale(1);
                        }
                    }

                    .story-view-in {
                        animation: storyViewIn 0.16s ease-out both;
                    }

                    @keyframes storyViewIn {
                        from { opacity: 0; transform: translate3d(0, 8px, 0); }
                        to { opacity: 1; transform: translate3d(0, 0, 0); }
                    }

                    .story-chapter-in {
                        animation: storyViewIn 0.18s ease-out both;
                    }

                    /* Retro blinking thin caret cursor */
                    .pixel-cursor {
                        width: 0.15em;
                        height: 0.66em;
                        vertical-align: middle;
                        animation: pixelBlink 1s steps(1, end) infinite;
                    }

                    @keyframes pixelBlink {
                        0%, 49% { opacity: 1; }
                        50%, 100% { opacity: 0; }
                    }

                    /* Pixel Cat Sprite */
                    .pixel-cat {
                        animation: pixelCatBob 2.4s steps(2, end) infinite;
                    }

                    .pixel-cat:hover {
                        animation: pixelCatHop 0.4s steps(2, end) infinite;
                    }

                    .pixel-cat-tail-a {
                        animation: pixelTailA 1.1s steps(1, end) infinite;
                    }

                    .pixel-cat-tail-b {
                        animation: pixelTailB 1.1s steps(1, end) infinite;
                    }

                    .pixel-cat-eyes {
                        animation: pixelCatBlink 4.2s steps(1, end) infinite;
                        transform-box: fill-box;
                        transform-origin: center;
                    }

                    @keyframes pixelCatBob {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-2px); }
                    }

                    @keyframes pixelCatHop {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(-6px); }
                    }

                    @keyframes pixelTailA {
                        0%, 49% { opacity: 1; }
                        50%, 100% { opacity: 0; }
                    }

                    @keyframes pixelTailB {
                        0%, 49% { opacity: 0; }
                        50%, 100% { opacity: 1; }
                    }

                    @keyframes pixelCatBlink {
                        0%, 92%, 100% { transform: scaleY(1); }
                        93%, 96% { transform: scaleY(0.15); }
                    }

                    /* Pixel Click Sparks */
                    .pixel-click-spark {
                        position: fixed;
                        pointer-events: none;
                        image-rendering: pixelated;
                        animation: pixelSparkBurst 0.36s steps(5, end) forwards;
                    }

                    @keyframes pixelSparkBurst {
                        0% { transform: translate3d(0, 0, 0) scale(1); opacity: 1; }
                        100% { transform: translate3d(var(--dx), var(--dy), 0) scale(0.5); opacity: 0; }
                    }

                    /* Flicker-free GPU-safe 3D Tilt Card Hover & Glare */
                    .portfolio-card {
                        --rx: 0deg;
                        --ry: 0deg;
                        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.08);
                        transform: translate3d(0, 0, 0) rotateX(0deg) rotateY(0deg) scale(1);
                        transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
                    }

                    .portfolio-card:hover {
                        transform: translate3d(0, -4px, 0) rotateX(var(--rx)) rotateY(var(--ry)) scale(1.01);
                        transition: transform 0.1s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
                    }

                    .portfolio-card-glare {
                        --gx: 50%;
                        --gy: 50%;
                        opacity: 0;
                        transition: opacity 0.2s ease;
                    }

                    .portfolio-card:hover .portfolio-card-glare {
                        opacity: 1;
                    }

                    .portfolio-glare-light {
                        background: radial-gradient(260px circle at var(--gx) var(--gy), rgba(192, 132, 252, 0.16), rgba(255, 255, 255, 0.05) 45%, transparent 75%);
                    }

                    .portfolio-glare-dark {
                        background: radial-gradient(260px circle at var(--gx) var(--gy), rgba(148, 163, 184, 0.09), rgba(15, 23, 42, 0.06) 45%, transparent 75%);
                    }

                    /* Pixel Heart & Coffee Steam */
                    .pixel-heart {
                        animation: pixelHeartPop 0.75s steps(5, end) forwards;
                    }

                    @keyframes pixelHeartPop {
                        0% { opacity: 1; transform: translate(-50%, 0); }
                        100% { opacity: 0; transform: translate(-50%, -22px); }
                    }

                    .pixel-steam-a {
                        animation: pixelTailA 1.2s steps(1, end) infinite;
                    }

                    .pixel-steam-b {
                        animation: pixelTailB 1.2s steps(1, end) infinite;
                    }

                    .pixel-online-dot {
                        animation: pixelBlink 1.8s steps(1, end) infinite;
                    }

                    /* Section icon micro-hop on card hover */
                    .portfolio-card:hover .section-icon {
                        animation: pixelCatHop 0.36s steps(2, end) 1;
                    }

                    /* Hide scrollbars cleanly on GitHub Activity grid */
                    .hide-scrollbar {
                        -ms-overflow-style: none;
                        scrollbar-width: none;
                    }
                    .hide-scrollbar::-webkit-scrollbar {
                        display: none;
                    }

                    /* Contribution pixel grid hover pop */
                    .pixel-grid-cell {
                        transition: transform 0.1s steps(2, end), filter 0.1s steps(2, end);
                    }

                    .pixel-grid-cell:hover {
                        transform: scale(1.22);
                        filter: brightness(1.35);
                        z-index: 2;
                    }

                    /* Theme toggle pixel bob */
                    .pixel-toggle:hover {
                        animation: pixelCatHop 0.45s steps(2, end) infinite;
                    }

                    /* Retro pixel doodle cue & clean hard-shadow story button */
                    .project-doodle {
                        transform: rotate(-2deg);
                        transform-origin: right bottom;
                    }

                    .project-doodle-arrow {
                        animation: doodleBob 1.5s steps(2, end) infinite;
                    }

                    @keyframes doodleBob {
                        0%, 100% { transform: translateY(0); }
                        50% { transform: translateY(2px); }
                    }

                    .pixel-story-btn {
                        border-radius: 6px;
                        box-shadow: 3px 3px 0 rgba(15, 23, 42, 0.9);
                        transition: transform 0.1s steps(2, end), box-shadow 0.1s steps(2, end), border-color 0.2s ease, color 0.2s ease;
                    }

                    .pixel-story-btn:hover {
                        transform: translate(-1px, -1px);
                        box-shadow: 4px 4px 0 rgba(168, 85, 247, 0.55);
                    }

                    .pixel-story-btn:active {
                        transform: translate(2px, 2px);
                        box-shadow: 1px 1px 0 rgba(15, 23, 42, 0.9);
                    }

                    .pixel-story-arrow {
                        display: inline-block;
                        transition: transform 0.14s steps(2, end);
                    }

                    .pixel-story-btn:hover .pixel-story-arrow {
                        transform: translateX(3px);
                    }

                    /* Opt-in Pixel Cursor Trail */
                    .pixel-trail-dot {
                        position: fixed;
                        pointer-events: none;
                        image-rendering: pixelated;
                        animation: pixelTrailFade 0.42s steps(4, end) forwards;
                    }

                    @keyframes pixelTrailFade {
                        0% { opacity: 0.9; transform: translate3d(0, 0, 0) scale(1); }
                        100% { opacity: 0; transform: translate3d(0, 6px, 0) scale(0.4); }
                    }

                    /* Pixel Audio Equalizer */
                    .pixel-eq-bar {
                        display: inline-block;
                        width: 3px;
                        height: 3px;
                        background-color: currentColor;
                    }

                    .eq-playing .eq-1 { animation: pixelEq1 0.55s steps(3, end) infinite; }
                    .eq-playing .eq-2 { animation: pixelEq2 0.7s steps(3, end) infinite; }
                    .eq-playing .eq-3 { animation: pixelEq3 0.5s steps(3, end) infinite; }
                    .eq-playing .eq-4 { animation: pixelEq2 0.65s steps(3, end) -0.25s infinite; }

                    @keyframes pixelEq1 { 0%, 100% { height: 4px; } 50% { height: 13px; } }
                    @keyframes pixelEq2 { 0%, 100% { height: 12px; } 50% { height: 4px; } }
                    @keyframes pixelEq3 { 0%, 100% { height: 6px; } 50% { height: 14px; } }

                    /* Boot screen animations */
                    .boot-line {
                        opacity: 0;
                        animation: bootLineIn 0.2s steps(2, end) forwards;
                    }

                    @keyframes bootLineIn {
                        from { opacity: 0; }
                        to { opacity: 1; }
                    }

                    .boot-bar {
                        width: 0%;
                        background: repeating-linear-gradient(
                            to right,
                            #c084fc 0px,
                            #c084fc 14px,
                            #0f172a 14px,
                            #0f172a 18px
                        );
                        animation: bootFill 1.25s steps(12, end) forwards;
                    }

                    @keyframes bootFill {
                        from { width: 0%; }
                        to { width: 100%; }
                    }

                    .theme-light-text h1,
                    .theme-light-text h2,
                    .theme-light-text h3,
                    .theme-light-text h4 {
                        text-shadow: 0 2px 12px rgba(2, 6, 23, 0.7), 0 1px 2px rgba(2, 6, 23, 0.85);
                    }

                    .theme-light-text .text-slate-400,
                    .theme-light-text .text-slate-500 {
                        color: #e2e8f0;
                    }

                    .theme-light-text .text-slate-300 {
                        color: #f1f5f9;
                    }

                    .portfolio-card-light:hover {
                        box-shadow: 0 12px 32px -8px rgba(0, 0, 0, 0.5), 0 0 20px -4px rgba(168, 85, 247, 0.28);
                    }

                    .portfolio-card-dark:hover {
                        box-shadow: 0 14px 36px -8px rgba(2, 6, 23, 0.85), 0 0 18px -4px rgba(15, 23, 42, 0.7);
                    }

                    @media (prefers-reduced-motion: reduce) {
                        .fade-in,
                        .project-slide-in,
                        .home-return-in,
                        .story-view-in,
                        .story-chapter-in,
                        .pixel-cursor,
                        .pixel-cat,
                        .pixel-cat-tail-a,
                        .pixel-cat-tail-b,
                        .pixel-cat-eyes,
                        .project-doodle-arrow,
                        .pixel-steam-a,
                        .pixel-steam-b,
                        .pixel-online-dot,
                        .pixel-heart,
                        .portfolio-card:hover .section-icon,
                        .pixel-toggle:hover,
                        .eq-playing .pixel-eq-bar,
                        .boot-line,
                        .boot-bar {
                            animation: none !important;
                        }
                        .pixel-cat-tail-b,
                        .pixel-steam-b {
                            opacity: 0 !important;
                        }
                        .portfolio-card,
                        .pixel-grid-cell {
                            transform: none !important;
                            transition: none !important;
                        }
                    }
                `}
            </style>
            {/* Fixed GPU-composited wallpaper layer (avoids Chromium background-attachment: fixed flicker) */}
            <div
                aria-hidden="true"
                className="fixed inset-0 pointer-events-none"
                style={{
                    zIndex: -1,
                    backgroundImage: theme === 'light'
                        ? `linear-gradient(180deg, rgba(15, 23, 42, 0.08) 0%, rgba(15, 23, 42, 0.01) 45%, rgba(15, 23, 42, 0.09) 100%), url('${themeConfig.light.bgImage}')`
                        : `url('${themeConfig.dark.bgImage}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    transform: 'translate3d(0, 0, 0)',
                }}
            />
            <PixelBootScreen />
            <PixelScrollBar theme={theme} />
            <PixelWorldCanvas theme={theme} />
            <PixelRoamingCat theme={theme} />
            <PixelThemeWipe
                wipeId={wipe.id}
                color={wipe.color}
                mode={wipe.mode}
                onMidpoint={wipe.mode === 'diagonal' ? () => setTheme((curr) => (curr === 'dark' ? 'light' : 'dark')) : undefined}
            />
            <PixelCursorTrail enabled={true} theme={theme} />
            <PixelClickSparks theme={theme} />
            <ThemeToggle theme={theme} onToggle={handleToggleTheme} />
            {activeProjectStory !== null && (
                <div className="relative z-10">
                    <ProjectsStoryPage
                        activeIndex={activeProjectStory}
                        onSelectIndex={openProjectStories}
                        onBack={closeProjectStories}
                    />
                </div>
            )}
            <main className={`relative z-10 min-h-screen w-full p-4 pb-24 sm:p-6 sm:pb-24 md:p-8 md:pb-24 lg:p-12 lg:pb-24 ${homeEntered ? 'home-entered' : ''} ${returnAnim ? 'home-return-in' : ''} ${activeProjectStory !== null ? 'hidden' : ''}`}>
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* Left Column */}
                    <div className="lg:col-span-4 flex flex-col gap-6">
                        <AboutCard className="fade-in" style={{ animationDelay: '0.2s' }} />
                        <ContactCard className="fade-in" style={{ animationDelay: '0.3s' }} />
                        <EducationCard className="fade-in" style={{ animationDelay: '0.4s' }} />
                        <LatestPostsCard className="fade-in" style={{ animationDelay: '0.5s' }} />
                    </div>

                    {/* Right Column */}
                    <div className="lg:col-span-8 flex flex-col gap-6">
                        <Header className="fade-in" style={{ animationDelay: '0.1s' }} />
                        <GithubActivity className="fade-in" style={{ animationDelay: '0.6s' }} />
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:items-start">
                            <div className="flex flex-col gap-6">
                                <ProjectCard className="fade-in" style={{ animationDelay: '0.7s' }} onOpenStories={openProjectStories} />
                                <ExperienceCard className="fade-in" style={{ animationDelay: '0.9s' }} />
                            </div>
                            <div className="flex flex-col gap-6">
                                <SkillsCard className="fade-in" style={{ animationDelay: '0.8s' }} />
                                <AchievementsCard className="fade-in" style={{ animationDelay: '1.0s' }} />
                            </div>
                        </div>
                    </div>

                </div>
                <footer className="max-w-7xl mx-auto mt-10 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-sm md:text-base text-slate-300">
                    <span className="inline-flex items-center gap-2">
                        <PixelCoffee />
                        <span>crafted with ♡ &amp; pixels</span>
                    </span>
                    <span className="inline-flex items-center gap-2">
                        <span className="pixel-online-dot inline-block w-2 h-2 bg-emerald-400" aria-hidden="true" />
                        <span>open to collaborate</span>
                    </span>
                </footer>
            </main>
        </ThemeContext.Provider>
    );
}
