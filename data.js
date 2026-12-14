/* =====================================================================
   shihabp — PERSONAL DATA FILE
   Edit ONLY this file to change your info on every page.
   Put your photos inside the /images folder and write the file names here.
   ===================================================================== */
window.SITE = {
  /* ---------- Identity (used on all pages) ---------- */
  name: "shihabp",                 // site title
  fullName: "Shihab P",            // your real name
  roles: ["Creative Mind", "Developer", "Dreamer", "Explorer"], // typing animation on Home
  tagline: "Welcome to my little corner of the internet.",
  photo: "images/profile.jpg",     // main profile photo
  location: "Abu Dhabi, UAE",
  email: "your-email@example.com",
  phone: "+971 00 000 0000",
  available: "Open to new ideas & collaborations",

  /* ---------- Social links (leave "" to hide) ---------- */
  social: [
    { label: "GitHub",    url: "https://github.com/yourname",        icon: "GH" },
    { label: "Instagram", url: "https://instagram.com/yourname",     icon: "IG" },
    { label: "LinkedIn",  url: "https://linkedin.com/in/yourname",   icon: "IN" },
    { label: "X",         url: "https://x.com/yourname",             icon: "X"  },
    { label: "WhatsApp",  url: "https://wa.me/971000000000",         icon: "WA" }
  ],

  /* ---------- Home page numbers ---------- */
  stats: [
    { value: 5,   suffix: "+", label: "Years of Experience" },
    { value: 30,  suffix: "+", label: "Projects Done" },
    { value: 12,  suffix: "",  label: "Countries Visited" },
    { value: 100, suffix: "%", label: "Passion" }
  ],

  /* ---------- About page ---------- */
  about: {
    heading: "Hi, I'm Shihab",
    paragraphs: [
      "Write your story here. Who are you, where are you from, and what drives you?",
      "Add a second paragraph about what you do, what you love, and where you are heading."
    ],
    facts: [
      { label: "Full Name",  value: "Shihab P" },
      { label: "Born",       value: "Your birth year" },
      { label: "From",       value: "Your hometown" },
      { label: "Lives in",   value: "Abu Dhabi, UAE" },
      { label: "Languages",  value: "English, Malayalam, Arabic" },
      { label: "Status",     value: "Always learning" }
    ],
    interests: ["Technology", "Travel", "Photography", "Music", "Football", "Coffee", "Design", "Books"],
    quote: "Make something you are proud of, then make it better."
  },

  /* ---------- Journey page (timeline) ---------- */
  journey: [
    { year: "2026", title: "Launched shihabp.com", place: "Online",     text: "Built my personal website and put it on GitHub." },
    { year: "2024", title: "Your latest role",     place: "Company / School", text: "Describe what you did and what you achieved." },
    { year: "2021", title: "Another milestone",    place: "Place",      text: "A job, a degree, a trip, a project, anything important." },
    { year: "2018", title: "Where it started",     place: "Place",      text: "The first step of your story." }
  ],

  /* ---------- Skills page ---------- */
  skills: [
    { name: "Skill One",    level: 90 },
    { name: "Skill Two",    level: 80 },
    { name: "Skill Three",  level: 75 },
    { name: "Skill Four",   level: 70 },
    { name: "Skill Five",   level: 60 }
  ],
  tools: ["HTML", "CSS", "JavaScript", "Git", "Figma", "Photoshop", "Excel", "Your Tool"],

  /* ---------- Gallery page ----------
     Copy photos to /images and list them. category is used for the filter buttons. */
  gallery: [
    { src: "images/photo1.jpg", caption: "Caption for photo 1", category: "Life" },
    { src: "images/photo2.jpg", caption: "Caption for photo 2", category: "Travel" },
    { src: "images/photo3.jpg", caption: "Caption for photo 3", category: "Life" },
    { src: "images/photo4.jpg", caption: "Caption for photo 4", category: "Family" },
    { src: "images/photo5.jpg", caption: "Caption for photo 5", category: "Travel" },
    { src: "images/photo6.jpg", caption: "Caption for photo 6", category: "Friends" }
  ],

  /* ---------- Background ----------
     theme: "aurora" | "sunset" | "ocean" | "forest" | "neon"
     image: optional custom picture, e.g. "images/background.jpg" (leave "" for none)
     particles: animated constellation on/off */
  background: {
    theme: "aurora",
    image: "",
    imageOpacity: 0.35,
    particles: true
  }
};
