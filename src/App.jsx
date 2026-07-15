import {
  ArrowRight,
  BookOpenCheck,
  Calculator,
  CirclePlay,
  Globe2,
  Mail,
  Phone,
  Send,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Search,
  UserRound,
  MousePointer2,
  Trophy,
  GraduationCap,
  DollarSign,
  TrendingUp,
  Cpu,
  HeartPulse,
  Scale,
  BriefcaseBusiness,
  Atom,
  Palette,
  Building2,
  ShieldCheck
} from 'lucide-react';
import { useEffect, useState, useRef } from 'react';
import Navbar from './components/Navbar';
import SectionHeader from './components/SectionHeader';
import FloatingWidgets from './components/FloatingWidgets';
import { useReveal } from './hooks/useReveal';
import {
  admissions,
  companies,
  contactCards,
  events,
  faculties,
  faqs,
  gallery,
  news,
  programs,
  research,
  scholarships,
  stats,
  testimonials
} from './data';
import { image } from './utils/images';

// Helper component for count-up numbers on intersection
function AnimatedCounter({ target, duration = 1200 }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const end = parseInt(target.replace(/[^0-9]/g, ''));
          if (isNaN(end)) return;
          const stepTime = Math.max(15, Math.floor(duration / (end / 10)));
          const increment = Math.ceil(end / 30);
          const timer = setInterval(() => {
            start += increment;
            if (start >= end) {
              clearInterval(timer);
              setCount(end);
            } else {
              setCount(start);
            }
          }, stepTime);
        }
      },
      { threshold: 0.1 }
    );
    if (elementRef.current) {
      observer.observe(elementRef.current);
    }
    return () => observer.disconnect();
  }, [target, duration]);

  const nonNumeric = target.replace(/[0-9]/g, '');

  return (
    <span ref={elementRef}>
      {count}
      {nonNumeric}
    </span>
  );
}

// 3D Tilt Faculty Card Component
function FacultyCard({ title, Icon, copy, accentColor }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ rotateX: 0, rotateY: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const box = cardRef.current.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    const centerX = box.width / 2;
    const centerY = box.height / 2;
    // Calculate rotation angles (caps at 15 degrees)
    const rotateX = -((y - centerY) / centerY) * 12;
    const rotateY = ((x - centerX) / centerX) * 12;
    setCoords({ rotateX, rotateY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ rotateX: 0, rotateY: 0 });
  };

  return (
    <article
      ref={cardRef}
      className={`faculty-3d-card ${isHovered ? 'hovered' : ''}`}
      style={{
        transform: `perspective(1000px) rotateX(${coords.rotateX}deg) rotateY(${coords.rotateY}deg) translate3d(0, ${isHovered ? '-10px' : '0px'}, 0)`,
        boxShadow: isHovered ? `0 22px 50px rgba(${accentColor}, 0.22)` : 'var(--soft-shadow)',
        borderColor: isHovered ? `rgba(${accentColor}, 0.35)` : 'rgba(255,255,255,0.78)'
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      data-reveal
    >
      <div className="icon-badge-3d" style={{ background: `rgba(${accentColor}, 0.08)`, color: `rgb(${accentColor})` }}>
        <Icon size={24} />
      </div>
      <h3>{title}</h3>
      <p>{copy}</p>
      <div className="card-mesh-accent" style={{ background: `radial-gradient(circle at 100% 100%, rgba(${accentColor}, 0.15) 0%, transparent 70%)` }} />
    </article>
  );
}

// Scholarship Calculator with circular SVG indicator
function ScholarshipCalculator() {
  const [scholarshipType, setScholarshipType] = useState('Merit');
  const [gpa, setGpa] = useState(3.8);
  const [international, setInternational] = useState('yes');
  const [householdIncome, setHouseholdIncome] = useState(60000);

  const calculateAward = () => {
    let base = 0;
    if (scholarshipType === 'Merit') {
      if (gpa >= 3.9) base = 90;
      else if (gpa >= 3.7) base = 75;
      else if (gpa >= 3.5) base = 50;
      else base = 25;
    } else if (scholarshipType === 'Sports') {
      base = gpa >= 3.2 ? 80 : 45;
    } else if (scholarshipType === 'Need Based') {
      if (householdIncome < 30000) base = 100;
      else if (householdIncome < 60000) base = 80;
      else if (householdIncome < 90000) base = 50;
      else base = 20;
    } else if (scholarshipType === 'International') {
      base = international === 'yes' ? 65 : 25;
    }
    return base;
  };

  const awardPercent = calculateAward();
  const baseTuition = 52000;
  const estimatedSavings = Math.round(baseTuition * (awardPercent / 100));
  const netTuition = baseTuition - estimatedSavings;

  // SVG parameters
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (awardPercent / 100) * circumference;

  return (
    <div className="scholar-calculator-card" data-reveal>
      <div className="calc-header">
        <Sparkles size={20} className="calc-header-icon" />
        <h3>Live Funding Estimator</h3>
      </div>
      <p>Configure parameters dynamically to view your academic subsidy ring progress.</p>
      
      <div className="calc-body-layout">
        <div className="calc-inputs">
          <div className="calc-group">
            <label>Subvention Scheme</label>
            <select value={scholarshipType} onChange={(e) => setScholarshipType(e.target.value)}>
              <option value="Merit">Academic Merit Scholarship</option>
              <option value="Sports">Varsity Athletic Scholarship</option>
              <option value="Need Based">Access Grant (Need-Based)</option>
              <option value="International">Global Ambassador Award</option>
            </select>
          </div>

          {scholarshipType === 'Merit' && (
            <div className="calc-group">
              <label>Academic Cumulative GPA: <strong>{gpa.toFixed(2)}</strong></label>
              <input type="range" min="3.0" max="4.0" step="0.05" value={gpa} onChange={(e) => setGpa(parseFloat(e.target.value))} />
            </div>
          )}

          {scholarshipType === 'Sports' && (
            <div className="calc-group">
              <label>Athletic GPA Clearance: <strong>{gpa >= 3.2 ? "Full Scholarship Clearance" : "Probation Tier"}</strong></label>
              <input type="range" min="2.5" max="4.0" step="0.1" value={gpa} onChange={(e) => setGpa(parseFloat(e.target.value))} />
            </div>
          )}

          {scholarshipType === 'Need Based' && (
            <div className="calc-group">
              <label>Household Income Bracket: <strong>${householdIncome.toLocaleString()}</strong></label>
              <input type="range" min="15000" max="150000" step="5000" value={householdIncome} onChange={(e) => setHouseholdIncome(parseInt(e.target.value))} />
            </div>
          )}

          {scholarshipType === 'International' && (
            <div className="calc-group">
              <label>Are you applying from outside domestic limits?</label>
              <div className="radio-group">
                <button
                  type="button"
                  className={`radio-btn ${international === 'yes' ? 'selected' : ''}`}
                  onClick={() => setInternational('yes')}
                >
                  Yes, International
                </button>
                <button
                  type="button"
                  className={`radio-btn ${international === 'no' ? 'selected' : ''}`}
                  onClick={() => setInternational('no')}
                >
                  No, Domestic
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="calc-visual-ring">
          <div className="circular-progress-box">
            <svg width="130" height="130" viewBox="0 0 130 130">
              <circle cx="65" cy="65" r={radius} fill="none" stroke="#f1f5f9" strokeWidth="8" />
              <circle
                cx="65"
                cy="65"
                r={radius}
                fill="none"
                stroke="url(#ringGradient)"
                strokeWidth="8"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                transform="rotate(-90 65 65)"
                style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
              <defs>
                <linearGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#60a5fa" />
                  <stop offset="100%" stopColor="#d8b4fe" />
                </linearGradient>
              </defs>
            </svg>
            <div className="ring-text">
              <strong>{awardPercent}%</strong>
              <span>Subsidy</span>
            </div>
          </div>
          <div className="ring-math">
            <p>Annual Base: <strong>$52k</strong></p>
            <p>Subsidies: <span className="savings-green">-${estimatedSavings.toLocaleString()}</span></p>
            <div className="net-tuition">
              <span>Net:</span>
              <strong>${netTuition.toLocaleString()}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Focus Lens Switcher - Interactive About Section
const ABOUT_TABS = {
  mission: {
    kicker: 'Ethics & Future',
    title: 'Educate ethical creators and research pioneers.',
    body: 'We believe computing, biology, and design must serve humanity first. Our modules focus on building technologies that address climate, clinical access, and ethical AI development.',
    badge: '#1 Global',
    badgeLabel: 'Responsible Tech Focus',
    img: 'photo-1519389950473-47ba0277781c'
  },
  vision: {
    kicker: 'Luminous Platform',
    title: 'A digital-physical ecosystem for high-impact ideas.',
    body: 'Aurora’s physical campus works as a laboratory quad. We connect studio learning, venture funding networks, and cross-disciplinary medical simulation into one fluid platform.',
    badge: '310+',
    badgeLabel: 'Granted Patents',
    img: 'photo-1562774053-701939374585'
  },
  history: {
    kicker: 'Experimental Foundations',
    title: 'Built in 1996 as a startup-academic lab concept.',
    body: 'We replaced classical university models with cross-disciplinary cohorts. Aurora was founded by design directors, computer scientists, and health pioneers to break down academic walls.',
    badge: '3 Decades',
    badgeLabel: 'Of Disruptive Pedagogy',
    img: 'photo-1498243691581-b145c3f54a5a'
  },
  achievements: {
    kicker: 'Venture Capital & Spin-offs',
    title: '$84M research grants and 42 active startup projects.',
    body: 'Every research publication is mapped to patent registrations and company spin-offs. We incubate student proposals in our in-house Venture Studios, providing immediate capital.',
    badge: '$84M',
    badgeLabel: 'Grants Secured',
    img: 'photo-1552664730-d307ca884978'
  }
};

function FocusLensAbout() {
  const [activeTab, setActiveTab] = useState('mission');
  const tabData = ABOUT_TABS[activeTab];

  return (
    <div className="focus-lens-container" data-reveal>
      {/* Tab Select Panel */}
      <div className="focus-tabs">
        {Object.keys(ABOUT_TABS).map((key) => (
          <button
            key={key}
            onClick={() => setActiveTab(key)}
            className={`focus-tab-btn ${activeTab === key ? 'active' : ''}`}
          >
            {key.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="focus-grid">
        {/* Dynamic Image Panel */}
        <div className="focus-image-panel">
          <div className="focus-image-frame">
            <img
              src={image(tabData.img, 850, 700)}
              alt={tabData.title}
              key={activeTab}
              className="fade-image-morph"
            />
          </div>
          <div className="focus-indicator-badge">
            <strong>{tabData.badge}</strong>
            <span>{tabData.badgeLabel}</span>
          </div>
        </div>

        {/* Dynamic Copy Panel */}
        <div className="focus-copy-panel" key={activeTab}>
          <span className="eyebrow-focus">{tabData.kicker}</span>
          <h2>{tabData.title}</h2>
          <p>{tabData.body}</p>
          <a className="focus-action-btn" href="#contact">
            Request Cohort Details <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </div>
  );
}

// Metro Path Navigator - Interactive Program Section
const PROGRAM_INFOS = {
  Undergraduate: {
    salary: '$92,000 avg',
    courses: '48 Modules',
    focus: 'Studio Practice, Core Labs',
    desc: 'Immersive four-year programs built around cohorts. Students work in active design studios, medical simulation clinics, and software labs.',
    recruiters: 'Apple, Adobe, Google, McKinsey'
  },
  Postgraduate: {
    salary: '$118,000 avg',
    courses: '24 Modules',
    focus: 'Venture Incubation, Thesis',
    desc: 'Advanced training for technical directors and product leaders. Focuses on tech strategy, patent filing, clinical lead roles, and venture prep.',
    recruiters: 'Tesla, DeepMind, Stripe, AWS'
  },
  Research: {
    salary: 'Fully Funded Stipend',
    courses: 'Patent-Track',
    focus: 'Publications, Global Collaborations',
    desc: 'PhD tracks conducted inside funded research laboratories. Connects materials science, computing architectures, and biosensing with global academic partners.',
    recruiters: 'ETH Zurich, Stanford, MIT'
  },
  Online: {
    salary: '$86,000 avg',
    courses: '12 Cohorts',
    focus: 'Flexible Live Masterclasses',
    desc: 'Digital credentials for working software engineers, clinical practitioners, and architects. Live mentoring, cohort audits, and collaborative build labs.',
    recruiters: 'Microsoft, Figma, Meta, IBM'
  },
  International: {
    salary: 'Dual Degree Path',
    courses: '2 Semesters Abroad',
    focus: 'Global Exchanges & Alliances',
    desc: 'Dual-degree routes with flagship European and Asian partner universities. Offers international transfer credits and global residency pathways.',
    recruiters: 'UN, McKinsey London, Siemens'
  },
  Professional: {
    salary: 'Executive Track',
    courses: '6 Bootcamps',
    focus: 'High-Impact Certifications',
    desc: 'Venture accelerators and executive tracks for founders, policy directors, and clinic administrators. Direct mentorship from venture capital leads.',
    recruiters: 'Y Combinator, Sequoia, Pfizer'
  }
};

function MetroProgramNavigator() {
  const [activePath, setActivePath] = useState('Undergraduate');
  const details = PROGRAM_INFOS[activePath];

  return (
    <div className="metro-navigator" data-reveal>
      {/* Metro Rail Buttons */}
      <div className="metro-rail">
        <div className="metro-line" />
        <div className="metro-stations">
          {programs.map(([title]) => {
            const isActive = activePath === title;
            return (
              <button
                key={title}
                onClick={() => setActivePath(title)}
                className={`metro-station-node ${isActive ? 'active' : ''}`}
              >
                <div className="station-dot" />
                <span className="station-label">{title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Metro Slide Content */}
      <div className="metro-info-card" key={activePath}>
        <div className="metro-stats-strip">
          <div className="metro-stat-node">
            <DollarSign size={18} className="metro-stat-icon" />
            <div>
              <span>Outcome Rating</span>
              <strong>{details.salary}</strong>
            </div>
          </div>
          <div className="metro-stat-node">
            <BookOpenCheck size={18} className="metro-stat-icon" />
            <div>
              <span>Curriculum</span>
              <strong>{details.courses}</strong>
            </div>
          </div>
          <div className="metro-stat-node">
            <TrendingUp size={18} className="metro-stat-icon" />
            <div>
              <span>Key Concentration</span>
              <strong>{details.focus}</strong>
            </div>
          </div>
        </div>
        
        <div className="metro-card-body">
          <h3>{activePath} Program Track</h3>
          <p>{details.desc}</p>
          <div className="metro-recruiters">
            <span>Primary Placement Partners:</span>
            <strong>{details.recruiters}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

// Interactive FAQ Accordion
function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <div className="faq-list">
      {faqs.map(([question, answer], index) => {
        const isOpen = openIndex === index;
        return (
          <div key={question} className={`faq-accordion-item ${isOpen ? 'open' : ''}`} data-reveal>
            <button className="faq-question-btn" onClick={() => setOpenIndex(isOpen ? null : index)}>
              <span>{question}</span>
              <span className={`faq-caret ${isOpen ? 'rotated' : ''}`}>▼</span>
            </button>
            <div className="faq-answer-wrapper" style={{ height: isOpen ? 'auto' : '0' }}>
              <div className="faq-answer-inner">
                <p>{answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Interactive Testimonials Carousel
function TestimonialsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="carousel-wrapper" data-reveal>
      <div className="carousel-track-container">
        {testimonials.map((test, index) => {
          const isActive = index === activeIndex;
          return (
            <article
              className={`testimonial-slide ${isActive ? 'active' : ''}`}
              key={test[0]}
              style={{
                opacity: isActive ? 1 : 0,
                transform: isActive ? 'scale(1) translate3d(0, 0, 0)' : 'scale(0.95) translate3d(24px, 0, 0)',
                pointerEvents: isActive ? 'auto' : 'none'
              }}
            >
              <div className="stars">★★★★★</div>
              <p>“{test[2]}”</p>
              <div className="testimonial-meta">
                <strong>{test[0]}</strong>
                <span>{test[1]}</span>
              </div>
            </article>
          );
        })}
      </div>
      <div className="carousel-controls">
        <button className="carousel-arrow" onClick={prevSlide} aria-label="Previous slide">
          <ChevronLeft size={18} />
        </button>
        <div className="carousel-indicators">
          {testimonials.map((_, index) => (
            <span
              key={index}
              className={`carousel-dot ${index === activeIndex ? 'active' : ''}`}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>
        <button className="carousel-arrow" onClick={nextSlide} aria-label="Next slide">
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}

// Interactive SVG Map
function InteractiveCampusMap() {
  const [activePin, setActivePin] = useState(null);

  const pins = [
    { id: 'library', name: 'Nobel Library', x: '28%', y: '26%', desc: 'A 24/7 archive housing over 2M physical volumes, smart learning labs, and private study hubs.', img: 'photo-1498243691581-b145c3f54a5a' },
    { id: 'simlab', name: 'MedTech Sim Hospital', x: '72%', y: '30%', desc: 'Advanced mock surgical units, robotic surgery training chambers, and biosensing gear.', img: 'photo-1532094349884-543bc11b234d' },
    { id: 'quad', name: 'North Quad Hub', x: '46%', y: '58%', desc: 'The heart of local campus community life. Cafe gardens, project labs, and collaborative areas.', img: 'photo-1562774053-701939374585' },
    { id: 'sports', name: 'Aurora Arena & Fields', x: '80%', y: '74%', desc: 'Olympic-size pool, track field, weight gyms, and team strategy rooms.', img: 'photo-1523580846011-d3a5bc25702b' }
  ];

  return (
    <div className="interactive-map-card" data-reveal>
      <div className="map-canvas">
        <div className="map-grid-mesh" />
        
        {/* Interactive roads map drawing */}
        <svg className="map-vector-roads" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M 0,48 C 30,52 60,35 100,55" fill="none" stroke="rgba(74, 144, 226, 0.16)" strokeWidth="0.8" />
          <path d="M 45,0 C 48,30 40,65 52,100" fill="none" stroke="rgba(74, 144, 226, 0.16)" strokeWidth="0.8" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(118, 140, 170, 0.08)" strokeWidth="0.5" strokeDasharray="3" />
        </svg>

        {pins.map((pin) => (
          <div
            key={pin.id}
            className={`map-pin ${activePin?.id === pin.id ? 'active' : ''}`}
            style={{ left: pin.x, top: pin.y }}
            onMouseEnter={() => setActivePin(pin)}
            onMouseLeave={() => setActivePin(null)}
            onClick={() => setActivePin(activePin?.id === pin.id ? null : pin)}
          >
            <div className="pin-dot" />
            <div className="pin-pulse" />
            <span className="pin-title">{pin.name.split(' ')[0]}</span>
          </div>
        ))}

        {activePin && (
          <div className="map-popup" style={{ left: `calc(${activePin.x} - 120px)`, top: `calc(${activePin.y} - 184px)` }}>
            <img src={activePin.img} alt={activePin.name} />
            <div className="popup-body">
              <h5>{activePin.name}</h5>
              <p>{activePin.desc}</p>
            </div>
          </div>
        )}
      </div>
      <div className="map-footer">
        <span>Click or hover over campus nodes to inspect facilities.</span>
      </div>
    </div>
  );
}

// Video cinematic player modal mockup
function VideoModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="video-modal-backdrop" onClick={onClose}>
      <div className="video-modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="video-modal-close-btn" onClick={onClose} aria-label="Close Tour">
          <X size={20} />
        </button>
        <div className="video-screen">
          <img src={image('photo-1541339907198-e08756dedf3f', 1600, 900)} alt="Cinematic Drone Flight over Quad" />
          <div className="cinematic-gradient" />
          <div className="cinematic-titles">
            <Sparkles className="pulse-spark" size={32} />
            <h4>Aurora Campus Drone Tour</h4>
            <p>1080p Ultra HD • Academic Year 2026</p>
          </div>
          
          <div className="cinematic-controls">
            <div className="progress-bar-track">
              <div className="played-bar" style={{ width: '48%' }} />
              <div className="scrubber-dot" style={{ left: '48%' }} />
            </div>
            <div className="controls-footer">
              <span>Streaming Live: 01:42 / 03:30</span>
              <span>Stereo Sound On</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Search Drawer Modal
function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  if (!isOpen) return null;

  const quickSearches = [
    { text: 'Admissions Guidelines Fall 2026', link: '#admissions' },
    { text: 'Academic Faculties and Deans', link: '#faculties' },
    { text: 'Merit Scholarship and Calculator', link: '#scholarships' },
    { text: 'Nobel Library & Research Centers', link: '#research' },
    { text: 'Admissions Inquiry Contact Form', link: '#contact' }
  ];

  return (
    <div className="search-overlay" onClick={onClose}>
      <div className="search-panel-container" onClick={(e) => e.stopPropagation()}>
        <div className="search-panel-header">
          <Search size={20} className="search-icon-input" />
          <input
            type="text"
            placeholder="Search degrees, courses, deadlines..."
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button className="search-close-escape" onClick={onClose}>ESC</button>
        </div>
        <div className="search-panel-body">
          {query ? (
            <div className="search-results-section">
              <span className="results-label">Simulated Matches for "{query}"</span>
              <a href="#faculties" className="result-link-item" onClick={onClose}>
                <Sparkles size={15} /> <strong>AI & Cyber Security Faculty</strong> - School of computing updates
              </a>
              <a href="#admissions" className="result-link-item" onClick={onClose}>
                <Sparkles size={15} /> <strong>Scholarship Requirements</strong> - Merit & need-based documents
              </a>
            </div>
          ) : (
            <div className="search-trending">
              <span className="trending-label">Popular Queries</span>
              <div className="trending-list">
                {quickSearches.map((item) => (
                  <a href={item.link} key={item.text} className="trending-tag" onClick={onClose}>
                    {item.text} <ArrowRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Student & Portal Select Overlay
function ProfileModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="profile-overlay" onClick={onClose}>
      <div className="profile-container-card" onClick={(e) => e.stopPropagation()}>
        <button className="profile-close-btn" onClick={onClose} aria-label="Close portal modal">
          <X size={18} />
        </button>
        <div className="profile-card-header">
          <div className="avatar-placeholder">
            <UserRound size={28} />
          </div>
          <h3>University Portals</h3>
          <p>Select your workspace environment below to gain portal access.</p>
        </div>
        <div className="portal-buttons-grid">
          <a href="#home" onClick={onClose} className="portal-btn-card">
            <h5>Student Hub</h5>
            <p>Access schedules, grades, library reserves, and transcripts.</p>
          </a>
          <a href="#home" onClick={onClose} className="portal-btn-card">
            <h5>Faculty Dashboard</h5>
            <p>Manage research funds, lecture bookings, and grade submissions.</p>
          </a>
          <a href="#home" onClick={onClose} className="portal-btn-card">
            <h5>Alumni Network</h5>
            <p>Connect with mentoring opportunities, job lists, and giving initiatives.</p>
          </a>
        </div>
      </div>
    </div>
  );
}

// Masonry Zoom Lightbox Modal
function LightboxModal({ imageSrc, title, isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div className="lightbox-container" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Close image zoom"><X size={20} /></button>
        <img src={imageSrc} alt={title} />
        <div className="lightbox-caption">{title} - Aurora Campus</div>
      </div>
    </div>
  );
}

export default function App() {
  useReveal();

  // Dialog Overlays states
  const [searchOpen, setSearchOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [videoOpen, setVideoOpen] = useState(false);
  const [zoomImage, setZoomImage] = useState(null); // { src, label }

  // Theme variant state: default (Classic Luminous), lavender, cyan
  const [themeMode, setThemeMode] = useState('default');

  // DOM Refs for Smooth Custom Cursor & Parallax
  const cursorDotRef = useRef(null);
  const cursorCircleRef = useRef(null);
  const lightMeshRef = useRef(null);
  const heroVisualRef = useRef(null);

  // Active panel hover lift collage states
  const [hoveredPanel, setHoveredPanel] = useState(null);

  // Simulated theme cyclical change
  const handleThemeToggle = () => {
    setThemeMode((prev) => {
      if (prev === 'default') return 'lavender';
      if (prev === 'lavender') return 'cyan';
      return 'default';
    });
  };

  useEffect(() => {
    const checkDesktop = () => {
      const isDesktop = window.innerWidth > 768;
      if (isDesktop) {
        document.body.classList.add('custom-cursor-active');
      } else {
        document.body.classList.remove('custom-cursor-active');
      }
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);

    const onMouseMove = (e) => {
      // Position custom cursors
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      if (cursorCircleRef.current) {
        cursorCircleRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }

      // Smooth Liquid Light Mesh following coordinates
      if (lightMeshRef.current) {
        lightMeshRef.current.style.transform = `translate3d(${e.clientX - 250}px, ${e.clientY - 250}px, 0)`;
      }

      // Hero mouse parallax visual skew (layered frames translate separately)
      if (heroVisualRef.current) {
        const xOffset = (window.innerWidth / 2 - e.clientX) * 0.035;
        const yOffset = (window.innerHeight / 2 - e.clientY) * 0.035;
        
        const frameA = heroVisualRef.current.querySelector('.collage-frame.frame-a');
        const frameB = heroVisualRef.current.querySelector('.collage-frame.frame-b');
        const frameC = heroVisualRef.current.querySelector('.collage-frame.frame-c');

        if (frameA) frameA.style.transform = `translate3d(${xOffset * 0.8}px, ${yOffset * 0.8}px, 0) rotate(2deg)`;
        if (frameB) frameB.style.transform = `translate3d(${xOffset * 1.3}px, ${yOffset * 1.3}px, 20px) rotate(-6deg)`;
        if (frameC) frameC.style.transform = `translate3d(${xOffset * 0.4}px, ${yOffset * 0.4}px, -15px) rotate(4deg)`;
      }
    };

    const handleMouseHover = (e) => {
      if (!cursorCircleRef.current) return;
      const target = e.target;
      const isInteractive =
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.map-pin') ||
        target.closest('.faq-question-btn') ||
        target.closest('.trending-tag') ||
        target.closest('.focus-tab-btn') ||
        target.closest('.metro-station-node');

      if (isInteractive) {
        cursorCircleRef.current.classList.add('hovering');
      } else {
        cursorCircleRef.current.classList.remove('hovering');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleMouseHover);

    return () => {
      window.removeEventListener('resize', checkDesktop);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseHover);
    };
  }, []);

  return (
    <div className={`app theme-${themeMode}`}>
      {/* 60fps Custom Cursor Markup (Desktop Only) */}
      <div className="custom-cursor-dot" ref={cursorDotRef} />
      <div className="custom-cursor-circle" ref={cursorCircleRef} />

      {/* Liquid Light Mesh Background Glow */}
      <div className="liquid-light-mesh" ref={lightMeshRef} />

      {/* Page Loader */}
      <div className="loader">
        <div className="loader-ring">
          <span></span>
        </div>
        <h2>Aurora Heights University</h2>
        <p>Luminous Campus Ecosystem</p>
      </div>

      <Navbar
        onSearchClick={() => setSearchOpen(true)}
        onProfileClick={() => setProfileOpen(true)}
        onThemeToggle={handleThemeToggle}
      />

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="mesh mesh-a" />
          <div className="mesh mesh-b" />
          <div className="particle-field" />
          <div className="hero-content" data-reveal>
            <span className="hero-kicker">
              <Sparkles size={17} /> Ranked Top 1% for Innovation
            </span>
            <h1>Luminous Academic Quad</h1>
            <p>
              Aurora Heights blends medicine, computing, law, and creative technology
              inside one pristine luxury white glassmorphism campus ecosystem.
            </p>
            <div className="hero-actions">
              <a className="magnetic-button primary" href="#admissions">
                Start Admission <ArrowRight size={18} />
              </a>
              <button className="magnetic-button secondary" onClick={() => setVideoOpen(true)}>
                Campus Tour <CirclePlay size={18} />
              </button>
            </div>
          </div>

          {/* Out of the Box: Interactive Parallax 3D Collage */}
          <div className="hero-collage-wrapper" ref={heroVisualRef} data-reveal>
            <div
              className={`collage-frame frame-a ${hoveredPanel === 'a' ? 'focus' : hoveredPanel ? 'blur' : ''}`}
              onMouseEnter={() => setHoveredPanel('a')}
              onMouseLeave={() => setHoveredPanel(null)}
            >
              <img src={image('photo-1562774053-701939374585', 900, 900)} alt="Campus Quad drone perspective" />
              <span>North Quad Hub</span>
            </div>

            <div
              className={`collage-frame frame-b ${hoveredPanel === 'b' ? 'focus' : hoveredPanel ? 'blur' : ''}`}
              onMouseEnter={() => setHoveredPanel('b')}
              onMouseLeave={() => setHoveredPanel(null)}
            >
              <img src={image('photo-1519389950473-47ba0277781c', 900, 900)} alt="AI simulation labs" />
              <span>Incubator Studio</span>
            </div>

            <div
              className={`collage-frame frame-c ${hoveredPanel === 'c' ? 'focus' : hoveredPanel ? 'blur' : ''}`}
              onMouseEnter={() => setHoveredPanel('c')}
              onMouseLeave={() => setHoveredPanel(null)}
            >
              <img src={image('photo-1532094349884-543bc11b234d', 900, 900)} alt="Biomaterial research labs" />
              <span>BioTech Simulation</span>
            </div>

            <div className="floating-badge badge-one">
              <BookOpenCheck size={18} /> 150+ Programs
            </div>
            <div className="floating-badge badge-two">
              <Globe2 size={18} /> 42 Partner Nations
            </div>
          </div>

          <div className="hero-stats">
            {stats.map(([value, label]) => (
              <div className="stat-card" key={label} data-reveal>
                <strong>
                  <AnimatedCounter target={value} />
                </strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
          <svg className="wave wave-bottom" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0,96 C240,170 460,15 720,85 C960,148 1160,24 1440,84 L1440,140 L0,140 Z" />
          </svg>
        </section>

        {/* ABOUT UNIVERSITY - Focus Lens Switcher */}
        <section className="about section-curve" id="about">
          <SectionHeader eyebrow="About Aurora" title="Interactive Focus Lens" copy="Click through categories below to morph core values, rankings, and structural showcases dynamically." />
          <FocusLensAbout />
        </section>

        {/* FACULTIES - 3D Tilt Cards */}
        <section className="faculties soft-band" id="faculties">
          <SectionHeader eyebrow="Faculties" title="Eight schools, one connected workspace." copy="Hover over cards to see details. Experience organic rotations and glowing border highlights." />
          <div className="faculty-grid">
            <FacultyCard title="Medicine" Icon={HeartPulse} copy="Clinical learning in simulation hospitals and partner care networks." accentColor="239, 68, 68" />
            <FacultyCard title="Engineering" Icon={Cpu} copy="Future-ready labs for robotics, aerospace, software, and sustainable systems." accentColor="59, 130, 246" />
            <FacultyCard title="Law" Icon={Scale} copy="Moot courts, policy studios, and international legal research pathways." accentColor="139, 92, 246" />
            <FacultyCard title="Business" Icon={BriefcaseBusiness} copy="Founder-led management, finance, analytics, and leadership programs." accentColor="245, 158, 11" />
            <FacultyCard title="Science" Icon={Atom} copy="Research-intensive degrees across biology, chemistry, physics, and climate." accentColor="16, 185, 129" />
            <FacultyCard title="Arts" Icon={Palette} copy="Design, media, humanities, performance, and creative technologies." accentColor="236, 72, 153" />
            <FacultyCard title="Architecture" Icon={Building2} copy="Urban studios, materials labs, and humane spatial design." accentColor="99, 102, 241" />
            <FacultyCard title="AI & Cyber" Icon={ShieldCheck} copy="Applied AI, security operations, data science, and responsible computing." accentColor="6, 182, 212" />
          </div>
        </section>

        {/* PROGRAMS - Metro timeline navigator */}
        <section className="programs diagonal" id="programs">
          <SectionHeader eyebrow="Programs" title="Academic Pathways Roadmap" copy="Click timeline stations below to explore career concentrators, avg salaries, and program details." />
          <MetroProgramNavigator />
        </section>

        {/* CAMPUS LIFE (MASONRY GALLERY) */}
        <section className="campus" id="campus">
          <SectionHeader eyebrow="Campus Life" title="Explore the Student Quad" copy="Pinterest-style masonry gallery. Click images to open the premium immersive zoom view." />
          <div className="masonry-gallery">
            {gallery.map(([src, label]) => (
              <figure key={label} data-reveal onClick={() => setZoomImage({ src, label })}>
                <img src={src} alt={`${label} at Aurora Heights`} loading="lazy" />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {/* EVENTS */}
        <section className="events rounded-wave">
          <SectionHeader eyebrow="Events" title="Campus Experience Calendar" copy="Interact and network with founders, researchers, and tech pioneers." />
          <div className="event-grid">
            {events.map(([day, month, title, time, place]) => (
              <article className="event-card" key={title} data-reveal>
                <div className="date-badge"><strong>{day}</strong><span>{month}</span></div>
                <h3>{title}</h3>
                <p>{time} | {place}</p>
                <button onClick={() => alert(`Registered successfully for ${title}!`)}>
                  Register Now <ArrowRight size={16} />
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* RESEARCH */}
        <section className="research split-alt" id="research">
          <div className="copy-panel" data-reveal>
            <span className="eyebrow">Research</span>
            <h2>Active laboratories translating ideas to code and patents.</h2>
            <p>
              Our four main research nodes secure international grants, corporate partnerships, and foster venture creation.
            </p>
            <div className="research-grid">
              {research.map(([title, metric, Icon]) => (
                <article className="research-card" key={title} data-reveal>
                  <Icon size={28} className="res-icon" />
                  <strong>{metric}</strong>
                  <span>{title}</span>
                </article>
              ))}
            </div>
          </div>
          {/* SVG/CSS Global Partner Nodes Illustration */}
          <div className="global-research-globe" data-reveal>
            <h3>Global Partner Network</h3>
            <p>Collaborative PhD placements across top universities globally.</p>
            <div className="globe-graphic-box">
              <svg viewBox="0 0 100 100" className="globe-canvas-svg">
                <circle cx="50" cy="50" r="40" fill="none" stroke="rgba(74, 144, 226, 0.12)" strokeWidth="1" />
                <ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="rgba(74, 144, 226, 0.08)" strokeWidth="0.8" />
                <ellipse cx="50" cy="50" rx="12" ry="40" fill="none" stroke="rgba(74, 144, 226, 0.08)" strokeWidth="0.8" />
                {/* Node coordinates */}
                <circle cx="20" cy="40" r="2.5" fill="#d8b4fe" className="pulse-dot" />
                <circle cx="50" cy="10" r="2.5" fill="#9ee8ff" className="pulse-dot" />
                <circle cx="80" cy="60" r="2.5" fill="#ffd0ba" className="pulse-dot" />
                <circle cx="35" cy="75" r="2.5" fill="#bcf1da" className="pulse-dot" />
                {/* Links */}
                <line x1="50" y1="10" x2="20" y2="40" stroke="rgba(74, 144, 226, 0.15)" strokeWidth="0.5" />
                <line x1="50" y1="10" x2="80" y2="60" stroke="rgba(74, 144, 226, 0.15)" strokeWidth="0.5" />
                <line x1="20" y1="40" x2="35" y2="75" stroke="rgba(74, 144, 226, 0.15)" strokeWidth="0.5" />
                <line x1="35" y1="75" x2="80" y2="60" stroke="rgba(74, 144, 226, 0.15)" strokeWidth="0.5" />
              </svg>
              <div className="globe-tooltip">
                <Globe2 size={16} /> Connecting Stanford, MIT, Oxford, ETH Zurich, Tokyo Uni
              </div>
            </div>
          </div>
        </section>

        {/* PLACEMENTS */}
        <section className="placements">
          <SectionHeader eyebrow="Placements" title="Graduates at Top Corporate Hubs" copy="Our recruitment partners operate at the cutting edge of modern software, design, and health tech." />
          <div className="logo-marquee" aria-label="Recruiting partners">
            <div>
              {[...companies, ...companies].map((company, index) => <span key={`${company}-${index}`}>{company}</span>)}
            </div>
          </div>
          <div className="chart-grid">
            <div className="chart-card" data-reveal><strong><AnimatedCounter target="95%" /></strong><span>Placement Rate</span><div className="bar one" /></div>
            <div className="chart-card" data-reveal><strong><AnimatedCounter target="42 LPA" /></strong><span>Highest Placement Packages</span><div className="bar two" /></div>
            <div className="chart-card" data-reveal><strong><AnimatedCounter target="580" />+</strong><span>Active Global Recruiter Base</span><div className="bar three" /></div>
          </div>
        </section>

        {/* TESTIMONIALS CAROUSEL */}
        <section className="testimonials">
          <SectionHeader eyebrow="Voices" title="Student & Alumni Feedback" copy="What our community says about their learning, research, and campus experience." />
          <TestimonialsCarousel />
        </section>

        {/* CAMPUS TOUR VIEW */}
        <section className="tour" id="tour">
          <SectionHeader eyebrow="Tour" title="Cinematic Quad Tour" copy="Preview our state-of-the-art campus library, labs, and collaborative gardens." />
          <div className="video-preview" data-reveal onClick={() => setVideoOpen(true)}>
            <img src={image('photo-1541339907198-e08756dedf3f', 1400, 800)} alt="Drone view of university campus" loading="lazy" />
            <button aria-label="Play campus tour"><CirclePlay size={44} /></button>
            <div className="glass-overlay">Launch Virtual Tour Player</div>
          </div>
        </section>

        {/* NEWS */}
        <section className="news">
          <SectionHeader eyebrow="News" title="Luminous Campus News & Studio Logs" />
          <div className="news-grid">
            {news.map(([src, title, category]) => (
              <article className="news-card" key={title} data-reveal>
                <img src={src} alt={title} loading="lazy" />
                <div>
                  <span>{category} | July 2026</span>
                  <h3>{title}</h3>
                  <a href="#home">Read Studio Log <ArrowRight size={15} /></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ADMISSIONS PROCESS */}
        <section className="admissions" id="admissions">
          <SectionHeader eyebrow="Admissions" title="Transparent Application Funnel" copy="Follow these steps to apply for academic placement." />
          <div className="admission-steps">
            {admissions.map((step, index) => (
              <article key={step} data-reveal>
                <span>{index + 1}</span>
                <h3>{step}</h3>
              </article>
            ))}
          </div>
        </section>

        {/* SCHOLARSHIPS & CALCULATOR */}
        <section className="scholarships" id="scholarships">
          <SectionHeader eyebrow="Scholarships" title="Academic & Need-Based Funding" copy="Calculate your discount on tuition dynamically using our simulator below." />
          <div className="scholar-grid-wrapper">
            <div className="scholar-grid">
              {scholarships.map(([title, amount, Icon]) => (
                <article className="scholar-card" key={title} data-reveal>
                  <Icon size={30} className="schol-icon" />
                  <h3>{title}</h3>
                  <strong>{amount}</strong>
                  <a href="#scholarships" className="estimator-link-jump">Estimated Coverage</a>
                </article>
              ))}
            </div>
            
            {/* Live Calculator with Ring Indicator */}
            <ScholarshipCalculator />
          </div>
        </section>

        {/* FAQ ACCORDION */}
        <section className="faq">
          <SectionHeader eyebrow="FAQ" title="Admissions & Campus Questions" copy="Get immediate answers to the most common queries without the paperwork delay." />
          <FaqAccordion />
        </section>

        {/* CONTACT & MAP */}
        <section className="contact" id="contact">
          <div className="contact-grid">
            <div data-reveal>
              <span className="eyebrow">Contact Admissions</span>
              <h2>Start your Aurora Heights journey.</h2>
              <div className="contact-cards">
                {contactCards.map(([Icon, title, copy]) => (
                  <article key={title}><Icon size={20} className="contact-card-icon" /><strong>{title}</strong><span>{copy}</span></article>
                ))}
              </div>
              
              {/* Interactive SVG Map component */}
              <InteractiveCampusMap />
            </div>
            <form data-reveal onSubmit={(e) => { e.preventDefault(); alert("Enquiry message submitted! Our admissions office will get in touch shortly."); }}>
              <label>Name<input type="text" required placeholder="Your full name" /></label>
              <label>Email Address<input type="email" required placeholder="you@example.com" /></label>
              <label>Academic Program<select><option>Undergraduate Studies</option><option>Postgraduate Research</option><option>Doctoral / PhD Track</option><option>Professional Certifications</option></select></label>
              <label>Inquiry Message<textarea required placeholder="Outline what you want to study at Aurora Heights..." /></label>
              <button type="submit">Submit Enquiry Message <Send size={17} /></button>
            </form>
          </div>
        </section>
      </main>

      <footer>
        <svg className="wave wave-top" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,30 C220,120 420,0 720,62 C980,116 1180,16 1440,72 L1440,0 L0,0 Z" />
        </svg>
        <div className="footer-grid">
          <div>
            <h2>Aurora Heights</h2>
            <p>A pristine luxury-white frontend educational showcase for academic and design excellence.</p>
            <div className="socials"><Mail size={18} /><Phone size={18} /><Globe2 size={18} /></div>
          </div>
          <div><h3>Admissions</h3><a href="#admissions">Apply Online</a><a href="#scholarships">Scholarships</a><a href="#tour">Book Tour</a></div>
          <div><h3>Schools</h3><a href="#faculties">Engineering</a><a href="#faculties">Medicine</a><a href="#faculties">Law & Policy</a></div>
          <div><h3>Newsletter</h3><div className="newsletter"><input placeholder="newsletter@domain.com" /><button onClick={() => alert("Subscribed successfully!")}>Join</button></div></div>
        </div>
        <p className="copyright">© 2026 Aurora Heights University. Frontend-only workspace. All rights reserved.</p>
      </footer>

      {/* Floating Interactive Widget Drawer */}
      <FloatingWidgets />

      {/* Cinematic Drone Video player modal overlay */}
      <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />

      {/* Search overlay modal */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* Portal selections modal */}
      <ProfileModal isOpen={profileOpen} onClose={() => setProfileOpen(false)} />

      {/* Lightbox masonry overlay */}
      <LightboxModal
        isOpen={!!zoomImage}
        imageSrc={zoomImage?.src}
        title={zoomImage?.label}
        onClose={() => setZoomImage(null)}
      />
    </div>
  );
}
