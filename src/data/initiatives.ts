import { Initiative } from "@/types";

export const INITIATIVES: Initiative[] = [
  {
    slug: "core-student-community",
    name: "Core Student Community",
    shortTag: "Mock Interviews & Contests",
    category: "Speaking & Arts",
    accent: "purple",
    description:
      "Mock interviews, national speaking competitions, and peer learning across every academic stream to build real-world confidence.",
    longDescription:
      "A 100% free, inclusive community built for students across every discipline—Engineering, Medical, Law, Management, Commerce, Arts & Sciences—to practice mock interviews, compete in national speaking contests, and grow alongside supportive peers.",
    image: "/assets/initiatives/core-community.jpg",
    video: "/assets/initiatives/core-community.mp4",
    format: "100% Free • Pan-India Student Network",
    pathway: "Join the Official WhatsApp & pick your first speaking or mock-interview table.",
    howItWorks: [
      {
        step: "01",
        title: "Drop In As You Are",
        detail: "Zero prerequisites or gatekeeping—students from any branch or semester are welcome.",
      },
      {
        step: "02",
        title: "Practice With Peers",
        detail: "Join weekly mock interviews, structured debates, and national speaking rounds.",
      },
      {
        step: "03",
        title: "Build Real Confidence",
        detail: "Get constructive peer feedback and unlock campus leadership pathways.",
      },
    ],
    highlights: [
      "Multidisciplinary peer groups across 45+ campuses",
      "Mock interviews & practical CV feedback",
      "National speaking competitions & case leagues",
      "Safe, zero-ego environment for beginners",
    ],
    matchingInterests: ["public-speaking", "personal-development", "creativity"],
  },
  {
    slug: "interactup-professionals",
    name: "InteractUp Professionals",
    shortTag: "Networking & Career Moves",
    category: "Careers & Tech",
    accent: "sky",
    description:
      "Cross-industry networking meetups where working professionals and leaders share job opportunities, referrals, transitions, and insights.",
    longDescription:
      "Online and offline professional networking meetups connecting working professionals across Engineering, Medical, Law, Management, Finance & Tech, alongside a Saving & Investment Community for real career & wealth conversations.",
    image: "/assets/initiatives/professionals.jpg",
    video: "/assets/initiatives/professionals.mp4",
    format: "Cross-Industry • Online & Offline Meetups",
    pathway: "Connect with domain circles and attend monthly city networking mixers.",
    howItWorks: [
      {
        step: "01",
        title: "Pick Your Domain Circle",
        detail: "Connect with peers in Tech, Finance, Law, Management, or Healthcare.",
      },
      {
        step: "02",
        title: "Show Up At Mixers",
        detail: "Join candid online roundtables or offline city chapter coffee meetups.",
      },
      {
        step: "03",
        title: "Trade Real Opportunities",
        detail: "Share referrals, transition stories, and practical career playbooks.",
      },
    ],
    highlights: [
      "Zero-ego referrals and candid career transition talks",
      "Domain-specific circles across 6+ industries",
      "Saving & Investment Community discussions",
      "Direct bridge between students and working mentors",
    ],
    matchingInterests: ["technology", "entrepreneurship", "personal-development"],
  },
  {
    slug: "fluency",
    name: "Fluency",
    shortTag: "Soft & Interpersonal Skills",
    category: "Speaking & Arts",
    accent: "lime",
    description:
      "Weekly certified fluency batches, impromptu debates, and interpersonal skill circles designed to eliminate stage fear—100% free.",
    longDescription:
      "InteractUp's flagship speaking playground. Small-group weekly fluency batches and weekend impromptu debate sessions help members think on their feet, overcome stage fright, and articulate ideas with warmth and clarity.",
    image: "/assets/initiatives/fluency.jpg",
    video: "/assets/initiatives/fluency.mp4",
    format: "100% Free • Weekly Certified Batches",
    pathway: "Reserve a spot in a small weekend fluency batch or drop into a debate table.",
    howItWorks: [
      {
        step: "01",
        title: "Pick a Small Batch",
        detail: "Intimate groups ensure everyone gets real speaking time every session.",
      },
      {
        step: "02",
        title: "Impromptu Prompts",
        detail: "Practice 60-second impromptu speaking, storytelling, and friendly rebuttals.",
      },
      {
        step: "03",
        title: "Track Your Streak",
        detail: "Build vocal confidence week over week and earn verified fluency recognition.",
      },
    ],
    highlights: [
      "Small-batch coaching so nobody gets left out",
      "Impromptu debates & real-time feedback",
      "100% free for all students and builders",
      "Eliminates stage fear through supportive repetition",
    ],
    matchingInterests: ["public-speaking", "personal-development", "movies"],
  },
  {
    slug: "mind-nutrients",
    name: "Mind Nutrients",
    shortTag: "Valuations, AI & Strategy",
    category: "Careers & Tech",
    accent: "orange",
    description:
      "Invite-only peer sessions teaching hard skills including financial valuations, latest AI updates, AI tools, and practical business strategy.",
    longDescription:
      "Weekly peer-learning batches where small groups of 6–7 multidisciplinary builders pick modern topics—AI workflows, financial valuations, policy & law, healthcare/tech systems, and strategy—to study independently and teach each other live.",
    image: "/assets/initiatives/mind-nutrients.jpg",
    video: "/assets/initiatives/mind-nutrients.mp4",
    format: "Weekly Peer Batches • 6–7 Builders",
    pathway: "Apply for a weekly Mind Nutrients cohort and pick your first breakdown topic.",
    howItWorks: [
      {
        step: "01",
        title: "Pick a Modern Topic",
        detail: "Choose from AI tools, financial valuations, business strategy, or tech systems.",
      },
      {
        step: "02",
        title: "Teach Back in 10 Mins",
        detail: "Study independently and break down the framework for 6–7 peers under a timer.",
      },
      {
        step: "03",
        title: "Sharpen Rapid Thinking",
        detail: "Accelerate your own mastery by teaching others and fielding tough questions.",
      },
    ],
    highlights: [
      "Hands-on AI workflows & latest AI tool breakdowns",
      "Financial valuations & real-world business strategy",
      "Rapid thought structuring under strict timers",
      "Learn-by-teaching peer accountability",
    ],
    matchingInterests: ["technology", "entrepreneurship", "personal-development"],
  },
  {
    slug: "connect-circle",
    name: "Connect Circle",
    shortTag: "Friendships & Wellbeing",
    category: "Wellness & Global",
    accent: "pink",
    description:
      "Warm, supportive peer circles where strangers become real friends—helping members beat stress, isolation, and loneliness.",
    longDescription:
      "Not every interaction has to be about resumes or pitches. Connect Circle creates cozy online tables and offline city chapter hangouts where students and young professionals talk openly, share life stories, and build genuine friendships.",
    image: "/assets/initiatives/connect-circle.jpg",
    video: "/assets/initiatives/connect-circle.mp4",
    format: "Online & City Meetups • Zero-Ego Space",
    pathway: "Join a weekend Connect Circle table or an upcoming city chapter meetup.",
    howItWorks: [
      {
        step: "01",
        title: "Grab a Seat",
        detail: "Join a small, welcoming circle—no networking pressure, no pitch decks.",
      },
      {
        step: "02",
        title: "Break the Ice",
        detail: "Use playful prompts and real conversations to move past small talk.",
      },
      {
        step: "03",
        title: "Leave With Friends",
        detail: "Stay connected in city chapters across Delhi NCR, Bengaluru, Mumbai & beyond.",
      },
    ],
    highlights: [
      "Safe, judgment-free space to beat campus isolation",
      "Offline city chapter coffee & hangout mixers",
      "Guided icebreakers that spark real friendships",
      "Open to students and young professionals alike",
    ],
    matchingInterests: ["travel", "music", "movies", "sports", "gaming"],
  },
  {
    slug: "interactup-social",
    name: "InteractUp Social",
    shortTag: "Schools & Community Care",
    category: "Wellness & Global",
    accent: "lime",
    description:
      "Grassroots social welfare drives across schools and local communities delivering education support and civic impact.",
    longDescription:
      "InteractUp Social mobilizes student volunteers and campus chapters for grassroots social impact—supporting local schools, mentoring younger students, and running community care drives across Indian cities.",
    image: "/assets/initiatives/interactup-social.jpg",
    video: "/assets/initiatives/interactup-social.mp4",
    format: "Grassroots Volunteering • NGO & School Drives",
    pathway: "Volunteer with your local campus chapter or join a weekend school outreach drive.",
    howItWorks: [
      {
        step: "01",
        title: "Join a Local Drive",
        detail: "Sign up for weekend school mentorship or community care activities.",
      },
      {
        step: "02",
        title: "Show Up Together",
        detail: "Team up with fellow students to run workshops, stationery drives, and mentoring.",
      },
      {
        step: "03",
        title: "Create Tangible Impact",
        detail: "See the direct difference in local classrooms and neighbourhoods.",
      },
    ],
    highlights: [
      "Grassroots school outreach & student mentoring",
      "NGO volunteering & National Core Committee pathways",
      "Hands-on civic empathy and teamwork",
      "Open to volunteers across all colleges",
    ],
    matchingInterests: ["personal-development", "travel", "sports"],
  },
  {
    slug: "interactup-international",
    name: "InteractUp International",
    shortTag: "Global Delegates & Summits",
    category: "Wellness & Global",
    accent: "sky",
    description:
      "Monthly international youth conferences uniting delegates across countries for global dialogue, summits, and cross-border exchanges.",
    longDescription:
      "InteractUp International hosts monthly meets with global delegates, giving selected campus students exclusive international delegation opportunities, cross-cultural roundtables, and global perspective exchanges.",
    image: "/assets/initiatives/interactup-international.jpg",
    video: "/assets/initiatives/interactup-international.mp4",
    format: "Monthly Global Meets • Cross-Border Exchanges",
    pathway: "Attend monthly international open meets or apply for campus delegation cohorts.",
    howItWorks: [
      {
        step: "01",
        title: "Attend Monthly Meets",
        detail: "Join global youth sessions featuring delegates from multiple countries.",
      },
      {
        step: "02",
        title: "Exchange Perspectives",
        detail: "Collaborate on cross-border themes, culture, and youth leadership.",
      },
      {
        step: "03",
        title: "Represent Your Campus",
        detail: "Earn selection into exclusive international delegation opportunities.",
      },
    ],
    highlights: [
      "Monthly international youth conferences",
      "Cross-border dialogue with global student delegates",
      "Exclusive delegation pathways for campus chapters",
      "Cultural exchange & global friendships",
    ],
    matchingInterests: ["travel", "public-speaking", "movies"],
  },
  {
    slug: "live-projects",
    name: "Live Projects",
    shortTag: "Audits, Research & Corporate",
    category: "Founders & Projects",
    accent: "purple",
    description:
      "Multi-city industry assignments including stock audits, mystery & fixed asset audits, market research, and direct corporate collaborations.",
    longDescription:
      "Bridging academics and the real corporate world—our vetted pan-India cohorts of multidisciplinary student leaders execute structured on-ground assignments across 45+ Indian cities including Delhi NCR, Mumbai, Bengaluru, Pune, Kolkata, and Tier-2/3 hubs.",
    image: "/assets/initiatives/live-projects.jpg",
    video: "/assets/initiatives/live-projects.mp4",
    format: "Pan-India Execution • 45+ Cities",
    pathway: "Apply to join a vetted city cohort or partner with us as a brand.",
    howItWorks: [
      {
        step: "01",
        title: "Get Vetted & Trained",
        detail: "Complete a quick onboarding brief on audit protocols and field reporting.",
      },
      {
        step: "02",
        title: "Execute On-Ground",
        detail: "Carry out mystery audits, stock checks, or market research in your city.",
      },
      {
        step: "03",
        title: "Earn Real Experience",
        detail: "Build verifiable corporate execution credentials beyond textbooks.",
      },
    ],
    highlights: [
      "Mystery Audits, Fixed Asset Audits & Stock Audits",
      "Pan-India Market & Youth Consumer Research",
      "Campus Activation & Brand Awareness Drives",
      "Executed across 45+ cities including Tier-2/3 hubs",
    ],
    matchingInterests: ["entrepreneurship", "technology", "personal-development"],
  },
  {
    slug: "blueprint-syndicate",
    name: "Blueprint Syndicate",
    shortTag: "Build & Test New Ideas",
    category: "Founders & Projects",
    accent: "lime",
    description:
      "Collaborative innovation syndicate where builders design business models, prototype concepts, and test new ideas live.",
    longDescription:
      "Have an idea scribbled in a notebook? Blueprint Syndicate is where student builders, designers, and engineers team up to turn rough concepts into testable prototypes, stress-test business models, and ship real experiments.",
    image: "/assets/initiatives/blueprint-syndicate.jpg",
    video: "/assets/initiatives/blueprint-syndicate.mp4",
    format: "Builder Lab • Prototype & Validate",
    pathway: "Bring a rough idea or join an active build squad to prototype together.",
    howItWorks: [
      {
        step: "01",
        title: "Pitch on a Napkin",
        detail: "Share a raw concept without needing a 30-slide deck.",
      },
      {
        step: "02",
        title: "Form a Build Squad",
        detail: "Pair up with designers, coders, and storytellers from the community.",
      },
      {
        step: "03",
        title: "Test With Real Humans",
        detail: "Demo your prototype live and iterate based on honest user feedback.",
      },
    ],
    highlights: [
      "Hands-on prototyping & business model design",
      "Cross-disciplinary co-builder matching",
      "Live testing ground for experimental ideas",
      "Direct feeder into Start-Up Group pitch arenas",
    ],
    matchingInterests: ["technology", "design", "entrepreneurship", "creativity", "gaming"],
  },
  {
    slug: "startup-group",
    name: "Start-Up Group",
    shortTag: "Funding Expos & Summits",
    category: "Founders & Projects",
    accent: "orange",
    description:
      "Founder ecosystem connecting early-stage startups with funding expos, venture capital pathways, pitch arenas, and business exposure.",
    longDescription:
      "Built for aspiring founders and early-stage builders: get access to startup summits, funding opportunities, pitching competitions, and an international testing ground where new ideas are tried and refined.",
    image: "/assets/initiatives/startup-group.jpg",
    video: "/assets/initiatives/startup-group.mp4",
    format: "Founder Ecosystem • Pitch & Scale",
    pathway: "Join the founder circle to prep your pitch and connect with upcoming expos.",
    howItWorks: [
      {
        step: "01",
        title: "Refine Your Story",
        detail: "Sharpen your problem statement and unit economics with fellow founders.",
      },
      {
        step: "02",
        title: "Step Into Pitch Arenas",
        detail: "Present at community demo days and startup summits.",
      },
      {
        step: "03",
        title: "Unlock Ecosystem Access",
        detail: "Connect with funding expos, mentors, and early adopters.",
      },
    ],
    highlights: [
      "Pitching competitions & demo nights",
      "Funding expos & startup summit access",
      "Founder peer-support & candid feedback",
      "International idea testing ground",
    ],
    matchingInterests: ["entrepreneurship", "technology", "public-speaking"],
  },
  {
    slug: "theatre-group",
    name: "Theatre Group",
    shortTag: "Stage Acting & Expression",
    category: "Speaking & Arts",
    accent: "pink",
    description:
      "Expressive stage acting, storytelling, and scriptwriting collectives that build vocal projection and natural stage presence.",
    longDescription:
      "Whether you love improv, theatre, scriptwriting, or just want to loosen up and have fun—InteractUp's Theatre Group turns performance into a joyful playground for vocal projection, body language, and creative expression.",
    image: "/assets/initiatives/theatre-group.jpg",
    video: "/assets/initiatives/theatre-group.mp4",
    format: "Creative Collective • Improv & Stagecraft",
    pathway: "Jump into a Thursday improv warm-up or collaborate on a short community script.",
    howItWorks: [
      {
        step: "01",
        title: "Warm Up & Play",
        detail: "Start with fun, zero-pressure improv games and vocal exercises.",
      },
      {
        step: "02",
        title: "Co-Create Scenes",
        detail: "Write, direct, or act in short sketches and storytelling showcases.",
      },
      {
        step: "03",
        title: "Own Any Room",
        detail: "Carry natural stage presence into interviews, talks, and everyday life.",
      },
    ],
    highlights: [
      "Improv nights & expressive storytelling",
      "Scriptwriting & character workshops",
      "Vocal projection & body language confidence",
      "Open to complete beginners and theatre lovers",
    ],
    matchingInterests: ["creativity", "movies", "music", "photography", "public-speaking"],
  },
  {
    slug: "inspire-talk",
    name: "InspireTalk",
    shortTag: "Leaders & Founders",
    category: "Speaking & Arts",
    accent: "sky",
    description:
      "Exclusive speaker sessions where industry leaders, VPs, and founders share candid execution playbooks and career lessons.",
    longDescription:
      "Skip the rehearsed PR answers. InspireTalk brings industry leaders, VPs, and founders into intimate, interactive sessions where students ask real questions and hear unfiltered stories of pivots, failures, and breakthroughs.",
    image: "/assets/initiatives/inspire-talk.jpg",
    video: "/assets/initiatives/inspire-talk.mp4",
    format: "Candid Speaker Sessions • Live Q&A",
    pathway: "RSVP for the next InspireTalk session and submit your questions live.",
    howItWorks: [
      {
        step: "01",
        title: "Meet Real Builders",
        detail: "Hear directly from VPs, founders, and domain leaders.",
      },
      {
        step: "02",
        title: "Ask Unfiltered Questions",
        detail: "Interactive Q&A prioritizes genuine student curiosity over scripted panels.",
      },
      {
        step: "03",
        title: "Apply the Playbook",
        detail: "Walk away with concrete next steps for your own projects and career.",
      },
    ],
    highlights: [
      "Candid execution playbooks from founders & VPs",
      "Interactive live Q&A with no fluff",
      "Cross-industry insights for students & pros",
      "Free access for community members",
    ],
    matchingInterests: ["entrepreneurship", "public-speaking", "personal-development"],
  },
  {
    slug: "linkedin-personal-branding",
    name: "LinkedIn Personal Branding",
    shortTag: "Profile & Audience Growth",
    category: "Careers & Tech",
    accent: "white",
    description:
      "Structured profile optimization, organic LinkedIn reach growth, CV reviews, and collaborative professional visibility.",
    longDescription:
      "Turn your real-world learnings, fluency streaks, and live project wins into authentic visibility. Get hands-on profile teardowns, CV reviews, and storytelling frameworks that help opportunities find you.",
    image: "/assets/initiatives/linkedin-branding.jpg",
    video: "/assets/initiatives/linkedin-branding.mp4",
    format: "Growth Labs • CV & Profile Reviews",
    pathway: "Bring your LinkedIn profile for a peer teardown and storytelling sprint.",
    howItWorks: [
      {
        step: "01",
        title: "Audit Your Profile",
        detail: "Fix your headline, about section, and proof-of-work framing.",
      },
      {
        step: "02",
        title: "Tell Authentic Stories",
        detail: "Turn your projects, events, and learnings into engaging posts.",
      },
      {
        step: "03",
        title: "Grow Organically",
        detail: "Collaborate with peers for thoughtful feedback and consistent visibility.",
      },
    ],
    highlights: [
      "1-on-1 & group LinkedIn profile teardowns",
      "CV reviews & portfolio storytelling",
      "Organic reach without cringe hustle-bro templates",
      "Turn community wins into career proof",
    ],
    matchingInterests: ["design", "photography", "creativity", "personal-development"],
  },
];
