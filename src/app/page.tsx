"use client";

import MarginaliaPortfolioTemplate from "@/components/ui/marginalia-portfolio-template/marginalia-portfolio-template";


export default function Page() {
    return (
        <MarginaliaPortfolioTemplate
            // ── Cover ──────────────────────────────────────────────
            name="Omkar Tamalwad"
            role="AI & ML Student · Machine Learning Practitioner"
            title="Portfolio"
            year="2026"
            location="Pune, India"
            githubUrl="https://github.com/Omii-004"

            // ── Hello ──────────────────────────────────────────────
            portrait="https://avatars.githubusercontent.com/u/261120169?v=4"
            traits={[
                "AI enthusiast",
                "Builder",
                "Problem Solver",
                "Open contributor",
                "Exploring AI",
                "Programming",
            ]}
            greeting="Hey, there."
            bio="I am an AI & ML student on a mission to bridge the gap between *intelligent systems* and the [modern web]. My work converges at the intersection of *robust backend engineering* and *automated intelligence*."

            // ── Education ──────────────────────────────────────────
            educationIntro="Building a strong academic foundation in AI & ML alongside hands-on systems engineering."
            education={[
                { title: "B.Sc. Artificial Intelligence & Machine Learning", place: "ATSS College of Business Studies and Computer Application, Chinchwad, Pune", period: "2024 – Present · Third Year", circled: true },
                { title: "Higher Secondary Certificate (HSC) — Class XII", place: "Modern College of Arts, Science & Commerce, Shivajinagar, Pune", period: "2022 – 2024" },
            ]}
            certifications={[
                { title: "Krukshetra — National-Level Hackathon", place: "Certificate of Participation" },
                { title: "Foundations of Prompt Engineering", place: "AWS" },
            ]}
            cvUrl="/cv/omkar-tamalwad-cv.pdf"
            cvNote="download full CV"
            languages={[
                { name: "English", level: "Fluent", value: 0.85 },
                { name: "Hindi", level: "Native", value: 1 },
                { name: "Marathi", level: "Native", value: 1 },
            ]}

            // ── Skills / Tools ─────────────────────────────────────
            tools={[
                { name: "GitHub", mark: "github", bg: "#181717", fg: "#ffffff", note: "where my code lives" },
                { name: "VS Code", mark: "vscode", bg: "#007acc", fg: "#ffffff", note: "daily driver" },
                { name: "Git", mark: "git", bg: "#f05032", fg: "#ffffff", note: "version control muscle memory" },
                { name: "Android Studio", mark: "androidstudio", bg: "#3ddc84", fg: "#1e1e1e", note: "AOSP & mobile tinkering" },
                { name: "Docker", mark: "docker", bg: "#2496ed", fg: "#ffffff", note: "containerize everything" },
                { name: "Postman", mark: "postman", bg: "#ff6c37", fg: "#ffffff", note: "API debugging companion" },
            ]}
            toolNote="hover a tool"
            books={[
                { title: "Designing Data-Intensive Applications", color: "#1f2a2b" },
                { title: "Deep Learning with Python", color: "#e0613a" },
                { title: "Clean Architecture", color: "#efe8dc" },
                { title: "System Design Interview", color: "#2a2420" },
            ]}
            booksNote="on my desk right now"
            skillsIntro="Core competencies across AI/ML, backend engineering, databases, and full-stack tooling."
            skills={[
                "Python · C++ · JavaScript · TypeScript",
                "PyTorch · Scikit-learn · OpenCV · MediaPipe",
                "Pandas · NumPy · Matplotlib · Predictive Analytics",
                "FastAPI · Django · Node.js · REST APIs",
                "PostgreSQL (pgvector) · MySQL · SQLite · Supabase",
                "React · Tailwind CSS · HTML5 · CSS3",
                "Docker · Linux · Git · GitHub",
                "LLM Integration · System Design",
            ]}

            // ── Projects ───────────────────────────────────────────
            projectsNote="shipped & built — tap to view on GitHub"
            projects={[
                {
                    name: "AgentMemory",
                    tagline: "Long-term memory benchmark platform for AI agents.",
                    kind: "AI Research · FastAPI · React",
                    year: "2026",
                    summary: "A research and benchmarking platform evaluating how AI agent memory architectures retain, retrieve, consolidate, and forget information over long interactions. Compares History, Vector (*pgvector*), Structured, and Hybrid strategies across [6 benchmarks] with statistical analysis.",
                    challenge: "Evaluate memory architectures rigorously with strict namespace isolation and zero-leakage deletion.",
                    stats: [
                        { value: 4, label: "memory architectures" },
                        { value: 6, label: "benchmark categories" },
                        { value: 39, label: "verified unit & UI tests" },
                    ],
                    images: [
                        "/assets/AgentMemory.png",
                    ],
                    screens: ["stats", "cover", "detail"],
                    accent: "#3b82f6",
                    tag: "research",
                    href: "https://github.com/Omii-004/AgentMemory",
                },
                {
                    name: "AI Code Reviewer",
                    tagline: "Automated GitHub PR reviews via static analysis + LLMs.",
                    kind: "AI/ML · FastAPI · GitHub API",
                    year: "2026",
                    summary: "An automated GitHub Webhook reviewer built with FastAPI that analyzes pull requests in real time. Routes Python files through *AST & Bandit* static checks and pairs diff-focused [LLM failover] with SHA-256 SQLite caching for inline PR reviews.",
                    challenge: "Deliver fast, low-noise inline PR feedback with resilient multi-model failover.",
                    note: "webhook + SHA-256 cache",
                    images: [
                        "/assets/AICodeReview.png",
                    ],
                    screens: ["stats", "cover", "detail"],
                    accent: "#8b5cf6",
                    tag: "shipped",
                    href: "https://github.com/Omii-004/AI-code-reviewer",
                },
                {
                    name: "Hand Tracker",
                    tagline: "ML-driven hand gesture controller for OS navigation.",
                    kind: "Computer Vision · Python · OpenCV",
                    year: "2026",
                    summary: "A real-time multiprocessing hand tracking and gesture recognition pipeline built with *OpenCV* and MediaPipe Tasks API. Uses translation-invariant features and custom-trained [Random Forests] with PyAutoGUI to map static poses and motion trajectories to OS navigation.",
                    challenge: "Replace brittle camera-distance thresholds with a lightweight CPU pipeline.",
                    stats: [
                        { value: 30, label: "frame motion trajectories" },
                        { value: 2, label: "hands tracked in real time" },
                    ],
                    images: [
                        "https://apmonitor.com/pds/uploads/Main/hands_annotated.jpg",
                    ],
                    screens: ["feed", "cover", "detail"],
                    accent: "#10b981",
                    tag: "computer vision",
                    href: "https://github.com/Omii-004/HAND-TRACKER",
                },
                {
                    name: "Learnalytics",
                    tagline: "AI-powered student performance analytics platform.",
                    kind: "Django · ML · PostgreSQL",
                    year: "2026",
                    summary: "A Django academic analytics platform that evaluates student marks using *Linear Regression* and rule-based inference. Forecasts future scores, detects weak subjects, flags at-risk students, and renders [score reports] backed by PostgreSQL.",
                    challenge: "Turn raw academic marks into interpretable risk alerts and score forecasts without LLMs.",
                    images: [
                        "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
                        "https://images.unsplash.com/photo-1460925895917-afdab827c52f",
                        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
                    ],
                    screens: ["stats", "feed", "detail"],
                    accent: "#0ea5e9",
                    tag: "analytics",
                    href: "https://github.com/Omii-004/Learnalytics",
                },
                {
                    name: "FlickerX",
                    tagline: "Full-stack AI chat web application with cloud storage.",
                    kind: "Full Stack · Python · TypeScript",
                    year: "2025",
                    summary: "A local-first, GPU-accelerated AI studio that unifies multi-model inference, generative AI, fine-tuning, RAG, and autonomous research workflows in a single platform. It features a universal model hub, support for LoRA/QLoRA and advanced training techniques, and cross-platform GPU acceleration, enabling users to build, experiment with, and manage AI models locally.",
                    challenge: "Coordinate authenticated chat sessions, cloud uploads, and external AI streams cleanly.",
                    images: [
                        "/assets/FlickerX.png",
                    ],
                    screens: ["detail", "feed", "cover"],
                    accent: "#f59e0b",
                    tag: "full stack",
                },
            ]}

            // ── Fun Facts ──────────────────────────────────────────
            factsNote="off the clock"
            facts={[
                { doodle: "camera", text: "Document my learning journey with weekly commit snapshots" },
                { doodle: "coffee", text: "Run on filter coffee and late-night debugging sessions" },
                { doodle: "pencil", text: "Participated in a National-Level Hackathon building AI security tech" },
                { doodle: "plant", text: "Kept a desk succulent alive for 8 months (personal record)" },
                { doodle: "headphones", text: "Lo-fi beats only when architecting systems" },
                { doodle: "globe", text: "Dream: turn ambitious ideas into technology people actually use" },
            ]}

            // ── Thank You ──────────────────────────────────────────
            thanks="Thanks for scrolling this far."
            email="omkartamalwad04@gmail.com"
            links={[
                { label: "GitHub", href: "https://github.com/Omii-004" },
                { label: "Indeed", href: "https://profile.indeed.com/" },
                { label: "Email", href: "mailto:omkartamalwad04@gmail.com" },
            ]}
            letter={`Thanks for reading this far — that already says a lot about you.

I'm always excited to connect with fellow builders, researchers, and anyone passionate about the intersection of AI and systems engineering.

If you're working on something that needs intelligent automation, scalable backends, or just want to geek out about ML papers — reach out.`}
            signature="Omkar Tamalwad"

            // ── Theme ──────────────────────────────────────────────
            colors={{
                paper: "#efe8dc",
                night: "#1f2a2b",
                ink: "#2a2420",
                pen: "#e0613a",
            }}

            // ── Sections to include (skip cases for v1) ────────────
            sections={["cover", "hello", "education", "skills", "projects", "facts", "thanks"]}

            // ── Fonts (default Google Fonts) ──────────────────────
            fonts={{
                display: "'DM Serif Display', Georgia, serif",
                hand: "'Caveat', cursive",
                body: "'Poppins', ui-sans-serif, system-ui, sans-serif",
            }}

            // ── Height ─────────────────────────────────────────────
            height="100svh"
        />
    );
}