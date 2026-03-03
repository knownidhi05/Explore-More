export interface Interest {
  id: string;
  name: string;
  icon: string;
  shortDesc: string;
  whatIsIt: string;
  whyImportant: string;
  skills: string[];
  howToStart: string;
  careers: string[];
  impact: string;
  quote: string;
}

export const interests: Interest[] = [
  {
    id: "art",
    name: "Art & Design",
    icon: "🎨",
    shortDesc: "Express yourself through visual creativity",
    whatIsIt: "Art & Design is the practice of creating visual compositions that communicate ideas, evoke emotions, and solve problems through color, form, and typography.",
    whyImportant: "Every product, website, and brand you love was shaped by a designer. Art drives culture, innovation, and communication in ways nothing else can.",
    skills: ["Color Theory", "Typography", "Composition", "Digital Illustration", "UI/UX Design", "3D Modeling"],
    howToStart: "Start with free tools like Figma or Canva. Practice daily sketching, study color theory basics, and recreate designs you admire. Join design communities on Dribbble and Behance.",
    careers: ["Graphic Designer", "UI/UX Designer", "Art Director", "Motion Designer", "Brand Strategist", "3D Artist"],
    impact: "Design shapes how 4.5 billion internet users interact with technology daily. Good design saves lives in healthcare, makes education accessible, and drives billion-dollar brands.",
    quote: "Design is not just what it looks like and feels like. Design is how it works. — Steve Jobs",
  },
  {
    id: "music",
    name: "Music",
    icon: "🎵",
    shortDesc: "Create and experience the universal language",
    whatIsIt: "Music is the art of organizing sound in time to express ideas and emotions. It spans composition, performance, production, and audio engineering.",
    whyImportant: "Music is humanity's oldest art form. It transcends language barriers, heals minds, powers industries worth $26 billion, and connects people across cultures.",
    skills: ["Music Theory", "Instrument Proficiency", "Audio Production", "Mixing & Mastering", "Songwriting", "Ear Training"],
    howToStart: "Pick an instrument or start with a DAW like GarageBand or LMMS. Learn basic music theory, practice scales, and try producing simple beats. YouTube has amazing free tutorials.",
    careers: ["Music Producer", "Sound Engineer", "Composer", "Session Musician", "Music Therapist", "DJ"],
    impact: "Music therapy reduces anxiety by 65% in clinical studies. The global music industry employs millions and influences fashion, film, gaming, and social movements.",
    quote: "Music gives a soul to the universe, wings to the mind, flight to the imagination. — Plato",
  },
  {
    id: "fitness",
    name: "Fitness & Sports",
    icon: "💪",
    shortDesc: "Push your limits and transform your body",
    whatIsIt: "Fitness encompasses physical training, nutrition science, athletic performance, and holistic wellness practices that optimize human potential.",
    whyImportant: "Physical health is the foundation of everything. Regular exercise reduces disease risk by 50%, boosts cognitive function, and adds years to your life.",
    skills: ["Exercise Programming", "Nutrition Planning", "Anatomy Knowledge", "Coaching", "Sport-Specific Training", "Recovery Techniques"],
    howToStart: "Start with bodyweight exercises at home. Follow a beginner program like Couch to 5K or Starting Strength. Track your nutrition and stay consistent for 30 days.",
    careers: ["Personal Trainer", "Sports Coach", "Physiotherapist", "Nutritionist", "Sports Psychologist", "Fitness Influencer"],
    impact: "The global fitness industry is worth $96 billion. Athletes inspire billions and sports drive community building, mental health awareness, and social change.",
    quote: "The body achieves what the mind believes. — Napoleon Hill",
  },
  {
    id: "coding",
    name: "Coding",
    icon: "💻",
    shortDesc: "Build the future with lines of code",
    whatIsIt: "Coding is the practice of writing instructions for computers to create software, websites, apps, AI systems, and digital solutions that solve real-world problems.",
    whyImportant: "Software is eating the world. Every industry needs developers. Coding is the most in-demand skill of the 21st century with 1.4 million unfilled jobs in the US alone.",
    skills: ["Programming Languages", "Problem Solving", "Data Structures", "Web Development", "Version Control", "System Design"],
    howToStart: "Start with HTML/CSS for web basics, then learn JavaScript or Python. Use freeCodeCamp, The Odin Project, or CS50. Build projects from day one — that's how you really learn.",
    careers: ["Software Engineer", "Web Developer", "Data Scientist", "DevOps Engineer", "Mobile Developer", "AI/ML Engineer"],
    impact: "Software powers healthcare, education, transportation, and communication for 8 billion people. Open source has democratized technology and created trillion-dollar ecosystems.",
    quote: "First, solve the problem. Then, write the code. — John Johnson",
  },
  {
    id: "travel",
    name: "Travel & Culture",
    icon: "✈️",
    shortDesc: "Explore the world and broaden your horizons",
    whatIsIt: "Travel & Culture is about exploring diverse places, understanding different societies, and experiencing the rich tapestry of human civilization firsthand.",
    whyImportant: "Travel breaks biases, builds empathy, and develops adaptability. It's the best education money can buy and creates memories that shape who you become.",
    skills: ["Cultural Awareness", "Language Skills", "Planning & Logistics", "Photography", "Storytelling", "Adaptability"],
    howToStart: "Start local — explore your own city like a tourist. Learn a new language on Duolingo. Read travel blogs, plan a budget trip, and document your adventures.",
    careers: ["Travel Blogger", "Tour Guide", "Cultural Consultant", "Travel Agent", "Documentary Filmmaker", "Diplomat"],
    impact: "Tourism contributes $9.6 trillion to the global economy and employs 1 in 10 people worldwide. Cultural exchange promotes peace and international understanding.",
    quote: "The world is a book and those who do not travel read only one page. — Saint Augustine",
  },
  {
    id: "reading",
    name: "Reading & Writing",
    icon: "📚",
    shortDesc: "Craft stories and absorb knowledge",
    whatIsIt: "Reading & Writing is the art and discipline of consuming, analyzing, and creating written content — from novels and poetry to journalism and technical writing.",
    whyImportant: "Writing is thinking made visible. Strong communicators earn 20% more on average. Reading builds empathy, vocabulary, and critical thinking like nothing else.",
    skills: ["Creative Writing", "Critical Analysis", "Research", "Editing", "Storytelling", "Content Strategy"],
    howToStart: "Read 20 minutes daily. Start a journal or blog. Join a writing community like NaNoWriMo. Study great writers by analyzing their sentence structure and word choices.",
    careers: ["Author", "Content Writer", "Editor", "Journalist", "Copywriter", "Technical Writer"],
    impact: "The publishing industry is worth $120 billion. Great writing has sparked revolutions, changed laws, built movements, and shaped how humanity thinks.",
    quote: "Either write something worth reading or do something worth writing. — Benjamin Franklin",
  },
  {
    id: "dance",
    name: "Dance",
    icon: "💃",
    shortDesc: "Move your body, express your soul",
    whatIsIt: "Dance is the art of rhythmic movement that combines physical expression, storytelling, and cultural tradition into a powerful form of communication.",
    whyImportant: "Dance improves physical health, mental well-being, coordination, and social connection. It's one of humanity's oldest and most universal forms of expression.",
    skills: ["Rhythm & Timing", "Flexibility", "Choreography", "Stage Presence", "Body Awareness", "Musical Interpretation"],
    howToStart: "Take a beginner class in any style that excites you — hip-hop, salsa, contemporary, or Bollywood. Follow YouTube tutorials. Practice in front of a mirror daily.",
    careers: ["Professional Dancer", "Choreographer", "Dance Teacher", "Dance Therapist", "Performance Artist", "Dance Studio Owner"],
    impact: "Dance therapy reduces depression symptoms by 47%. The global dance industry spans entertainment, fitness, therapy, and cultural preservation across every continent.",
    quote: "Dance is the hidden language of the soul. — Martha Graham",
  },
  {
    id: "photography",
    name: "Photography",
    icon: "📸",
    shortDesc: "Capture moments that tell stories",
    whatIsIt: "Photography is the art and science of capturing light to create images that document reality, express ideas, and preserve moments in time.",
    whyImportant: "A single photograph can change the world. Photography drives journalism, marketing, art, science, and personal memory in our increasingly visual culture.",
    skills: ["Composition", "Lighting", "Post-Processing", "Camera Settings", "Storytelling", "Color Grading"],
    howToStart: "Start with your phone camera. Learn the rule of thirds and natural lighting. Practice shooting daily. Edit with free tools like Snapseed. Study photographers you admire.",
    careers: ["Portrait Photographer", "Photojournalist", "Commercial Photographer", "Photo Editor", "Wedding Photographer", "Fine Art Photographer"],
    impact: "Photography documents history, drives social media ($100B+ ad industry), advances science through imaging, and gives voice to communities worldwide.",
    quote: "Photography is the story I fail to put into words. — Destin Sparks",
  },
];
