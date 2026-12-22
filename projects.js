/**
 * Jounathan Hany Aziz — Portfolio Data File
 * ---------------------------------------------------------
 * All 14 real video links are wired in below!
 * You can swap titles, clients, descriptions, email, or social URLs anytime.
 *
 * Supported videoUrl formats:
 *   - Google Drive: "https://drive.google.com/file/d/FILE_ID/view?..." (auto-embedded)
 *   - YouTube:      "https://www.youtube.com/watch?v=..." / youtu.be / shorts
 *   - Vimeo:        "https://vimeo.com/..."
 *   - Facebook:     "https://www.facebook.com/share/v/..." (opens clean Watch card)
 *   - Direct MP4:   "https://.../clip.mp4" or "./videos/clip.mp4"
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Jounathan Hany Aziz",
    shortName: "Jounathan Hany",
    arabicCredit: "جوناثن هاني",
    brand: "JH // EDIT",
    role: "Video Editor · Colorist · Post-Production & AI Visual Storyteller",
    tagline:
      "TV series post-production discipline meets playful brand ads, documentaries, and Google Flow AI storytelling.",
    availability: "Available for Agencies, Brands & Freelance Collabs",
    email: "jojohhjanybhebo.70@gmail.com",
    showreelUrl:
      "https://drive.google.com/file/d/1gNM5Kr2khJzv7MaNNTI4SQ9qcyY1862J/view?usp=sharing", // Replace with a dedicated showreel anytime
    showreelTitle: "samy_final · Featured Latest Work",
    showreelDuration: "FEATURED",
    socials: [
      { label: "YouTube", url: "#" },
      { label: "Instagram", url: "#" },
      { label: "LinkedIn", url: "#" },
      { label: "Facebook", url: "https://www.facebook.com/share/v/1JWKtPJLs9/" }
    ]
  },

  about: {
    headline: "From TV Series Post-Production to Brand Ads & AI Storytelling",
    paragraphs: [
      "I’m Jounathan Hany Aziz — a 21-year-old video editor, colorist, and Faculty of Tourism & Hotel Management student driven by visual pacing and craft. I launched my editing career in June 2025 at Marvellous Studio for film and series production, earning on-screen credit as «جوناثن هاني» on the series «ما تراه ليس كما يبدو».",
      "Over five months there (three months hybrid in-studio and two as a freelancer), I learned the full broadcast post-production pipeline: ingesting and transcoding raw camera shuttle drives in DaVinci Resolve, building Premiere Pro proxies, syncing audio and video, assembling first edits, conforming timelines, and delivering clean XML & OMF round-trips. After a short recharge, I returned in November 2026 as a freelance advertisement and social media editor — handling editing and color grading end-to-end while pairing human storytelling with modern AI workflows like Google Flow. My goal is simple: keep learning, sharpen every cut, and deliver work people genuinely love watching."
    ],
    creditTitle: "ما تراه ليس كما يبدو",
    creditSubtitle: "TV Series · Marvellous Studio (June 2025)",
    creditName: "جوناثن هاني",
    creditRole: "Post-Production · Sync, Proxy, First Edit, Conform, XML/OMF",
    milestones: [
      {
        period: "JUN 2025 · 5 MONTHS",
        title: "Marvellous Studio",
        detail:
          "Film & TV series post-production (3 months hybrid + 2 months freelance). Credited as «جوناثن هاني» on «ما تراه ليس كما يبدو»."
      },
      {
        period: "DOCUMENTARY & AI LAB",
        title: "Historical Movie & Vox Explainer",
        detail:
          "Assistant editor on a credited historical documentary («جوناثن هاني») plus a solo Vox-style project powered by Google Flow motion prompts."
      },
      {
        period: "NOV 2026 – PRESENT",
        title: "Freelance Ads & Social Media",
        detail:
          "Editing and color grading advertisement campaigns and trendy social reels end-to-end while constantly leveling up craft and workflow speed."
      }
    ],
    pipelineBadges: [
      "DaVinci Ingest & Transcode",
      "Premiere Proxy Workflow",
      "Audio/Video Sync",
      "First Edit & Conform",
      "XML & OMF Delivery",
      "Color Grading",
      "Google Flow AI Motion"
    ]
  },

  tools: [
    {
      name: "Premiere Pro",
      level: "Primary Suite",
      tag: "PRIMARY",
      accent: "ad",
      description:
        "Offline/online editing, proxy workflows, audio/video syncing, narrative & ad rhythm, and clean XML/OMF round-trip exports."
    },
    {
      name: "DaVinci Resolve",
      level: "Color & Ingest",
      tag: "COLOR + PIPELINE",
      accent: "color",
      description:
        "Media ingest and transcoding from raw camera shuttle drives, conform prep, balanced skin tones, and cinematic color grading."
    },
    {
      name: "After Effects",
      level: "Motion Basics",
      tag: "MOTION",
      accent: "doc",
      description:
        "Clean lower thirds, kinetic titles, Vox-inspired callouts, and subtle visual polish that elevates the cut."
    },
    {
      name: "Google Flow & AI Lab",
      level: "Hybrid Workflows",
      tag: "AI + EDIT",
      accent: "ai",
      description:
        "Generating consistent reference visuals, directing realistic camera motion from still photos, and shaping AI footage into cohesive stories."
    }
  ],

  projects: [
    // ================= TRACK 01: ADVERTISEMENT (MAIN / LATEST + TRENDY REELS) =================
    {
      id: "ad-main-01",
      category: "advertisement",
      subTrack: "main",
      badge: "MAIN · LATEST",
      posterClass: "poster-ad-main",
      cover: "./covers/ad-main-01.jpg",
      title: "samy_final",
      client: "Latest Advertisement Work",
      duration: "FEATURED",
      aspect: "16:9",
      role: "Editor & Colorist",
      tools: ["Premiere Pro", "DaVinci Resolve"],
      tags: ["Main Work", "Editing", "Color Grading"],
      summary:
        "Flagship recent advertisement cut blending sharp pacing, clean audio rhythm, and polished DaVinci Resolve color grading.",
      storyNote:
        "Produced during my freelance return in November 2026 — built to hook viewers quickly while keeping every frame cohesive and brand-ready.",
      videoUrl:
        "https://drive.google.com/file/d/1gNM5Kr2khJzv7MaNNTI4SQ9qcyY1862J/view?usp=sharing",
      accent: "ad"
    },
    {
      id: "ad-main-02",
      category: "advertisement",
      subTrack: "main",
      badge: "MAIN · LATEST",
      posterClass: "poster-ad-main-2",
      cover: "./covers/ad-main-02.jpg",
      title: "Mood_Film_Final",
      client: "Latest Advertisement Work",
      duration: "FEATURED",
      aspect: "16:9",
      role: "Editor & Colorist",
      tools: ["Premiere Pro", "DaVinci Resolve"],
      tags: ["Main Work", "Brand Spot", "Color"],
      summary:
        "Recent commercial edit designed for strong social and brand impact with tight cut timing and cohesive mood grading.",
      storyNote:
        "Handled end-to-end editing and color grading, shaping raw campaign footage into a crisp, scroll-stopping story.",
      videoUrl:
        "https://drive.google.com/file/d/1DtnIm-YSDSG0hRbkK9ibRf847Z9MMIo_/view?usp=sharing",
      accent: "ad"
    },
    {
      id: "ad-main-03",
      category: "advertisement",
      subTrack: "main",
      badge: "MAIN · LATEST",
      posterClass: "poster-ad-main-3",
      cover: "./covers/ad-main-03.jpg",
      title: "sketch_enhanced",
      client: "Latest Advertisement Work",
      duration: "FEATURED",
      aspect: "9:16",
      role: "Editor & Colorist",
      tools: ["Premiere Pro", "DaVinci Resolve", "After Effects"],
      tags: ["Main Work", "Ad Cut", "Social Media"],
      summary:
        "Latest advertisement delivery combining energetic transitions, clear visual hierarchy, and balanced color finishing.",
      storyNote:
        "Built for modern social feeds where every second counts — keeping pacing lively and product visuals front and center.",
      videoUrl:
        "https://drive.google.com/file/d/1xJ_SoakdknINoFO8f7hkionS_gM-OUSH/view?usp=sharing",
      accent: "ad"
    },
    {
      id: "ad-reel-01",
      category: "advertisement",
      subTrack: "reel",
      badge: "TRENDY REEL",
      posterClass: "poster-ad-reel",
      cover: "./covers/ad-reel-01.jpg",
      title: "mood_b",
      client: "Vertical Reel Advertisement",
      duration: "REEL",
      aspect: "9:16",
      role: "Reels Editor & Colorist",
      tools: ["Premiere Pro", "DaVinci Resolve"],
      tags: ["Trendy Reel", "9:16", "Hook"],
      summary:
        "Fast-paced vertical advertisement styled for current social trends, punchy rhythm, and instant viewer retention.",
      storyNote:
        "Optimized for vertical full-screen viewing with snappy beat cuts and energetic color contrast.",
      videoUrl:
        "https://drive.google.com/file/d/1kpQU09brEz84JALGcLkcVJ-6nPB9v2Cc/view?usp=sharing",
      accent: "ad"
    },
    {
      id: "ad-reel-02",
      category: "advertisement",
      subTrack: "reel",
      badge: "TRENDY REEL",
      posterClass: "poster-ad-reel-2",
      cover: "./covers/ad-reel-02.jpg",
      title: "Mood_Proj_10",
      client: "Vertical Reel Advertisement",
      duration: "REEL",
      aspect: "9:16",
      role: "Reels Editor & Colorist",
      tools: ["Premiere Pro", "DaVinci Resolve"],
      tags: ["Trendy Reel", "9:16", "Pacing"],
      summary:
        "Trend-driven vertical brand reel cut for high replay value, crisp transitions, and lively visual momentum.",
      storyNote:
        "Layered tight audio hits and punchy sequencing so the message lands within the first few seconds.",
      videoUrl:
        "https://drive.google.com/file/d/1kxnXFNXJD6j0o7qjAAGu9DBa5yWtyq5V/view?usp=sharing",
      accent: "ad"
    },
    {
      id: "ad-reel-03",
      category: "advertisement",
      subTrack: "reel",
      badge: "TRENDY REEL",
      posterClass: "poster-ad-reel-3",
      cover: "./covers/ad-reel-03.jpg",
      title: "Promo_02",
      client: "Vertical Reel Advertisement",
      duration: "REEL",
      aspect: "9:16",
      role: "Reels Editor & Colorist",
      tools: ["Premiere Pro", "DaVinci Resolve"],
      tags: ["Trendy Reel", "9:16", "Social"],
      summary:
        "Playful social media advertisement reel tuned for mobile audiences with clean visual polish and brisk energy.",
      storyNote:
        "Balanced trendy reel tempo with clean DaVinci Resolve finishing so every frame feels sharp and intentional.",
      videoUrl:
        "https://drive.google.com/file/d/1JS8j6CRWhjXS3R6ckei7X_neviiIFiZy/view?usp=sharing",
      accent: "ad"
    },

    // ================= TRACK 02: DOCUMENTARY & CINEMA =================
    {
      id: "doc-hist",
      category: "documentary",
      badge: "CREDITED · جوناثن هاني",
      posterClass: "poster-doc-1",
      cover: "./covers/doc-hist.jpg",
      title: "Historical Documentary Feature",
      client: "Major Documentary Project",
      duration: "FEATURE",
      aspect: "16:9",
      role: "Assistant Editor · Credited as جوناثن هاني",
      tools: ["Premiere Pro", "AI Reference Clips", "DaVinci Resolve"],
      tags: ["Credited", "Historical", "Assistant Editor"],
      summary:
        "One of my biggest documentary projects — supporting reference-based visual clip generation and timeline editing.",
      storyNote:
        "Credited on screen as «جوناثن هاني». Assisted with generating historically grounded clips using visual references and assembling them smoothly into the edit.",
      videoUrl: "https://www.facebook.com/share/v/1JWKtPJLs9/",
      accent: "doc"
    },
    {
      id: "doc-vox",
      category: "documentary",
      badge: "VOX STYLE · GOOGLE FLOW",
      posterClass: "poster-doc-2",
      cover: "./covers/doc-vox.jpg",
      title: "doaa film_enhanced",
      client: "University Solo Project",
      duration: "EXPLAINER",
      aspect: "16:9",
      role: "Solo Editor & AI Visual Director",
      tools: ["Premiere Pro", "Google Flow", "AI Reference Analysis"],
      tags: ["Vox Style", "Google Flow", "Fast Turnaround"],
      summary:
        "A solo university explainer crafted in Vox editorial style — combining AI-assisted pacing with custom Google Flow photo animation.",
      storyNote:
        "Under a tight deadline, I used AI to analyze my references and existing cuts to finish on time, then brought still images to life in Google Flow with detailed motion prompts to nail the exact visual result.",
      videoUrl:
        "https://drive.google.com/file/d/1P85ZK8Y4G3MjjnIV8TbyeGKebYCBDU3m/view?usp=sharing",
      accent: "doc"
    },
    {
      id: "doc-cine",
      category: "documentary",
      badge: "ORIGIN REEL · CINEMA",
      posterClass: "poster-doc-3",
      cover: "./covers/doc-cine.jpg",
      title: "her",
      client: "Early Career Highlight",
      duration: "REEL",
      aspect: "16:9",
      role: "Editor",
      tools: ["Premiere Pro", "DaVinci Resolve"],
      tags: ["Cinematography", "Origin Edit", "Mood"],
      summary:
        "One of my very first cinematography reel edits — included to show where my love for visual mood and rhythmic cutting began.",
      storyNote:
        "Looking back at this early cut highlights how much my pacing, proxy/post discipline, and color grading have evolved since joining Marvellous Studio.",
      videoUrl:
        "https://drive.google.com/file/d/1WkenSFoN3oUmjMwKDEXa4r2dtcczWGgi/view?usp=sharing",
      accent: "doc"
    },

    // ================= TRACK 03: WORK WITH AI (GOOGLE FLOW + 100% AI EDITED) =================
    {
      id: "ai-flow-01",
      category: "ai",
      subTrack: "flow",
      badge: "GOOGLE FLOW",
      posterClass: "poster-ai-1",
      cover: "./covers/ai-flow-01.jpg",
      title: "Mood_Coffee",
      client: "AI Photo-to-Video Study",
      duration: "FLOW",
      aspect: "9:16",
      role: "Prompt Director & Editor",
      tools: ["Google Flow", "Premiere Pro"],
      tags: ["Google Flow", "Same Reference", "Camera Motion"],
      summary:
        "Generated multiple consistent visuals from a single reference, then directed camera motion and edited them into one cohesive sequence.",
      storyNote:
        "Focuses on visual continuity — keeping subject identity and lighting consistent across shots before shaping rhythm in Premiere Pro.",
      videoUrl:
        "https://drive.google.com/file/d/1gpOZc6fwVKb0UNLFQXXTY2mPViclYTiI/view?usp=sharing",
      accent: "ai"
    },
    {
      id: "ai-flow-02",
      category: "ai",
      subTrack: "flow",
      badge: "GOOGLE FLOW",
      posterClass: "poster-ai-2",
      cover: "./covers/ai-flow-02.jpg",
      title: "08",
      client: "AI Photo-to-Video Study",
      duration: "FLOW",
      aspect: "9:16",
      role: "Prompt Director & Editor",
      tools: ["Google Flow", "Premiere Pro"],
      tags: ["Google Flow", "Still to Video", "Motion"],
      summary:
        "Turning static photographs into dynamic, cinematic camera-motion shots guided by detailed Google Flow prompts.",
      storyNote:
        "Carefully controlled push-ins, pans, and framing stability so generated movement feels purposeful rather than random.",
      videoUrl:
        "https://drive.google.com/file/d/1_AHfkpH0VdSAo3tDjUnvhmK6af0jcl75/view?usp=sharing",
      accent: "ai"
    },
    {
      id: "ai-flow-03",
      category: "ai",
      subTrack: "flow",
      badge: "GOOGLE FLOW",
      posterClass: "poster-ai-3",
      cover: "./covers/ai-flow-03.jpg",
      title: "05",
      client: "AI Photo-to-Video Study",
      duration: "FLOW",
      aspect: "3:4",
      role: "Prompt Director & Editor",
      tools: ["Google Flow", "Premiere Pro"],
      tags: ["Google Flow", "Continuity", "Edit"],
      summary:
        "A cohesive visual story stitched together from AI-generated frames derived from shared visual references.",
      storyNote:
        "Paired controlled motion prompts with deliberate cut points so every animated frame flows naturally into the next.",
      videoUrl:
        "https://drive.google.com/file/d/1kpiwqXmXAICqeAOOh7xcVdw3JmySEJUy/view?usp=drive_link",
      accent: "ai"
    },
    {
      id: "ai-flow-04",
      category: "ai",
      subTrack: "flow",
      badge: "GOOGLE FLOW",
      posterClass: "poster-ai-4",
      cover: "./covers/ai-flow-04.jpg",
      title: "06",
      client: "AI Photo-to-Video Study",
      duration: "FLOW",
      aspect: "4:3",
      role: "Prompt Director & Editor",
      tools: ["Google Flow", "Premiere Pro"],
      tags: ["Google Flow", "Prompt Craft", "Cinema"],
      summary:
        "Exploring cinematic depth and multi-shot visual continuity built from still images and targeted Google Flow prompts.",
      storyNote:
        "Refined prompt wording until camera speed, parallax, and lighting matched the intended storytelling mood.",
      videoUrl:
        "https://drive.google.com/file/d/1BIAtNmprbBbPfZbQ6s0paFBQZPKQk7I2/view?usp=sharing",
      accent: "ai"
    },
    {
      id: "ai-full-01",
      category: "ai",
      subTrack: "full-ai",
      badge: "100% AI EDITED",
      posterClass: "poster-ai-full",
      cover: "./covers/ai-full-01.jpg",
      title: "MOOD_Hot_Chocolate",
      client: "AI Editing Experiment",
      duration: "AI EDIT",
      aspect: "9:16",
      role: "AI Workflow Director",
      tools: ["AI Editing Pipeline", "Prompt Direction"],
      tags: ["100% AI Edited", "Experiment", "Workflow"],
      summary:
        "A dedicated experiment edited completely by AI — exploring where automated assembly shines and how to pair it with human taste.",
      storyNote:
        "Testing fully AI-driven cuts side-by-side with traditional editing helps me deliver faster turnarounds for clients without sacrificing creative control.",
      videoUrl:
        "https://drive.google.com/file/d/1iII8z3qyYa8UBXFD3fmeLEP5Dbw2Gcmk/view?usp=sharing",
      accent: "ai"
    }
  ]
};

/**
 * Safely parses common video URLs into an embed descriptor.
 * Returns { type: "iframe" | "video" | "external" | "placeholder", src: string, provider: string }
 */
window.parseVideoEmbed = function parseVideoEmbed(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") {
    return { type: "placeholder", src: "", provider: "preview" };
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return { type: "placeholder", src: "", provider: "preview" };
  }

  // Relative or direct MP4/WebM/OGG file
  if (/^(\.\/|\/|https?:\/\/).+\.(mp4|webm|ogg)(\?.*)?$/i.test(trimmed)) {
    return { type: "video", src: trimmed, provider: "direct" };
  }

  let parsed;
  try {
    parsed = new URL(trimmed, window.location.href);
  } catch {
    return { type: "placeholder", src: "", provider: "preview" };
  }

  // Only permit http/https URLs for external embeds/links
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return { type: "placeholder", src: "", provider: "preview" };
  }

  const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

  // YouTube (watch, shorts, youtu.be, embed)
  if (host === "youtube.com" || host === "m.youtube.com") {
    const v = parsed.searchParams.get("v");
    if (v && /^[a-zA-Z0-9_-]{6,20}$/.test(v)) {
      return {
        type: "iframe",
        src: "https://www.youtube.com/embed/" + v + "?rel=0&modestbranding=1",
        provider: "youtube"
      };
    }
    const shortsMatch = parsed.pathname.match(/^\/shorts\/([a-zA-Z0-9_-]{6,20})/);
    if (shortsMatch) {
      return {
        type: "iframe",
        src: "https://www.youtube.com/embed/" + shortsMatch[1] + "?rel=0&modestbranding=1",
        provider: "youtube"
      };
    }
    const embedMatch = parsed.pathname.match(/^\/embed\/([a-zA-Z0-9_-]{6,20})/);
    if (embedMatch) {
      return {
        type: "iframe",
        src: "https://www.youtube.com/embed/" + embedMatch[1] + "?rel=0&modestbranding=1",
        provider: "youtube"
      };
    }
  }

  if (host === "youtu.be") {
    const shortId = parsed.pathname.slice(1).split("/")[0];
    if (shortId && /^[a-zA-Z0-9_-]{6,20}$/.test(shortId)) {
      return {
        type: "iframe",
        src: "https://www.youtube.com/embed/" + shortId + "?rel=0&modestbranding=1",
        provider: "youtube"
      };
    }
  }

  // Vimeo
  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const vimeoMatch = parsed.pathname.match(/\/(?:video\/)?(\d{5,15})/);
    if (vimeoMatch) {
      return {
        type: "iframe",
        src: "https://player.vimeo.com/video/" + vimeoMatch[1] + "?title=0&byline=0&portrait=0",
        provider: "vimeo"
      };
    }
  }

  // Google Drive
  if (host === "drive.google.com") {
    const driveMatch = parsed.pathname.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
    const idParam = parsed.searchParams.get("id");
    const fileId = driveMatch ? driveMatch[1] : idParam;
    if (fileId && /^[a-zA-Z0-9_-]+$/.test(fileId)) {
      return {
        type: "iframe",
        src: "https://drive.google.com/file/d/" + fileId + "/preview",
        provider: "gdrive"
      };
    }
  }

  // Facebook (renders a clean external watch card instead of blocked iframe)
  if (host === "facebook.com" || host === "m.facebook.com" || host === "fb.watch") {
    return {
      type: "external",
      src: trimmed,
      provider: "facebook"
    };
  }

  return { type: "placeholder", src: "", provider: "preview" };
};
