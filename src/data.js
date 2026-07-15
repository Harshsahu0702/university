import {
  Atom,
  Award,
  Banknote,
  BrainCircuit,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Cpu,
  GraduationCap,
  HeartPulse,
  Landmark,
  LibraryBig,
  MapPin,
  Microscope,
  Palette,
  Scale,
  ShieldCheck,
  Sparkles,
  Trophy,
  UsersRound
} from 'lucide-react';
import { image } from './utils/images';

export const stats = [
  ['20000+', 'Students'],
  ['150+', 'Courses'],
  ['95%', 'Placement'],
  ['50+', 'Clubs']
];

export const faculties = [
  ['Medicine', HeartPulse, 'Clinical learning in simulation hospitals and partner care networks.'],
  ['Engineering', Cpu, 'Future-ready labs for robotics, aerospace, software, and sustainable systems.'],
  ['Law', Scale, 'Moot courts, policy studios, and international legal research pathways.'],
  ['Business', BriefcaseBusiness, 'Founder-led management, finance, analytics, and leadership programs.'],
  ['Science', Atom, 'Research-intensive degrees across biology, chemistry, physics, and climate.'],
  ['Arts', Palette, 'Design, media, humanities, performance, and creative technologies.'],
  ['Architecture', Building2, 'Urban studios, materials labs, and humane spatial design.'],
  ['AI & Cyber', ShieldCheck, 'Applied AI, security operations, data science, and responsible computing.']
];

export const programs = [
  ['Undergraduate', 'Four-year immersive majors with studios, labs, internships, and global exchange options.'],
  ['Postgraduate', 'Advanced professional degrees built around research, industry mentorship, and leadership.'],
  ['Research', 'PhD tracks connected to funded centers, publications, patents, and field impact.'],
  ['Online', 'Flexible digital programs with live cohorts, mentoring, and project-based assessment.'],
  ['International', 'Dual-degree routes, summer schools, and transfer pathways with partner institutions.'],
  ['Professional', 'Executive certificates for healthcare, technology, education, design, and policy.']
];

export const gallery = [
  [image('photo-1562774053-701939374585', 900, 1200), 'North Quad'],
  [image('photo-1523240795612-9a054b0db644', 900, 900), 'Student Commons'],
  [image('photo-1498243691581-b145c3f54a5a', 900, 1200), 'Research Library'],
  [image('photo-1532094349884-543bc11b234d', 900, 900), 'Bio Lab'],
  [image('photo-1541829070764-84a7d30dd3f3', 900, 1200), 'Design Studio'],
  [image('photo-1523580846011-d3a5bc25702b', 900, 900), 'Graduation Lawn']
];

export const events = [
  ['24', 'Sep', 'Global Innovation Summit', '10:00 AM', 'Aurora Forum'],
  ['08', 'Oct', 'AI in Healthcare Expo', '2:30 PM', 'MedTech Hall'],
  ['19', 'Nov', 'Founders Demo Night', '6:00 PM', 'Venture Studio']
];

export const research = [
  ['Quantum Materials Lab', '128 publications', Microscope],
  ['Innovation Center', '42 active startups', BrainCircuit],
  ['Patent Portfolio', '310 filed patents', Award],
  ['Global Funding', '$84M grants', Banknote]
];

export const companies = ['Google', 'Microsoft', 'Amazon', 'Adobe', 'IBM', 'Infosys', 'TCS', 'Wipro', 'Oracle'];

export const testimonials = [
  ['Maya Rao', 'AI Research Fellow', 'Aurora turned ambition into a research habit. I found mentors, funding, and a team that made bold work feel possible.'],
  ['Arjun Mehta', 'Product Designer', 'The campus has the energy of a startup and the seriousness of a great university. Every review pushed my craft forward.'],
  ['Sara Thomas', 'Parent', 'The support system is exceptional. Faculty, advisors, and placement teams work together with rare clarity.']
];

export const news = [
  [image('photo-1504384308090-c894fdcc538d', 900, 650), 'Aurora launches human-centered AI institute', 'Research'],
  [image('photo-1517048676732-d65bc937f952', 900, 650), 'Students win international climate design challenge', 'Campus'],
  [image('photo-1552664730-d307ca884978', 900, 650), 'New venture studio funds 18 student startups', 'Innovation']
];

export const admissions = ['Apply', 'Upload Documents', 'Interview', 'Selection', 'Enrollment'];

export const scholarships = [
  ['Merit', 'Up to 90%', Trophy],
  ['Sports', 'Up to 75%', UsersRound],
  ['Need Based', 'Up to 100%', Sparkles],
  ['International', 'Up to 60%', Landmark]
];

export const faqs = [
  ['Are applications open?', 'Yes, fall intake applications are open for undergraduate, postgraduate, and research pathways.'],
  ['Does Aurora offer placements?', 'Every eligible student receives career mentoring, company prep, portfolio reviews, and interview access.'],
  ['Can international students apply?', 'Yes, Aurora offers international admissions, scholarships, language support, and housing guidance.'],
  ['Is campus housing available?', 'Residence halls, learning communities, sports housing, and graduate apartments are available.']
];

export const contactCards = [
  [MapPin, 'Visit', 'Aurora Boulevard, Knowledge City'],
  [CalendarDays, 'Admissions', 'Mon to Sat, 9 AM - 6 PM'],
  [LibraryBig, 'Library', 'Open 24/7 for resident scholars']
];
