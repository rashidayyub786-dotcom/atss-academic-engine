/** ATSS AI Academy and Digital Skills Academy (Claude-written programme; schools can adapt). */
export interface Stage { band: string; grades: string[]; focus: string; strands: [string, string][] }

const G = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => `Grade ${a + i}`)

export const AI_PATHWAY: Stage[] = [
  { band: 'Play Group – Prep', grades: ['Play Group', 'Nursery', 'Prep'], focus: 'Unplugged thinking, little screen time',
    strands: [['Patterns & sorting', 'Find and continue patterns; sort objects by rules'], ['Instructions', 'Follow and give simple step-by-step instructions'], ['Machines around us', 'Name helpful machines; smart devices listen and answer'], ['Safety', 'Use devices only with an adult; screen-time rules']] },
  { band: 'Grades 1 – 3', grades: G(1, 3), focus: 'What AI is, safe use, creativity',
    strands: [['AI literacy', 'Machines learn from many examples'], ['Algorithms', 'Sequences, loops and debugging (unplugged + blocks)'], ['Creativity', 'Digital drawings, cards and stories'], ['Responsible use', 'Personal information stays private; tell an adult']] },
  { band: 'Grades 4 – 5', grades: G(4, 5), focus: 'AI-assisted learning, first prompts, block coding',
    strands: [['Prompting basics', 'Role + task + format; ask for simple explanations'], ['Block coding', 'Events, loops, conditions, variables'], ['Data', 'Collect and chart class data'], ['Responsible AI', 'AI makes mistakes; check with books; don\'t copy answers']] },
  { band: 'Grades 6 – 8', grades: G(6, 8), focus: 'Prompt engineering, Python, robotics, projects',
    strands: [['Prompt engineering', 'Context, examples, constraints, iteration'], ['Programming', 'Python variables, conditions, loops, functions'], ['Robotics', 'Sensors, actuators, simple automation'], ['Data literacy', 'Training data, bias, charts'], ['Research with AI', 'Ask, verify, cite']] },
  { band: 'Grades 9 – 10', grades: G(9, 10), focus: 'Applications, automation, ethics, capstone',
    strands: [['AI applications', 'Health, farming, education case studies'], ['Programming & automation', 'Files, data analysis, scripts that save time'], ['Ethics & law', 'Bias, privacy, copyright, deepfakes'], ['Capstone', 'Plan, build and present a real solution for school or community']] },
]

export interface Course { id: string; name: string; grades: string[]; tools: string; modules: string[] }

export const DIGITAL_COURSES: Course[] = [
  { id: 'typing', name: 'Computer Fundamentals & Typing', grades: G(1, 10), tools: 'Any computer, free typing tutor', modules: ['Using the computer safely', 'Home-row typing', 'Typing speed and accuracy', 'Files and folders'] },
  { id: 'office', name: 'Documents, Spreadsheets & Presentations', grades: G(4, 10), tools: 'LibreOffice / Google Docs (school account)', modules: ['Formatting a professional document', 'Tables and simple formulas', 'Charts from data', 'Presentation design and delivery'] },
  { id: 'design', name: 'Graphic Design', grades: G(4, 10), tools: 'Canva (teacher-managed), Inkscape, GIMP', modules: ['Design principles: contrast, alignment, repetition', 'Typography and colour', 'Poster for a school event', 'Social media post design', 'Logo concept (practice brand)'] },
  { id: 'illustration', name: 'Digital Illustration', grades: G(4, 10), tools: 'Krita, tablet drawing apps', modules: ['Shapes to drawings', 'Layers and colouring', 'Character design', 'Educational illustration'] },
  { id: 'video', name: 'Video Editing', grades: G(6, 10), tools: 'CapCut desktop / Shotcut / Kdenlive', modules: ['Planning a short video (storyboard)', 'Cutting, trimming and transitions', 'Titles, captions and music (copyright-safe)', 'Educational explainer video project'] },
  { id: 'audio', name: 'Audio Production', grades: G(6, 10), tools: 'Audacity', modules: ['Recording clear voice', 'Noise removal and editing', 'Podcast episode for school'] },
  { id: 'web', name: 'Web Development', grades: G(6, 10), tools: 'VS Code, browser, GitHub Pages (teacher account)', modules: ['HTML structure', 'CSS styling', 'Responsive pages', 'Personal portfolio website', 'School project website'] },
  { id: 'programming', name: 'Programming with Python', grades: G(6, 10), tools: 'Python, Thonny / online IDE', modules: ['Variables and input', 'Conditions and loops', 'Functions', 'Mini project: quiz app', 'Working with data files'] },
  { id: 'robotics', name: 'Robotics & Automation', grades: G(6, 10), tools: 'Arduino / micro:bit simulators or kits', modules: ['Circuits and sensors', 'Coding a microcontroller', 'Line-following robot', 'Automation project for school'] },
  { id: 'marketing', name: 'Digital Marketing', grades: G(8, 10), tools: 'Canva, spreadsheets (simulated campaigns)', modules: ['Audience and message', 'Content calendar', 'Ethical advertising and honesty', 'Campaign plan for a school event'] },
  { id: 'content', name: 'Content Creation', grades: G(7, 10), tools: 'Phone camera, CapCut, Canva', modules: ['Script writing', 'Filming basics', 'Editing for short-form', 'Educational content channel plan (supervised, private)'] },
  { id: 'data', name: 'Data Handling', grades: G(7, 10), tools: 'Spreadsheets', modules: ['Collecting survey data (anonymous)', 'Cleaning data', 'Charts and dashboards', 'Data story presentation'] },
  { id: 'ecommerce', name: 'E-commerce Basics', grades: G(8, 10), tools: 'Simulated store (spreadsheet / mock website)', modules: ['Products, pricing and profit', 'Product photos and descriptions', 'Orders and customer service (role play)', 'Mock online store project'] },
  { id: 'freelancing', name: 'Freelancing Fundamentals (supervised)', grades: G(9, 10), tools: 'Portfolio site, email (school-supervised)', modules: ['Skills and portfolio', 'Reading a client brief', 'Proposals and pricing concepts', 'Revisions, delivery and ethics', 'Scam prevention and legal age rules'] },
  { id: 'entrepreneurship', name: 'Entrepreneurship', grades: G(8, 10), tools: 'Business model canvas (paper/slides)', modules: ['Finding a problem to solve', 'Business model canvas', 'Budget and costs', 'Pitch presentation'] },
  { id: 'ai-tools', name: 'AI-Assisted Productivity & Research', grades: G(6, 10), tools: 'Claude (teacher-supervised)', modules: ['Prompting for learning', 'Research and fact-checking', 'Summaries and study notes', 'Honest use: citing AI help'] },
]
