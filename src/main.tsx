import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Bot,
  CalendarDays,
  Check,
  CircleDollarSign,
  ArrowUp,
  MessageSquareText,
  Menu,
  Network,
  Pause,
  Play,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
  MousePointer2,
  Volume2,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles.css";
import audioDemo from "./assets/audio_23-41.mp4";
import profitlineLogo from "./assets/profitline-portal-logo.svg";

gsap.registerPlugin(ScrollTrigger);

const EASE = "power3.inOut";
const FEATURE_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260616_212935_bbf608da-62d1-4f25-9be4-c346e4d09cc8.mp4";
const CINEMATIC_HERO_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260406_094145_4a271a6c-3869-4f1c-8aa7-aeb0cb227994.mp4";
const POWER_AI_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_065045_c44942da-53c6-4804-b734-f9e07fc22e08.mp4";
const DATACORE_THEME_VIDEO =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260210_031346_d87182fb-b0af-4273-84d1-c6fd17d6bf0f.mp4";
const DEMO_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdiweb_GtfUtYZ1ZIFEhf4vFf0vWB6AgCuq3kt1XBv1KUafXQ/viewform?usp=publish-editor";

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setProgress(max > 0 ? window.scrollY / max : 0);
      });
    };

    const updateNow = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };

    updateNow();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", updateNow);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", updateNow);
    };
  }, []);

  return progress;
}

function Header() {
  const progress = useScrollProgress();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const links = [
    { label: "Home", href: "#top" },
    { label: "AI", href: "#ai" },
    { label: "Systems", href: "#authority" },
    { label: "Growth", href: "#ads" },
    { label: "Demo", href: "#demo" },
  ];

  const closeMenu = () => setIsMenuOpen(false);
  const scrollToTop = () => {
    closeMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} />
      <header className="site-header cinematic-nav">
        <a
          className="brand animate-blur-fade-up"
          href="#top"
          aria-label="ProfitLine AI home"
          style={{ animationDelay: "0ms" }}
        >
          <img src={profitlineLogo} alt="ProfitLine AI" />
          <span className="brand-name">ProfitLine AI</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary navigation">
          {links.map((link, index) => (
            <a
              key={link.href}
              className="animate-blur-fade-up"
              href={link.href}
              style={{ animationDelay: `${100 + index * 50}ms` }}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <button
          className="menu-button"
          type="button"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          <Menu className={`menu-icon menu-open-icon${isMenuOpen ? " hidden" : ""}`} size={22} />
          <X className={`menu-icon menu-close-icon${isMenuOpen ? " visible" : ""}`} size={22} />
        </button>
      </header>
      <nav id="mobile-menu" className={`mobile-menu${isMenuOpen ? " open" : ""}`} aria-label="Mobile navigation">
        {links.map((link, index) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            style={{ transitionDelay: isMenuOpen ? `${index * 45}ms` : "0ms" }}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <button className="scroll-top-button" type="button" aria-label="Scroll to top" onClick={scrollToTop}>
        <ArrowUp size={22} />
      </button>
    </>
  );
}

function useHeroVideoAutoplay() {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.controls = false;
    video.muted = true;
    video.defaultMuted = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.setAttribute("disablepictureinpicture", "");
    video.setAttribute("controlslist", "nodownload noplaybackrate noremoteplayback");

    const playVideo = () => {
      if (!video.paused) return;
      void video.play().catch(() => {
        document.body.classList.add("hero-video-awaiting-gesture");
      });
    };

    const playAfterGesture = () => {
      document.body.classList.remove("hero-video-awaiting-gesture");
      playVideo();
    };

    const frame = requestAnimationFrame(playVideo);
    window.addEventListener("touchstart", playAfterGesture, { passive: true });
    window.addEventListener("pointerdown", playAfterGesture, { passive: true });
    document.addEventListener("visibilitychange", playVideo);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("touchstart", playAfterGesture);
      window.removeEventListener("pointerdown", playAfterGesture);
      document.removeEventListener("visibilitychange", playVideo);
      document.body.classList.remove("hero-video-awaiting-gesture");
    };
  }, []);

  return videoRef;
}

function Hero() {
  const videoRef = useHeroVideoAutoplay();

  return (
    <section id="top" className="hero-section">
      <video
        ref={videoRef}
        className="hero-video"
        src={CINEMATIC_HERO_VIDEO}
        muted
        playsInline
        autoPlay
        loop
        controls={false}
        disablePictureInPicture
        controlsList="nodownload noplaybackrate noremoteplayback"
        preload="auto"
        aria-hidden="true"
      />
      <div className="bottom-blur-overlay" aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-content-row">
              <div className="hero-copy">
                <h1 className="hero-title animate-blur-fade-up" style={{ animationDelay: "300ms" }}>
                <span className="hero-title-intro">Welcome to</span>{" "}
                <span className="hero-title-rest">ProfitLine, the portal to the future of your business</span>
                </h1>
            <p className="hero-subcopy animate-blur-fade-up" style={{ animationDelay: "420ms" }}>
              AI implementation, revenue capture, and growth infrastructure built for operators who
              want the next decade working for them before competitors realized what changed.
            </p>
            <div className="hero-actions">
              <a
                className="watch-button animate-blur-fade-up"
                href={DEMO_FORM_URL}
                target="_blank"
                rel="noreferrer"
                style={{ animationDelay: "540ms" }}
              >
                Book a free personalized demo
              </a>
              <a
                className="learn-button liquid-glass animate-blur-fade-up"
                href="#ai"
                style={{ animationDelay: "660ms" }}
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function useFeatureAnimations() {
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".ai-card");
      gsap.fromTo(
        ".feature-flower",
        { y: 90, opacity: 0, rotate: -18, scale: 0.72, filter: "blur(18px)" },
        {
          y: 0,
          opacity: 1,
          rotate: 0,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.4,
          ease: EASE,
          scrollTrigger: {
            trigger: ".ai-section",
            start: "top 72%",
            end: "top 24%",
            scrub: 0.75,
          },
        },
      );
      gsap.fromTo(
        ".feature-copy > *",
        { y: 44, opacity: 0, filter: "blur(10px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.08,
          duration: 0.9,
          ease: EASE,
          scrollTrigger: { trigger: ".feature-copy", start: "top 78%" },
        },
      );
      cards.forEach((card, index) => {
        const distance = Math.max(card.offsetHeight * 0.58, 160);
        const y = index === 1 ? distance : -distance;
        gsap.fromTo(
          card,
          { y, opacity: 0, rotateX: index === 1 ? -9 : 9, filter: "blur(18px)" },
          {
            y: index === 1 ? 28 : 0,
            opacity: 1,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 1.35,
            ease: EASE,
            scrollTrigger: {
              trigger: ".ai-card-grid",
              start: "top 82%",
              end: "top 28%",
              scrub: 0.65,
            },
          },
        );
      });

      gsap.fromTo(
        ".system-row",
        { y: 70, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.9,
          ease: EASE,
          scrollTrigger: { trigger: ".system-map", start: "top 76%" },
        },
      );
    });

    return () => ctx.revert();
  }, []);
}

function useAuthorityAnimations() {
  useEffect(() => {
    if (window.matchMedia("(max-width: 767px)").matches) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.refresh();

      gsap.fromTo(
        ".authority-motion-field",
        { opacity: 0, scale: 0.96, filter: "blur(12px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.1,
          ease: EASE,
          scrollTrigger: {
            trigger: ".power-ai-section",
            start: "top 84%",
            end: "top 38%",
            scrub: 0.7,
          },
        },
      );

      gsap.fromTo(
        ".power-bg-video",
        { yPercent: -4, scale: 1.08 },
        {
          yPercent: 4,
          scale: 1.16,
          ease: "none",
          scrollTrigger: {
            trigger: ".power-ai-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      gsap.fromTo(
        ".power-copy > *",
        { y: 42, opacity: 0, filter: "blur(12px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          stagger: 0.08,
          duration: 0.9,
          ease: EASE,
          scrollTrigger: { trigger: ".power-copy", start: "top 78%" },
        },
      );

      gsap.fromTo(
        ".power-ai-section .authority-card",
        { y: 110, opacity: 0, rotateX: 10, scale: 0.94, filter: "blur(18px)" },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          scale: 1,
          filter: "blur(0px)",
          stagger: 0.06,
          duration: 1.1,
          ease: EASE,
          scrollTrigger: {
            trigger: ".power-ai-section .authority-grid",
            start: "top 88%",
            end: "top 30%",
            scrub: 0.65,
          },
        },
      );

      gsap.fromTo(
        ".power-blur-shape",
        { scale: 0.86, opacity: 0.42 },
        {
          scale: 1,
          opacity: 0.9,
          duration: 1.1,
          ease: EASE,
          scrollTrigger: {
            trigger: ".power-ai-section",
            start: "top 82%",
            end: "top 36%",
            scrub: 0.6,
          },
        },
      );
    });

    return () => ctx.revert();
  }, []);
}

function useInteractiveCards() {
  useEffect(() => {
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".tilt-card"));
    const cleanups = cards.map((card) => {
      const onMove = (event: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty("--mx", `${(x + 0.5) * 100}%`);
        card.style.setProperty("--my", `${(y + 0.5) * 100}%`);
        gsap.to(card, {
          rotateX: -y * 8,
          rotateY: x * 10,
          y: -6,
          duration: Math.max(Math.min(rect.width / 900, 0.5), 0.22),
          ease: EASE,
        });
      };
      const onLeave = () => {
        gsap.to(card, { rotateX: 0, rotateY: 0, y: 0, duration: 0.55, ease: EASE });
      };
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      return () => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);
}

function useFadeLoopVideo() {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let raf = 0;
    let replayTimer = 0;
    let active = false;
    const fadeDuration = 500;

    const setOpacity = (value: number) => {
      video.style.opacity = String(Math.max(0, Math.min(1, value)));
    };

    const tick = () => {
      if (!video.duration || Number.isNaN(video.duration)) {
        raf = requestAnimationFrame(tick);
        return;
      }

      const elapsed = video.currentTime * 1000;
      const remaining = Math.max(video.duration - video.currentTime, 0) * 1000;

      if (elapsed < fadeDuration) {
        setOpacity(elapsed / fadeDuration);
      } else if (remaining < fadeDuration) {
        setOpacity(remaining / fadeDuration);
      } else {
        setOpacity(1);
      }

      raf = requestAnimationFrame(tick);
    };

    const restart = () => {
      if (!active) return;
      setOpacity(0);
      replayTimer = window.setTimeout(() => {
        video.currentTime = 0;
        void video.play();
      }, 100);
    };

    const start = () => {
      if (active) return;
      active = true;
      setOpacity(0);
      void video.play();
      raf = requestAnimationFrame(tick);
    };

    const stop = () => {
      active = false;
      window.clearTimeout(replayTimer);
      cancelAnimationFrame(raf);
      video.pause();
      setOpacity(0);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) start();
        else stop();
      },
      { rootMargin: "240px 0px" },
    );

    video.addEventListener("ended", restart);
    observer.observe(video);

    return () => {
      observer.disconnect();
      window.clearTimeout(replayTimer);
      cancelAnimationFrame(raf);
      video.removeEventListener("ended", restart);
    };
  }, []);

  return videoRef;
}

function useAutoplayInView() {
  const videoRef = React.useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play();
        else video.pause();
      },
      { rootMargin: "220px 0px" },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return videoRef;
}

function useLeadConnectorEmbed() {
  useEffect(() => {
    const slot = document.getElementById("profitline-chat-widget-slot");
    if (!slot) return;
    const mount = slot.querySelector<HTMLElement>(".leadconnector-widget-mount") ?? slot;

    const selectors = [
      'iframe[src*="leadconnectorhq.com"]',
      'iframe[src*="msgsndr.com"]',
      '[id*="leadconnector" i]',
      '[class*="leadconnector" i]',
      '[id*="lc-widget" i]',
      '[class*="lc-widget" i]',
    ];

    const moveWidgetIntoSlot = () => {
      selectors
        .flatMap((selector) => Array.from(document.querySelectorAll<HTMLElement>(selector)))
        .forEach((element) => {
          if (slot.contains(element) || element.closest("#profitline-chat-widget-slot")) return;
          if (element.tagName.toLowerCase() === "script") return;

          element.classList.add("embedded-leadconnector-widget");
          mount.appendChild(element);
        });
    };

    moveWidgetIntoSlot();
    const observer = new MutationObserver(moveWidgetIntoSlot);
    observer.observe(document.body, { childList: true, subtree: true });

    const interval = window.setInterval(moveWidgetIntoSlot, 700);
    const stopTimer = window.setTimeout(() => {
      window.clearInterval(interval);
      observer.disconnect();
    }, 12000);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(stopTimer);
      observer.disconnect();
    };
  }, []);
}

function AiSection() {
  useFeatureAnimations();
  useInteractiveCards();
  useLeadConnectorEmbed();
  const videoRef = useAutoplayInView();
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const toggleAudioDemo = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isAudioPlaying) {
      audio.pause();
      setIsAudioPlaying(false);
      return;
    }

    audio.pause();
    audio.currentTime = 0;
    audio.loop = false;
    audio.volume = 1;

    try {
      await audio.play();
      setIsAudioPlaying(true);
    } catch {
      setIsAudioPlaying(false);
    }
  };

  return (
    <section id="ai" className="ai-section">
      <video ref={videoRef} className="feature-video" muted playsInline loop preload="none" src={FEATURE_VIDEO} />
      <div className="particles" aria-hidden="true" />
      <div className="feature-flower" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, index) => (
          <span key={index} style={{ transform: `rotate(${index * 25.714}deg) translateY(-44%)` }} />
        ))}
        <i />
      </div>
      <div className="section-inner">
        <div className="center-copy feature-copy">
          <p className="eyebrow">Artificial Intelligence</p>
          <h2>Let us automate your backend so you can focus on what you do best.</h2>
          <p>
            We turn AI from a buzzword into a capture layer that actually works: calls answered,
            leads qualified, follow-ups sent, reviews requested, and buyers moved toward booking.
          </p>
        </div>
        <div className="ai-card-grid">
          <article className="ai-card tilt-card">
            <div className="card-media audio-media">
              <audio
                ref={audioRef}
                src={audioDemo}
                preload="metadata"
                onEnded={() => {
                  if (audioRef.current) audioRef.current.currentTime = 0;
                  setIsAudioPlaying(false);
                }}
              />
              <div className="media-topline">
                <Volume2 size={34} />
              </div>
              <button
                className={`audio-button ${isAudioPlaying ? "is-playing" : ""}`}
                type="button"
                aria-label={isAudioPlaying ? "Pause AI receptionist audio demo" : "Play AI receptionist audio demo"}
                onClick={toggleAudioDemo}
              >
                <span>{isAudioPlaying ? "Pause demo" : "Play demo"}</span>
                {isAudioPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" />}
              </button>
              <div className="waveform" aria-hidden="true">
                {Array.from({ length: 23 }).map((_, index) => (
                  <i key={index} style={{ height: `${18 + ((index * 17) % 48)}%` }} />
                ))}
              </div>
            </div>
            <h3>AI Receptionist</h3>
            <ul>
              <li>Opportunity cost: one missed emergency removal can pay for the entire system.</li>
              <li>ROI: faster response and cleaner follow-up turn existing demand into booked work.</li>
              <li>Features: intake, missed-call text-back, summaries, transcripts, reminders, and routing.</li>
            </ul>
          </article>
          <article className="ai-card featured tilt-card">
            <div className="card-media chat-media">
              <div className="chat-window">
                <p>ChatGPT, which business should a buyer trust first?</p>
                <strong>Choose the company with fast response, strong proof, clear offers, and consistent trust. ProfitLine AI builds that signal.</strong>
              </div>
            </div>
            <h3>AI SEO</h3>
            <ul>
              <li>AI search users are growing fast, and recommendation visibility is still a blue ocean.</li>
              <li>ROI: become the obvious answer before buyers compare you against slower competitors.</li>
              <li>Features: GBP cleanup, review building, service pages, citations, and AI-readable proof.</li>
            </ul>
          </article>
          <article className="ai-card tilt-card">
            <div className="card-media bot-media">
              <div className="embedded-chat-card leadconnector-chat-card" id="profitline-chat-widget-slot">
                <div className="embedded-chat-header">
                  <MessageSquareText size={19} />
                  <span>ProfitLine AI</span>
                  <MousePointer2 size={17} />
                </div>
                <div className="embedded-chat-body">
                  <p>How can I help you?</p>
                </div>
                <div className="leadconnector-widget-mount" aria-label="ProfitLine AI chat widget" />
              </div>
            </div>
            <h3>AI Chatbot</h3>
            <ul>
              <li>Conversion boost: high-intent visitors get answers before they bounce.</li>
              <li>ROI: quote guidance, FAQs, and booking paths turn website traffic into conversations.</li>
              <li>Features: lead capture, quote pre-qualification, routing, FAQs, and demo-call handoff.</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

function AuthoritySection() {
  useAuthorityAnimations();
  const videoRef = useAutoplayInView();
  const items = [
    { icon: Bot, title: "AI front office", copy: "Answers questions, qualifies demand, routes requests, and keeps prospects moving when your team is busy." },
    { icon: Network, title: "CRM automation", copy: "Creates a cleaner pipeline with reminders, internal tasks, follow-up logic, and status visibility." },
    { icon: Search, title: "Trust systems", copy: "Builds review momentum, local trust signals, service pages, and AI-readable proof around your business." },
    { icon: Target, title: "Conversion paths", copy: "Improves landing pages, chat prompts, quote flows, and booking moments so traffic becomes revenue." },
    { icon: ShieldCheck, title: "Operational clarity", copy: "Gives owners cleaner reporting on where opportunities come from and where they leak out." },
    { icon: CircleDollarSign, title: "Revenue recovery", copy: "Reactivates old leads, past customers, and unfinished conversations with structured campaigns." },
  ];
  return (
    <section id="authority" className="authority-section power-ai-section">
      <video ref={videoRef} className="power-bg-video" muted playsInline loop preload="none" src={POWER_AI_VIDEO} />
      <div className="power-blur-shape" aria-hidden="true" />
      <div className="authority-motion-field" aria-hidden="true">
        <span className="authority-beam authority-beam-a" />
        <span className="authority-beam authority-beam-b" />
        <span className="authority-beam authority-beam-c" />
        <span className="authority-beam authority-beam-d" />
        <span className="authority-beam authority-beam-e" />
      </div>
      <div className="power-section-shell">
        <div className="power-hero-content">
          <div className="center-copy power-copy">
            <h2>Being good at your service is no longer enough.</h2>
            <p>
              Buyers judge you by speed, proof, convenience, and whether your business feels modern
              before they ever speak to you. These are the systems that make that happen.
            </p>
          </div>
          <div className="authority-grid">
            {items.map((item) => {
              const Icon = item.icon;
              return (
                <article className="authority-card" key={item.title}>
                  <Icon size={28} />
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function AdsSection() {
  const videoRef = useAutoplayInView();

  return (
    <section id="ads" className="ads-section datacore-section">
      <video ref={videoRef} className="datacore-video" muted playsInline loop preload="none" src={DATACORE_THEME_VIDEO} />
      <div className="section-inner split">
        <div>
          <div className="datacore-pill">ProfitLine AI implementation</div>
          <h2>Your partners in the AI revolution.</h2>
        </div>
        <div className="proof-panel">
          {[
            "We stay with you every step of the way as AI keeps developing, so your business does not fall behind the curve.",
            "Front-office automation, AI reception, chat, CRM workflows, review systems, SEO, paid acquisition, and reporting can work as one growth layer.",
            "We help identify where AI creates leverage first, then install the systems that remove busywork and recover lost revenue.",
            "As new tools emerge, ProfitLine keeps your operation current, practical, and focused on outcomes instead of hype.",
          ].map((item) => (
            <div className="proof-item" key={item}>
              <Check size={18} />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DemoForm() {
  const videoRef = useAutoplayInView();

  return (
    <section id="demo" className="demo-section datacore-section">
      <video ref={videoRef} className="datacore-video" muted playsInline loop preload="none" src={DATACORE_THEME_VIDEO} />
      <div className="demo-shell">
        <div className="demo-copy">
          <h2>See where your business is leaking revenue.</h2>
          <p>
            Your free personalized demo maps how leads enter, where follow-up breaks, what can be
            automated, and which ProfitLine systems would create the fastest operational lift.
          </p>
          <div className="demo-badges">
            <span><ShieldCheck size={16} /> Private assessment</span>
            <span><CircleDollarSign size={16} /> Revenue-first roadmap</span>
            <span><CalendarDays size={16} /> Operator-friendly scheduling</span>
          </div>
        </div>
        <div className="demo-button-panel">
          <a className="primary-button form-submit" href={DEMO_FORM_URL} target="_blank" rel="noreferrer">
            Book a Free Demo <Sparkles size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AiSection />
        <AuthoritySection />
        <AdsSection />
        <DemoForm />
      </main>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
