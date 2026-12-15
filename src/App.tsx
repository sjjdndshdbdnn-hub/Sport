/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { 
  EllipsisVertical, X, ArrowRight, CheckCircle2, Award, Users, Shield, 
  Calendar, Phone, Mail, Instagram, MapPin, Sparkles, ChevronRight, 
  Heart, Target, Zap, Activity, Brain, Compass, MessageSquare, ExternalLink
} from 'lucide-react';
import { AthleteWatermark } from './components/AthleteWatermark';
import { SectionSportsEmojis } from './components/SectionSportsEmojis';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { FloatingInstagram } from './components/FloatingInstagram';

const OWNER_EMAIL = 'riabelle.joan@gmail.com';
const OWNER_INSTAGRAM_URL = 'https://www.instagram.com/sports_psychologist_ria?lqvp=MXVlMHpqZzF4azY5OQ==';
const OWNER_INSTAGRAM_HANDLE = '@sports_psychologist_ria';
const OWNER_WHATSAPP_NUMBER = '919822386638';
const OWNER_WHATSAPP_DISPLAY = '+91 98223 86638';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<'Athlete' | 'Coach' | 'Parent'>('Athlete');
  const [appointmentMode, setAppointmentMode] = useState<'Online' | 'Offline'>('Online');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Full testimonial modal state
  const [activeTestimonial, setActiveTestimonial] = useState<number | null>(null);

  // Accordion state for Parents, Coaches, and Athletes (all collapsed by default)
  const [openSections, setOpenSections] = useState<{
    parents: boolean;
    coaches: boolean;
    athletes: boolean;
  }>({
    parents: false,
    coaches: false,
    athletes: false,
  });

  const toggleSection = (section: 'parents' | 'coaches' | 'athletes') => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const openBookingModal = (role: 'Athlete' | 'Coach' | 'Parent') => {
    setSelectedRole(role);
    setBookingModalOpen(true);
    setFormSubmitted(false);
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    setFormSubmitted(true);
  };

  const buildWhatsAppUrl = (customText?: string) => {
    const text =
      customText ||
      'Hello FORTE MindSport, I would like to enquire about a sports psychology consultation.';
    return `https://wa.me/${OWNER_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  };

  const buildBookingDetailsText = () => {
    const lines = [
      'Hello FORTE MindSport, I would like to book a consultation.',
      `Name: ${fullName.trim()}`,
      `Role: ${selectedRole}`,
      `Appointment Type: ${appointmentMode} Appointment`,
      ...(phone.trim() ? [`Phone / WhatsApp: ${phone.trim()}`] : []),
      ...(message.trim() ? [`Notes: ${message.trim()}`] : []),
    ];
    return lines.join('\n');
  };

  const buildBookingWhatsAppUrl = () => buildWhatsAppUrl(buildBookingDetailsText());

  const buildBookingMailtoUrl = () => {
    const subject = `Consultation Enquiry (${selectedRole} - ${appointmentMode} Appointment)`;
    return `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(buildBookingDetailsText())}`;
  };

  const testimonialsData = [
    {
      id: 1,
      title: "Boxing Athlete Experience",
      shortQuote: "Every athlete needs a sports psychologist like you in their corner.",
      snippet: "The athlete explains that breathing techniques helped calm the mind and regain focus before bouts during the 2023 National Games and Nationals.",
      fullText: "Every athlete needs a sports psychologist like you in their corner. During the intense pressure of the 2023 National Games and Nationals, the specialized breathing and centering techniques we practiced helped calm my mind instantly, block out external noise, and regain absolute focus right before stepping into the ring. It changed how I handle high-stakes competition.",
      attribution: "A Boxer"
    },
    {
      id: 2,
      title: "Aaron Pereira — Beach Volleyball",
      shortQuote: "You helped me bring back the best version of myself as an athlete.",
      snippet: "The athlete describes struggling with self-confidence during preparation for the 36th National Games and how psychological guidance helped restore confidence.",
      fullText: "You helped me bring back the best version of myself as an athlete. Leading up to the 36th National Games, I struggled deeply with self-doubt and over-analysis on the beach volleyball court. Working through psychological guidance allowed me to quiet my inner critic, trust my preparation, and rediscover the freedom and joy of competing at my absolute peak.",
      attribution: "Aaron Pereira",
      subAttribution: "International Beach Volleyball Player"
    },
    {
      id: 3,
      title: "Boxing / Multi-Discipline Feedback",
      shortQuote: "The sessions helped me feel more mentally prepared and confident.",
      snippet: "The athlete describes visualization exercises, breathing techniques, emotional regulation and learning to manage both winning and losing.",
      fullText: "The sessions helped me feel more mentally prepared and confident than ever before. Through targeted visualization exercises, breathwork protocols, and emotional regulation frameworks, I learned how to stay composed through turbulent matches and navigate both victories and defeats with professional clarity and continuous growth.",
      attribution: "An Athlete"
    },
    {
      id: 4,
      title: "Panjim Boxing & Sports Club",
      shortQuote: "Her work exemplifies the vital role of sports psychology in competitive sports.",
      snippet: "Sincere appreciation and heartfelt gratitude to Ms. Riabelle Joan Fernandes, Sports Psychologist, for her exceptional contribution to the mental well-being, psychological preparation, and overall performance of the boxers of Panjim Boxing and Sports Club.",
      attribution: "Panjim Boxing & Sports Club",
      subAttribution: "Dr Akash Sadanand Naik Salgaonkar, Secretary",
      fullLetter: {
        organization: "Panjim Boxing & Sports Club",
        regNo: "Reg no: 345/Goa/2011",
        topDate: "Date: 22/10/2026, Panjim, Goa",
        heading: "TESTIMONIAL LETTER",
        salutation: "TO WHOMSOEVER IT MAY CONCERN",
        paragraphs: [
          "This is to place on record our sincere appreciation and heartfelt gratitude to Ms. Riabelle Joan Fernandes, Sports Psychologist, for her exceptional contribution to the mental well-being, psychological preparation, and overall performance of the boxers of Panjim Boxing and Sports Club in the lead-up to and during the National Games held in Goa. Ms. Fernandes generously provided professional sports psychology and counselling sessions completely free of cost, without charging a single rupee from any of our boxers.",
          "During her association with our club, Ms. Fernandes counselled and supported the following nine boxers: A. K. Roshan – Bronze Medal Winner for the National Games, Goa. Pralhad Panda - Quarter Finalist for the National Games, now an All India IBC Champion, and IBC West Zone Champion, a dual title holder. (First ever Goan to do it). Toushib Kabnoor, After Khan, Alina D'Souza, Isha Fernandes, Raul Fernandes, Kailash Gauns and Dhruv.",
          "Through her guidance, she helped our athletes work towards developing mental strength, self-confidence, emotional balance, concentration, resilience, and a positive competitive outlook. Her support before and during the National Games was particularly significant, as psychological preparedness is an essential component of an athlete's performance, especially in a demanding sport such as boxing. The boxers who received her guidance, along with the management and members of Panjim Boxing and Sports Club, have had an exceptionally positive experience working with her.",
          "On behalf of Panjim Boxing and Sports Club, we extend our deepest gratitude and appreciation to Ms. Riabelle Joan Fernandes for her outstanding service, generosity, and commitment to the development of our boxers. Her work exemplifies the vital role of sports psychology in competitive sports and sets an admirable example of how professional expertise can be used to support athletes and strengthen the sporting community."
        ],
        signOff: [
          "Yours sincerely,",
          "Dr Akash Sadanand Naik Salgaonkar,",
          "Secretary,",
          "Panjim Boxing and Sports Club",
          "Date: 22/10/2026"
        ],
        contact: [
          "Phone: (+91) 940 475 9727",
          "Email: panjimboxingclub@gmail.com",
          "Address: Bhuttem Bhat, Merces, Tiswadi, Goa"
        ]
      }
    },
    {
      id: 5,
      title: "GOA TABLE TENNIS TRAINING CENTRE",
      shortQuote: "The sessions were thoughtfully structured, engaging, and relevant to the needs of young athletes.",
      snippet: "The psychological sessions conducted by Mrs. Riabelle Joan at our academy were highly informative, insightful, and beneficial for our students.",
      attribution: "GOA TABLE TENNIS TRAINING CENTRE",
      subAttribution: "Date: 27th October 2026",
      fullLetter: {
        organization: "GOA TABLE TENNIS TRAINING CENTRE",
        heading: "TESTIMONIAL",
        subHeading: "Psychological Wellness and Sports Performance Sessions",
        paragraphs: [
          "The psychological sessions conducted by Mrs. Riabelle Joan at our academy were highly informative, insightful, and beneficial for our students. They provided valuable guidance on mental well-being, emotional regulation, confidence-building, stress management, and handling the pressure associated with competitive sports.",
          "The sessions were thoughtfully structured, engaging, and relevant to the needs of young athletes. They helped students better understand the psychological aspects of sports performance and the importance of maintaining a positive, focused, and resilient mindset. The insights and techniques shared will support our players in strengthening concentration, overcoming challenges, managing competitive pressure, and performing to the best of their abilities, both on and off the field.",
          "We sincerely appreciate Mrs. Riabelle Joan's time, dedication, and commitment to supporting the mental and emotional development of our students. Such initiatives play a vital role in the holistic development of young athletes, fostering both sporting excellence and personal growth. We look forward to more meaningful and enriching sessions in the future."
        ],
        signOff: [
          "With sincere appreciation,",
          "GOA TABLE TENNIS TRAINING CENTRE",
          "Date: 27th October 2026"
        ],
        contact: [
          "Contact: 9822176086 (Lenie Do Rosario)",
          "Address: 2nd floor, Calazancio Fernandez Hall, near St. Joaquin Chapel, Borda Margao, Goa, 403601",
          "Email: goatabletennistrainingcentre@gmail.com"
        ]
      }
    }
  ] as Array<{
    id: number;
    title: string;
    shortQuote: string;
    snippet: string;
    fullText?: string;
    attribution: string;
    subAttribution?: string;
    fullLetter?: {
      organization: string;
      regNo?: string;
      topDate?: string;
      heading: string;
      subHeading?: string;
      salutation?: string;
      paragraphs: string[];
      signOff: string[];
      contact: string[];
    };
  }>;

  return (
    <div className="min-h-screen bg-white text-slate-900 selection:bg-[#1746A2] selection:text-white font-sans antialiased">
      
      {/* Navigation Bar (Sticky Top Bar Contract) */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#"
            className="flex items-center gap-3 sm:gap-3.5 py-1.5 pl-1.5 pr-3 -ml-1.5 rounded-2xl hover:bg-[#F1F5FA]/80 transition-all duration-200 group shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1746A2]/30"
          >
            <div className="w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-xl bg-gradient-to-br from-[#1746A2] to-[#3464C2] flex items-center justify-center text-white font-heading font-bold text-3xl sm:text-[32px] leading-none tracking-wider shadow-lg shadow-[#1746A2]/25 ring-2 ring-[#1746A2]/15 ring-offset-2 ring-offset-white border-b-[7px] border-[#FF2424] group-hover:scale-[1.04] group-hover:shadow-xl transition-all shrink-0">
              F
            </div>
            <div className="flex flex-col justify-center">
              <span className="font-heading font-bold text-[30px] sm:text-[34px] tracking-[0.07em] text-[#1746A2] leading-none group-hover:text-[#113680] transition-colors">
                FORTE
              </span>
              <span className="text-sm sm:text-[15px] font-bold tracking-[0.06em] text-[#1E4FB5] leading-tight mt-0.5">
                MindSport
              </span>
            </div>
          </a>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-slate-700">
            <a href="#founder" className="hover:text-[#1746A2] transition-colors whitespace-nowrap shrink-0">Founder</a>
            <a href="#athletes" className="hover:text-[#1746A2] transition-colors whitespace-nowrap shrink-0">Athletes</a>
            <a href="#coaches" className="hover:text-[#1746A2] transition-colors whitespace-nowrap shrink-0">Coaches</a>
            <a href="#parents" className="hover:text-[#1746A2] transition-colors whitespace-nowrap shrink-0">Parents</a>
            <a href="#testimonials" className="hover:text-[#1746A2] transition-colors whitespace-nowrap shrink-0">Testimonials</a>
          </nav>

          {/* Zone 3: Primary Action */}
          <div className="flex items-center gap-4">
            <button 
              onClick={() => openBookingModal('Athlete')}
              className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-[#FF735E] hover:bg-[#ff5d44] text-white font-semibold text-sm shadow-lg shadow-[#FF735E]/25 transition-all transform hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap shrink-0"
            >
              Book Appointment
            </button>

            {/* Mobile Menu Toggle */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <EllipsisVertical className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-20 left-0 w-full bg-white border-b border-slate-200 shadow-xl px-6 py-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <a 
              href="#founder" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-700 hover:text-[#1746A2] py-2 border-b border-slate-100"
            >
              Founder
            </a>
            <a 
              href="#athletes" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-700 hover:text-[#1746A2] py-2 border-b border-slate-100"
            >
              Athletes
            </a>
            <a 
              href="#coaches" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-700 hover:text-[#1746A2] py-2 border-b border-slate-100"
            >
              Coaches
            </a>
            <a 
              href="#parents" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-700 hover:text-[#1746A2] py-2 border-b border-slate-100"
            >
              Parents
            </a>
            <a 
              href="#testimonials" 
              onClick={() => setMobileMenuOpen(false)}
              className="text-base font-medium text-slate-700 hover:text-[#1746A2] py-2 border-b border-slate-100"
            >
              Testimonials
            </a>
            <button 
              onClick={() => { setMobileMenuOpen(false); openBookingModal('Athlete'); }}
              className="w-full mt-2 py-3 rounded-xl bg-[#FF735E] text-white font-semibold text-center shadow-md shadow-[#FF735E]/20"
            >
              Book Appointment
            </button>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#F1F5FA] to-white pt-4 sm:pt-6 pb-6 lg:pb-8">
        {/* Subtle background watermarks */}
        <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-[#1746A2]/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-[#FF735E]/5 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-2.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#1746A2]/10 text-[#1746A2] text-xs sm:text-sm md:text-base font-semibold tracking-wide uppercase mb-5 sm:mb-6">
            <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#FF735E] shrink-0" />
            <span>Elite Sports Psychology Practice | Mental Performance Specialist</span>
          </div>

          {/* Top Hero Motivational Banner Image */}
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200/85 bg-[#1746A2]/10 group mb-10 sm:mb-12">
            <img 
              src="/assets/aistudio/IMG-20261207-WA0000_f841f58e.jpg" 
              alt="Athletes running together outdoors during endurance training" 
              loading="eager"
              decoding="async"
              fetchPriority="high"
              className="w-full min-h-[260px] sm:min-h-0 aspect-[4/3] sm:aspect-[16/9] max-h-[640px] object-cover object-[center_65%] group-hover:scale-[1.02] transition-transform duration-700"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1746A2]/40 via-transparent to-transparent pointer-events-none" />
            
            {/* Floating Badge */}
            <div className="absolute bottom-2 sm:bottom-5 left-2 sm:left-5 right-auto max-w-[calc(100%-1rem)] sm:max-w-md px-2 py-1.5 sm:px-3.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-white/92 backdrop-blur-md border border-white/25 shadow-lg flex items-center justify-between gap-2 sm:gap-4">
              <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
                <div className="w-6 h-6 sm:w-9 sm:h-9 rounded-md sm:rounded-lg bg-[#FF735E]/15 flex items-center justify-center text-[#FF735E] shrink-0">
                  <Zap className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-[10px] sm:text-sm font-bold text-slate-900 leading-tight truncate">Mental Strength & Growth</div>
                  <div className="text-[9px] sm:text-xs text-slate-600 leading-tight truncate mt-0.5">Composure under pressure & focus</div>
                </div>
              </div>
              <div className="hidden sm:block text-[11px] font-bold text-[#1746A2] px-2.5 py-1 rounded-lg bg-[#1746A2]/10 shrink-0">
                FORTE Method
              </div>
            </div>
          </div>

          {/* Hero Content Below Banner */}
          <div className="max-w-3xl flex flex-col items-start text-left">

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold italic tracking-tight leading-[1.15] mb-6 animate-hero-float text-balance">
              <span className="inline-flex flex-wrap gap-x-[0.26em] gap-y-1 animate-tagline-reveal-1">
                <span className="inline-block pr-[0.08em] bg-clip-text text-transparent bg-[linear-gradient(110deg,#1746A2_20%,#4778D4_42%,#8FB8FF_50%,#4778D4_58%,#1746A2_80%)] animate-hero-shine">
                  BUILD
                </span>
                <span className="inline-block pr-[0.08em] bg-clip-text text-transparent bg-[linear-gradient(110deg,#1746A2_20%,#4778D4_42%,#8FB8FF_50%,#4778D4_58%,#1746A2_80%)] animate-hero-shine">
                  YOUR
                </span>
                <span className="inline-block pr-[0.1em] bg-clip-text text-transparent bg-[linear-gradient(110deg,#FF5238_20%,#FF735E_42%,#FFD2CA_50%,#FF735E_58%,#FF5238_80%)] animate-hero-shine">
                  MIND
                </span>
              </span>
              <br />
              <span className="inline-flex flex-wrap gap-x-[0.26em] gap-y-1 animate-tagline-reveal-2">
                <span className="inline-block pr-[0.08em] bg-clip-text text-transparent bg-[linear-gradient(110deg,#1746A2_20%,#4778D4_42%,#8FB8FF_50%,#4778D4_58%,#1746A2_80%)] animate-hero-shine">
                  TO
                </span>
                <span className="inline-block pr-[0.08em] bg-clip-text text-transparent bg-[linear-gradient(110deg,#1746A2_20%,#4778D4_42%,#8FB8FF_50%,#4778D4_58%,#1746A2_80%)] animate-hero-shine">
                  RACE
                </span>
                <span className="inline-block pr-[0.08em] bg-clip-text text-transparent bg-[linear-gradient(110deg,#1746A2_20%,#4778D4_42%,#8FB8FF_50%,#4778D4_58%,#1746A2_80%)] animate-hero-shine">
                  YOUR
                </span>
                <span className="inline-block pr-[0.1em] bg-clip-text text-transparent bg-[linear-gradient(110deg,#FF5238_20%,#FF735E_42%,#FFD2CA_50%,#FF735E_58%,#FF5238_80%)] animate-hero-shine">
                  PERFORMANCE
                </span>
              </span>
            </h1>

            <p className="prose-copy text-slate-700 max-w-xl prose-block-gap">
              Physical training prepares the body, but mental training prepares the athlete to make the most of every opportunity. Discover peak composure, unwavering confidence, and elite resilience under pressure.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <button 
                onClick={() => openBookingModal('Athlete')}
                className="px-7 py-4 rounded-xl bg-[#FF735E] hover:bg-[#ff5d44] text-white font-semibold text-base shadow-xl shadow-[#FF735E]/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
              >
                Book Athlete Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a 
                href="#founder"
                className="px-7 py-4 rounded-xl bg-white hover:bg-slate-50 text-[#1746A2] font-semibold text-base border border-slate-200 shadow-sm transition-all text-center flex items-center justify-center gap-2"
              >
                Meet the Founder
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 pt-8 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 w-full">
              <div className="p-5 rounded-xl bg-white/80 border border-slate-200/80 shadow-sm hover:border-[#4778D4]/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-out">
                <div className="text-2xl font-heading font-bold text-[#1746A2] mb-1.5">1-on-1</div>
                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  Specialised sessions for individual athletes across all sports.
                </p>
              </div>
              <div className="p-5 rounded-xl bg-white/80 border border-slate-200/80 shadow-sm hover:border-[#4778D4]/50 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 ease-out">
                <div className="text-2xl font-heading font-bold text-[#1746A2] mb-1.5">Multi-Sport</div>
                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  Specialised sessions for team sports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION ONE — About the Founder */}
      <section id="founder" className="pt-6 pb-24 bg-white relative overflow-hidden">
        {/* Subtle background sports watermark outlines */}
        <div className="absolute -right-20 top-20 w-96 h-96 opacity-5 pointer-events-none flex items-center justify-center">
          <Activity className="w-full h-full text-[#1746A2]" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col">
              <div className="w-full rounded-xl bg-red-600 px-6 py-4 mb-6 shadow-md shadow-red-600/20 outline outline-1 outline-[#1746A2] outline-offset-[1px]">
                <div className="text-xs font-semibold tracking-wider text-white/90 uppercase mb-1">
                  Founder | Sports Psychologist
                </div>
                <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
                  About the Founder
                </h2>
                <div className="text-base sm:text-lg font-semibold text-white/95 mt-1">
                  Riabelle Joan Fernandes
                </div>
              </div>

              <div className="prose-flow prose-block-gap text-slate-700">
                <p>
                  "I believe that every great performance begins with a strong mind. Behind every athlete's physical strength, skill and determination lies a powerful mental dimension that often makes the difference between participation and excellence.
                </p>
                <p>
                  As a Sports Psychologist and Founder, my vision is to create an environment where athletes are empowered to understand their minds, develop mental resilience and discover the confidence to perform at their fullest potential.
                </p>
                <p>
                  My approach to sports psychology goes beyond performance outcomes. I believe in understanding the individual behind the athlete — their aspirations, emotions, challenges, fears and strengths. Through a supportive, structured and athlete-centred approach, I aim to help individuals develop essential psychological skills such as confidence, focus, emotional regulation, motivation, resilience and composure under pressure.
                </p>
                <p>
                  I am passionate about working with athletes, coaches and parents, recognising that sporting success is shaped not only by the individual but also by the environment and support systems surrounding them.
                </p>
                <p>
                  As the Founder of my practice, I aspire to build a space that encourages mental well-being alongside sporting excellence, where seeking psychological support is viewed as a strength and mental training becomes an integral part of athletic development.
                </p>
                <p>
                  I conduct individual one-on-one sports psychology sessions with athletes across various disciplines, including boxing, beach volleyball, table tennis and athletics, helping them develop essential mental skills such as confidence, focus, motivation, resilience and emotional regulation.
                </p>
                <p>
                  Beyond individual athlete development, I also conduct group sessions for parents and coaches across Goa, emphasising the importance of mental well-being, positive sporting environments and the role of support systems in an athlete's development.
                </p>
                <p className="font-medium text-[#1746A2]">
                  My philosophy is simple: Physical training prepares the body, but mental training prepares the athlete to make the most of every opportunity.
                </p>
              </div>

              {/* Closing statement box */}
              <div className="p-6 rounded-2xl bg-[#F1F5FA] border-l-4 border-[#FF735E]">
                <p className="font-heading font-bold text-xl text-[#1746A2] prose-callout-heading-gap">
                  Build Your Mind to Race Your Performance.
                </p>
                <p className="prose-copy text-slate-700">
                  Because when the mind is prepared, confidence grows, challenges become opportunities and performance finds its true potential. Building Stronger Minds. Creating Better Performances.
                </p>
              </div>
            </div>

            {/* Right Photo Column */}
            <div className="lg:col-span-5">
              <div className="sticky top-28">
                <div className="rounded-2xl overflow-hidden shadow-2xl border border-slate-200 bg-[#1746A2]">
                  <div className="relative">
                    <img 
                      src="/assets/aistudio/IMG-20261205-WA0004_c27c8ba7.jpg" 
                      alt="Riabelle Joan Fernandes, Founder and Sports Psychologist in professional office" 
                      loading="lazy"
                      decoding="async"
                      className="w-full h-[460px] lg:h-[500px] object-cover object-top"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#1746A2] to-transparent pointer-events-none" />
                  </div>
                  <div className="px-6 pb-6 pt-1 text-white">
                    <div className="text-2xl font-heading font-bold">Riabelle Joan Fernandes</div>
                    <div className="text-sm font-semibold text-[#FF735E] mt-0.5">Sports Psychologist & Founder</div>
                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-white/95 border-t border-white/15 pt-3">
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF735E] mt-2 shrink-0" aria-hidden="true" />
                        <span>MA Psychology - Goa University</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF735E] mt-2 shrink-0" aria-hidden="true" />
                        <span>Diploma in Sports Psychology - Laxmibai National Institute of Physical Education ( LNIPE ), Gwalior</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF735E] mt-2 shrink-0" aria-hidden="true" />
                        <span>NPTEL Online Certification in Sports Psychology from IIT Madras as a topper with a consolidated score of 99%</span>
                      </li>
                    </ul>
                    <div className="text-xs text-white/80 mt-3">Empowering elite athletes across Goa & beyond</div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION TWO — For Athletes */}
      <section id="athletes" className={`bg-[#F1F5FA] relative overflow-hidden scroll-mt-20 transition-all duration-300 ${openSections.athletes ? 'py-12 sm:py-16' : 'py-12 sm:py-16'}`}>
        {openSections.athletes && <AthleteWatermark />}
        {!openSections.athletes && <SectionSportsEmojis section="athletes" />}
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <button
            type="button"
            onClick={() => toggleSection('athletes')}
            aria-expanded={openSections.athletes}
            aria-controls="athletes-accordion-panel"
            className={`w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 rounded-2xl border transition-all duration-300 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF735E] focus-visible:ring-offset-2 ${
              openSections.athletes
                ? 'bg-[#1746A2] border-[#1746A2] text-white shadow-lg shadow-[#1746A2]/15'
                : 'bg-white border-slate-200/90 text-[#1746A2] shadow-sm hover:border-[#4778D4] hover:shadow-md'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="w-1.5 h-8 sm:h-9 rounded-full bg-[#FF735E] shrink-0" aria-hidden="true" />
              <span className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold tracking-wide">
                FOR ATHLETES
              </span>
            </div>
            <span
              aria-hidden="true"
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                openSections.athletes
                  ? 'bg-[#FF735E] text-white'
                  : 'bg-[#1746A2]/10 text-[#1746A2]'
              }`}
            >
              <span className="relative w-4 h-4 block">
                <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 rounded-full bg-current" />
                <span
                  className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 rounded-full bg-current transition-all duration-300 ease-out ${
                    openSections.athletes ? 'rotate-90 opacity-0 scale-y-0' : 'rotate-0 opacity-100 scale-y-100'
                  }`}
                />
              </span>
            </span>
          </button>

          <AnimatePresence initial={false}>
            {openSections.athletes && (
              <motion.div
                id="athletes-accordion-panel"
                key="athletes-content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-8 sm:pt-10 pb-4">
                  <div className="w-full rounded-xl bg-red-600 px-6 py-4 mb-6 shadow-md shadow-red-600/20">
                    <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
                      ATHLETES
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
                    
                    {/* Left Photo Column */}
                    <div className="md:col-span-5 flex flex-col gap-6">
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/1796204573886_5baf3aeb.png" 
                          alt="Sports psychologist working directly with athletes" 
                          loading="lazy"
                          decoding="async"
                          className="w-full h-[460px] lg:h-[520px] object-cover object-center"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1746A2]/60 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-6 left-6 right-6 text-white">
                          <div className="text-xs font-semibold uppercase tracking-widest text-[#FF735E] mb-1">Athlete Development</div>
                          <div className="text-xl font-heading font-bold">Your Greatest Performance Partner</div>
                        </div>
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/1796889814078_18e5ceec.png" 
                          alt="Competitive fencer lifting mask on the piste with foil at the ready" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[4/5] object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/file_00000000d84c8211bb0d012175f377e1_b3ecce9e.png" 
                          alt="Focused young boxer in red ring gear preparing for a bout" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-square object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/file_00000000970c8211bfa3f84a095bd795_d92b4686.png" 
                          alt="Female football player dribbling a ball on the pitch" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[4/3] object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/1796661921331_e730a280.png" 
                          alt="Cricket batsman playing a shot during a match" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[16/9] object-cover object-center"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none select-none flex items-center justify-between px-2 sm:px-4"
                      >
                        <span
                          role="presentation"
                          style={{
                            animationDuration: '3.9s',
                            animationDelay: '-0.3s',
                            filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(59, 130, 246, 0.65))',
                          }}
                          className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-1 inline-block leading-none"
                        >
                          🏃
                        </span>
                        <span
                          role="presentation"
                          style={{
                            animationDuration: '4.4s',
                            animationDelay: '-1.4s',
                            filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(255, 115, 94, 0.68))',
                          }}
                          className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-4 inline-block leading-none"
                        >
                          🏋️
                        </span>
                        <span
                          role="presentation"
                          style={{
                            animationDuration: '4.7s',
                            animationDelay: '-2.2s',
                            filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(14, 165, 233, 0.68))',
                          }}
                          className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-3 inline-block leading-none"
                        >
                          🏊
                        </span>
                        <span
                          role="presentation"
                          style={{
                            animationDuration: '4.1s',
                            animationDelay: '-0.9s',
                            filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(249, 115, 22, 0.68))',
                          }}
                          className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-5 inline-block leading-none"
                        >
                          🧗
                        </span>
                        <span
                          role="presentation"
                          style={{
                            animationDuration: '5.0s',
                            animationDelay: '-1.8s',
                            filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(23, 70, 162, 0.62))',
                          }}
                          className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-2 inline-block leading-none"
                        >
                          🤺
                        </span>
                      </div>
                    </div>

                    {/* Right Content Column */}
                    <div className="md:col-span-7 flex flex-col">
                      <h3 className="text-xl sm:text-2xl font-heading font-semibold text-[#4778D4] mb-6">
                        Train Your Mind. Elevate Your Performance.
                      </h3>

                      <div className="prose-flow prose-block-gap text-slate-700">
                        <p className="font-medium text-[#1746A2]">
                          Your greatest competition is not always the opponent standing across from you. Sometimes, it is the battle within your own mind.
                        </p>
                        <p>
                          As a sports psychologist, I am here to help you understand, develop and strengthen the mental skills required to perform at your best. Whether you are an aspiring athlete, an experienced competitor or an elite sportsperson, developing a strong mindset can make a meaningful difference to your sporting journey.
                        </p>
                        <p>
                          Through individualised one-on-one sessions, I help athletes navigate performance pressure, overcome self-doubt, manage competition anxiety, cope with setbacks, build confidence and maintain motivation. The focus is on understanding your unique challenges and equipping you with practical psychological strategies that can be applied both in training and competition.
                        </p>
                      </div>

                      <div className="prose-block-gap">
                        <h4 className="text-2xl font-heading font-semibold text-slate-700 prose-heading-gap">
                          How I Can Help You
                        </h4>
                        <p className="prose-copy text-slate-700">
                          Whether you are beginning your sporting journey, competing at the state or national level, or striving to reach the highest level of your sport, psychological skills can help you perform closer to your potential.
                        </p>
                      </div>

                      <div className="prose-block-gap">
                        <h4 className="text-2xl font-heading font-semibold text-slate-700 prose-heading-gap">
                          Your Mind Is Your Greatest Sporting Asset
                        </h4>
                        <div className="prose-flow text-slate-700">
                          <p>
                            Every athlete trains their body to become stronger, faster and better. But how much time do you dedicate to training your mind?
                          </p>
                          <p>
                            Mental skills, just like physical skills, can be developed through consistent practice, awareness and the right guidance. Sports psychology provides you with the tools to understand your thoughts, manage your emotions and approach challenges with greater confidence and clarity.
                          </p>
                          <p className="p-4 rounded-xl bg-white border border-slate-200 font-medium text-[#1746A2] shadow-sm">
                            Remember, being mentally strong does not mean never experiencing fear, pressure or self-doubt. It means learning how to respond to these challenges and keep moving forward.
                          </p>
                        </div>
                      </div>

                      <p className="prose-copy text-slate-700 prose-gap-bottom">
                        Sports psychology can support athletes across different ages, sports, and competitive levels, including:
                      </p>

                      {/* Competitive Levels Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 prose-block-gap">
                        {[
                          "Young and developing athletes",
                          "School and college athletes",
                          "Amateur and recreational athletes",
                          "State-level competitors",
                          "National-level athletes",
                          "Elite and high-performance athletes",
                          "Athletes returning from injury or setbacks",
                          "Athletes transitioning to higher levels of competition"
                        ].map((level, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200 shadow-sm hover:border-[#1746A2]/40 transition-all">
                            <div className="w-7 h-7 rounded-lg bg-[#1746A2]/10 flex items-center justify-center shrink-0">
                              <Target className="w-4 h-4 text-[#FF735E]" />
                            </div>
                            <span className="prose-copy text-slate-700">{level}</span>
                          </div>
                        ))}
                      </div>

                      <p className="prose-copy text-slate-700 prose-gap-bottom">
                        Every athlete is different. Your psychological training should be personalized to your sport, personality, goals, competitive environment, and current challenges.
                      </p>

                      <div className="prose-flow prose-block-gap text-slate-700">
                        <p>
                          You don't have to wait until something goes wrong to work with a sports psychologist.
                        </p>
                        <p>
                          Just as athletes train before competition, mental skills can be developed before pressure arrives.
                        </p>
                        <p>
                          The goal is not to eliminate pressure, nerves, or difficult emotions. The goal is to learn how to perform effectively with them.
                        </p>
                      </div>

                      <div className="prose-block-gap">
                        <h4 className="text-2xl font-heading font-bold text-orange-600 prose-heading-gap">
                          Take the First Step Towards a Stronger You
                        </h4>
                        <p className="prose-copy text-slate-700">
                          Your sporting journey deserves more than physical preparation. Give your mind the attention it deserves and discover how mental training can support your performance, growth and overall sporting experience.
                        </p>
                      </div>

                      {/* Closing Statement Box */}
                      <div className="p-6 rounded-2xl bg-white border-l-4 border-[#FF735E] shadow-md prose-block-gap">
                        <p className="font-heading font-bold text-xl text-[#1746A2] prose-callout-heading-gap">
                          Build the Mind to Race the performance
                        </p>
                        <p className="prose-copy text-slate-700">
                          Let's work together to develop the mindset that helps you compete with confidence, resilience and purpose.
                        </p>
                      </div>

                      <div>
                        <button 
                          onClick={() => openBookingModal('Athlete')}
                          className="px-8 py-4 rounded-xl bg-[#FF735E] hover:bg-[#ff5d44] text-white font-semibold text-base shadow-lg shadow-[#FF735E]/25 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2"
                        >
                          Book an Athlete Consultation
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION THREE — For Coaches */}
      <section id="coaches" className={`bg-white relative overflow-hidden scroll-mt-20 transition-all duration-300 ${openSections.coaches ? 'py-12 sm:py-16' : 'py-12 sm:py-16'}`}>
        {!openSections.coaches && <SectionSportsEmojis section="coaches" />}
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <button
            type="button"
            onClick={() => toggleSection('coaches')}
            aria-expanded={openSections.coaches}
            aria-controls="coaches-accordion-panel"
            className={`w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 rounded-2xl border transition-all duration-300 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF735E] focus-visible:ring-offset-2 ${
              openSections.coaches
                ? 'bg-[#1746A2] border-[#1746A2] text-white shadow-lg shadow-[#1746A2]/15'
                : 'bg-[#F1F5FA] border-slate-200/90 text-[#1746A2] shadow-sm hover:border-[#4778D4] hover:shadow-md'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="w-1.5 h-8 sm:h-9 rounded-full bg-[#FF735E] shrink-0" aria-hidden="true" />
              <span className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold tracking-wide">
                FOR COACHES
              </span>
            </div>
            <span
              aria-hidden="true"
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                openSections.coaches
                  ? 'bg-[#FF735E] text-white'
                  : 'bg-[#1746A2]/10 text-[#1746A2]'
              }`}
            >
              <span className="relative w-4 h-4 block">
                <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 rounded-full bg-current" />
                <span
                  className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 rounded-full bg-current transition-all duration-300 ease-out ${
                    openSections.coaches ? 'rotate-90 opacity-0 scale-y-0' : 'rotate-0 opacity-100 scale-y-100'
                  }`}
                />
              </span>
            </span>
          </button>

          <AnimatePresence initial={false}>
            {openSections.coaches && (
              <motion.div
                id="coaches-accordion-panel"
                key="coaches-content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-6 sm:pt-8 pb-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none flex items-center justify-between px-4 sm:px-10 pb-6 sm:pb-8"
                  >
                    <span
                      role="presentation"
                      style={{
                        animationDuration: '3.9s',
                        animationDelay: '0s',
                        filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(59, 130, 246, 0.65))',
                      }}
                      className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-2 inline-block leading-none"
                    >
                      🏸
                    </span>
                    <span
                      role="presentation"
                      style={{
                        animationDuration: '4.4s',
                        animationDelay: '-1.1s',
                        filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 14px rgba(250, 204, 21, 0.7))',
                      }}
                      className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-5 inline-block leading-none"
                    >
                      🏐
                    </span>
                    <span
                      role="presentation"
                      style={{
                        animationDuration: '4.7s',
                        animationDelay: '-2.3s',
                        filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(255, 115, 94, 0.68))',
                      }}
                      className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-1 inline-block leading-none"
                    >
                      🏓
                    </span>
                  </div>

                  <div className="w-full rounded-xl bg-red-600 px-6 py-4 mb-6 shadow-md shadow-red-600/20">
                    <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
                      COACHES – DEVELOP THE MIND BEHIND THE ATHLETE
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
                    
                    {/* Left Content Column */}
                    <div className="md:col-span-7 order-2 md:order-1 flex flex-col">
                      <h3 className="text-xl sm:text-2xl font-heading font-semibold text-[#4778D4] mb-6">
                        Great Coaching Builds Skills. Great Mental Preparation Builds Champions.
                      </h3>

                      <div className="prose-flow prose-block-gap text-slate-700">
                        <p>
                          As a coach, you invest countless hours in developing an athlete's technique, physical fitness, discipline and tactical abilities. But have you ever wondered what happens when an athlete has all the physical skills but struggles to deliver during competition?
                        </p>
                        <p>
                          What happens when performance anxiety takes over, confidence drops after a setback, pressure becomes overwhelming or an athlete struggles to remain focused during crucial moments?
                        </p>
                        <p>
                          The difference between knowing how to perform and actually performing under pressure often lies in the mind.
                        </p>
                        <p className="animate-gentle-text">
                          This is where sports psychology makes a difference.
                        </p>
                        <p>
                          As a Sports Psychologist, I work towards helping athletes develop the mental skills required to complement their physical and technical training. My aim is to work alongside coaches to create mentally stronger, more confident, focused and resilient athletes.
                        </p>
                        <p>
                          Whether you coach boxing, athletics, football, cricket, swimming, badminton, tennis, table tennis, volleyball, basketball, combat sports or any other sporting discipline, mental preparation has an important role in performance.
                        </p>
                        <p>
                          Every athlete is different. While some thrive under pressure, others struggle with self-doubt, fear of failure, performance anxiety or inconsistency.
                        </p>
                        <p className="font-medium text-[#1746A2]">
                          Sports psychology can help address these challenges through structured psychological skills training.
                        </p>
                      </div>

                      {/* Core Psychological Skills Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 prose-block-gap">
                        {[
                          "Improve Focus and Concentration",
                          "Build Confidence and Self-Belief",
                          "Manage Competition Pressure",
                          "Develop Resilience",
                          "Strengthen Emotional Regulation",
                          "Enhance Team Dynamics"
                        ].map((skill, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-4 rounded-2xl bg-[#F1F5FA] border border-slate-200/80 hover:border-[#1746A2]/30 transition-all">
                            <div className="w-8 h-8 rounded-lg bg-[#1746A2] text-white flex items-center justify-center font-heading font-bold text-sm shrink-0">
                              0{idx + 1}
                            </div>
                            <h4 className="font-heading font-bold text-base text-[#1746A2]">{skill}</h4>
                          </div>
                        ))}
                      </div>

                      <div className="prose-flow prose-block-gap text-slate-700">
                        <p>
                          As a sports psychologist, I believe that coaches and sports psychologists can work together to create an environment where athletes feel supported both physically and psychologically.
                        </p>
                        <p>
                          My role is to complement your coaching efforts by:
                        </p>
                      </div>

                      {/* Complementing Coaching Efforts List */}
                      <div className="space-y-3 prose-block-gap">
                        {[
                          "Understanding the psychological demands of your sport.",
                          "Identifying the mental challenges affecting your athletes.",
                          "Developing individual mental skills training programmes.",
                          "Conducting group workshops for teams and training academies.",
                          "Helping athletes prepare psychologically for competitions.",
                          "Supporting athletes through performance slumps and challenging phases.",
                          "Conducting interactive sessions for coaches on understanding the psychology of athletes."
                        ].map((roleItem, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F1F5FA] border border-slate-200/80">
                            <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#FF735E] shrink-0 shadow-sm mt-0.5">
                              <CheckCircle2 className="w-4 h-4" />
                            </div>
                            <span className="prose-copy text-slate-700">{roleItem}</span>
                          </div>
                        ))}
                      </div>

                      <div className="prose-flow prose-block-gap text-slate-700">
                        <p className="p-5 rounded-2xl bg-[#F1F5FA] border-l-4 border-[#1746A2] font-medium text-[#1746A2]">
                          You develop the athlete's sporting abilities. I help strengthen the psychological skills that support those abilities. Together, we work towards holistic athlete development.
                        </p>
                        <p>
                          My services can be explored through individual athlete consultations, team-based workshops, coach development sessions and online psychological skills training.
                        </p>
                        <p className="font-semibold text-[#1746A2]">
                          Based in Goa, I welcome collaborations with coaches, academies and sporting organisations across India.
                        </p>
                      </div>

                      <div>
                        <button 
                          onClick={() => openBookingModal('Coach')}
                          className="px-8 py-4 rounded-xl bg-[#FF735E] hover:bg-[#ff5d44] text-white font-semibold text-base shadow-lg shadow-[#FF735E]/25 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2"
                        >
                          Book a Coach Consultation
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Right Photo Column */}
                    <div className="md:col-span-5 order-1 md:order-2 flex flex-col gap-6">
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/1796204602163_72a7b894.png" 
                          alt="Sports psychologist interacting with coaches" 
                          loading="lazy"
                          decoding="async"
                          className="w-full h-[460px] lg:h-[520px] object-cover object-center"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1746A2]/60 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-6 left-6 right-6 text-white">
                          <div className="text-xs font-semibold uppercase tracking-widest text-[#FF735E] mb-1">Coach Collaboration</div>
                          <div className="text-xl font-heading font-bold">Building Stronger Teams Together</div>
                        </div>
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/1796746462034_a69eba2a.png" 
                          alt="Competitive swimmer performing freestyle stroke in a lap pool" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[4/5] object-cover object-center"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/file_00000000fd248211ac6c4e24f42edb27_bb4984c1.png" 
                          alt="Focused chess player studying the board next to a tournament clock" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[4/3] object-cover object-center"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/IMG-20261209-WA0000_56e07844.jpg" 
                          alt="Female tennis player preparing a two-handed backhand on court" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[4/5] object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none select-none flex items-center justify-between px-4 sm:px-6"
                      >
                        <span
                          role="presentation"
                          style={{
                            animationDuration: '4.1s',
                            animationDelay: '-0.7s',
                            filter: 'saturate(1.35) brightness(1.14) drop-shadow(0 0 12px rgba(16, 185, 129, 0.65))',
                          }}
                          className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-3 inline-block leading-none"
                        >
                          🏑
                        </span>
                        <span
                          role="presentation"
                          style={{
                            animationDuration: '5.0s',
                            animationDelay: '-1.8s',
                            filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(249, 115, 22, 0.68))',
                          }}
                          className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-4 inline-block leading-none"
                        >
                          🚴
                        </span>
                      </div>
                    </div>

                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION FOUR — For Parents */}
      <section id="parents" className={`bg-[#F1F5FA] relative overflow-hidden scroll-mt-20 transition-all duration-300 ${openSections.parents ? 'py-12 sm:py-16' : 'py-12 sm:py-16'}`}>
        {!openSections.parents && <SectionSportsEmojis section="parents" />}
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <button
            type="button"
            onClick={() => toggleSection('parents')}
            aria-expanded={openSections.parents}
            aria-controls="parents-accordion-panel"
            className={`w-full flex items-center justify-between gap-4 px-6 sm:px-8 py-5 sm:py-6 rounded-2xl border transition-all duration-300 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF735E] focus-visible:ring-offset-2 ${
              openSections.parents
                ? 'bg-[#1746A2] border-[#1746A2] text-white shadow-lg shadow-[#1746A2]/15'
                : 'bg-white border-slate-200/90 text-[#1746A2] shadow-sm hover:border-[#4778D4] hover:shadow-md'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className="w-1.5 h-8 sm:h-9 rounded-full bg-[#FF735E] shrink-0" aria-hidden="true" />
              <span className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold tracking-wide">
                FOR PARENTS
              </span>
            </div>
            <span
              aria-hidden="true"
              className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300 ${
                openSections.parents
                  ? 'bg-[#FF735E] text-white'
                  : 'bg-[#1746A2]/10 text-[#1746A2]'
              }`}
            >
              <span className="relative w-4 h-4 block">
                <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-0.5 rounded-full bg-current" />
                <span
                  className={`absolute inset-y-0 left-1/2 -translate-x-1/2 w-0.5 rounded-full bg-current transition-all duration-300 ease-out ${
                    openSections.parents ? 'rotate-90 opacity-0 scale-y-0' : 'rotate-0 opacity-100 scale-y-100'
                  }`}
                />
              </span>
            </span>
          </button>

          <AnimatePresence initial={false}>
            {openSections.parents && (
              <motion.div
                id="parents-accordion-panel"
                key="parents-content"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div className="pt-6 sm:pt-8 pb-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none select-none flex items-center justify-between px-4 sm:px-10 pb-6 sm:pb-8"
                  >
                    <span
                      role="presentation"
                      style={{
                        animationDuration: '3.8s',
                        animationDelay: '0s',
                        filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(255, 115, 94, 0.65))',
                      }}
                      className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-1 inline-block leading-none"
                    >
                      🏏
                    </span>
                    <span
                      role="presentation"
                      style={{
                        animationDuration: '4.3s',
                        animationDelay: '-1.2s',
                        filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 14px rgba(250, 204, 21, 0.7))',
                      }}
                      className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-2 inline-block leading-none"
                    >
                      🏆
                    </span>
                    <span
                      role="presentation"
                      style={{
                        animationDuration: '4.6s',
                        animationDelay: '-2.4s',
                        filter: 'saturate(1.3) brightness(1.15) drop-shadow(0 0 12px rgba(71, 120, 212, 0.65))',
                      }}
                      className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-3 inline-block leading-none"
                    >
                      ⚽
                    </span>
                  </div>

                  <div className="w-full rounded-xl bg-red-600 px-6 py-4 mb-6 shadow-md shadow-red-600/20">
                    <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
                      Parents
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-16 items-start">
                    
                    {/* Left Photo Column */}
                    <div className="md:col-span-5 flex flex-col gap-6">
                      <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/1796204515532_e3f095b4.png" 
                          alt="Sports psychologist discussing with parents" 
                          loading="lazy"
                          decoding="async"
                          className="w-full h-[460px] lg:h-[480px] object-cover object-center"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1746A2]/50 via-transparent to-transparent pointer-events-none" />
                        <div className="absolute bottom-6 left-6 right-6 text-white">
                          <div className="text-xs font-semibold uppercase tracking-widest text-[#FF735E] mb-1">Family Support System</div>
                          <div className="text-xl font-heading font-bold">Working Alongside Parents</div>
                        </div>
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/1796746781833_74d5593a.png" 
                          alt="Young volleyball athlete spiking the ball at the net during a match" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[4/5] object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/IMG-20261209-WA0001_a261d145.jpg" 
                          alt="Female badminton player hitting a shuttlecock during a match" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[4/5] object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div className="relative rounded-2xl overflow-hidden shadow-xl border border-slate-200">
                        <img 
                          src="/assets/aistudio/IMG-20261209-WA0002_7b11ed7f.jpg" 
                          alt="Focused female archer drawing a recurve bow while aiming at a target" 
                          loading="lazy"
                          decoding="async"
                          className="w-full aspect-[4/5] object-cover object-top"
                          referrerPolicy="no-referrer"
                        />
                      </div>

                      <div
                        aria-hidden="true"
                        className="pointer-events-none select-none flex items-center justify-between px-4 sm:px-6"
                      >
                        <span
                          role="presentation"
                          style={{
                            animationDuration: '4.1s',
                            animationDelay: '-0.8s',
                            filter: 'saturate(1.35) brightness(1.14) drop-shadow(0 0 12px rgba(249, 115, 22, 0.68))',
                          }}
                          className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-4 inline-block leading-none"
                        >
                          🏀
                        </span>
                        <span
                          role="presentation"
                          style={{
                            animationDuration: '4.9s',
                            animationDelay: '-1.9s',
                            filter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(132, 204, 22, 0.68))',
                          }}
                          className="text-3xl sm:text-4xl lg:text-[42px] animate-sport-emoji-5 inline-block leading-none"
                        >
                          🎾
                        </span>
                      </div>
                    </div>

                    {/* Right Content Column */}
                    <div className="md:col-span-7 flex flex-col">

                      <div className="prose-flow prose-gap-bottom text-slate-700">
                        <p className="text-base font-normal leading-[1.6]">
                          "Every athlete has a parent who dreams, encourages, sacrifices and hopes to see their child succeed. But have you ever wondered what goes on in your child's mind while they pursue their sporting dreams?
                        </p>
                        <p className="text-base font-normal leading-[1.6]">
                          As parents, you are your child's first support system. Your encouragement, understanding and approach towards sport can have a lasting influence on how your child experiences their sporting journey.
                        </p>
                        <p className="text-base font-normal leading-[1.6]">
                          However, young athletes often face challenges that may not always be visible — performance anxiety, fear of failure, self-doubt, pressure to win, disappointment after a loss and the constant expectation to perform.
                        </p>
                        <p className="text-base font-normal leading-[1.6]">
                          This is where a Sports Psychologist plays an important role."
                        </p>
                      </div>

                      <p className="font-sans text-[15px] font-normal leading-[1.6] tracking-normal text-slate-700 prose-gap-bottom">
                        Why Does Your Child Need a Sports Psychologist?
                      </p>
                      <p className="prose-copy font-sans text-base font-normal leading-[1.6] tracking-normal text-slate-700 prose-block-gap">
                        A sports psychologist helps young athletes develop the mental skills required to perform at their best while maintaining a healthy relationship with sport.
                      </p>

                      {/* Icon-based bullet points grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 prose-block-gap">
                        {[
                          "Build Confidence",
                          "Manage Performance Pressure",
                          "Develop Emotional Resilience",
                          "Improve Focus and Concentration",
                          "Set Meaningful Goals",
                          "Strengthen Motivation",
                          "Handle Success and Failure"
                        ].map((item, idx) => (
                          <div key={idx} className="flex items-center gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                            <div className="w-8 h-8 rounded-lg bg-[#1746A2]/10 flex items-center justify-center text-[#1746A2] shrink-0">
                              <CheckCircle2 className="w-4 h-4 text-[#FF735E]" />
                            </div>
                            <span className="prose-copy text-slate-700">{item}</span>
                          </div>
                        ))}
                      </div>

                      <div className="prose-flow prose-block-gap text-slate-700">
                        <p className="text-base font-normal leading-[1.6]">
                          Your Role as a Parent Matters!
                        </p>
                        <p className="text-base font-normal leading-[1.6]">
                          A sports psychologist does not replace the role of a parent. Instead, they work alongside parents to create a supportive environment in which young athletes can grow, learn and thrive.
                        </p>
                      </div>

                      {/* Highlight Statement */}
                      <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-md prose-block-gap">
                        <p className="prose-copy font-heading font-semibold text-lg text-[#1746A2] italic">
                          "Dear Parents, give your child the mental advantage. Let us work together to strengthen their sporting journey."
                        </p>
                      </div>

                      <div>
                        <button 
                          onClick={() => openBookingModal('Parent')}
                          className="px-8 py-4 rounded-xl bg-[#FF735E] hover:bg-[#ff5d44] text-white font-semibold text-base shadow-lg shadow-[#FF735E]/25 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2"
                        >
                          Book a Parent Consultation
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>

                    </div>

                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* SECTION FIVE — Testimonials */}
      <section id="testimonials" className="py-24 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="w-full rounded-xl bg-red-600 px-6 py-4 mb-4 shadow-md shadow-red-600/20">
              <div className="text-xs font-semibold tracking-wider text-white/90 uppercase mb-1">
                Athlete Experiences
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white">
                Athlete Experiences
              </h2>
            </div>
            <p className="prose-copy text-slate-700 italic">
              "Real experiences. Stronger minds. Better sporting journeys."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.map((testi, idx) => (
              <div 
                key={testi.id} 
                className="flex flex-col justify-between p-8 rounded-2xl bg-[#F1F5FA] border border-slate-200 shadow-lg relative group hover:border-[#1746A2]/40 transition-all"
              >
                {/* Decorative Quotation Mark */}
                <div className="absolute top-6 right-6 text-6xl font-heading font-bold text-[#1746A2]/10 pointer-events-none select-none">
                  “
                </div>

                <div>
                  <div className="text-xs font-semibold text-[#FF735E] mb-3 uppercase tracking-wider">
                    Testimonial 0{idx + 1}
                  </div>
                  <h3 className="font-heading font-bold text-xl text-[#1746A2] mb-4">
                    "{testi.shortQuote}"
                  </h3>
                  <p className="prose-copy text-slate-700 mb-6">
                    {testi.snippet}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-200/80 flex items-center justify-between gap-3">
                  <div>
                    <div className="font-heading font-bold text-slate-900">{testi.attribution}</div>
                    {testi.subAttribution && (
                      <div className="text-xs text-slate-500">{testi.subAttribution}</div>
                    )}
                  </div>
                  <button 
                    onClick={() => setActiveTestimonial(testi.id)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1746A2] hover:text-[#FF735E] transition-colors bg-white px-3 py-2 rounded-lg shadow-sm border border-slate-200 shrink-0"
                  >
                    Read Full Letter
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#1746A2] text-white pt-16 pb-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#4778D4_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/15">
            
            {/* Col 1: Brand */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-[#1746A2] font-heading font-bold text-lg">
                  F
                </div>
                <span className="font-heading font-bold text-2xl tracking-tight text-white">
                  FORTE MindSport
                </span>
              </div>
              <p className="prose-copy text-slate-200 mb-6">
                Building Stronger Minds. Creating Better Performances. Professional sports psychology empowering athletes, coaches, and parents.
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={OWNER_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#FF735E] flex items-center justify-center text-white transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#FF735E] flex items-center justify-center text-white transition-colors"
                  aria-label="WhatsApp"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${OWNER_EMAIL}`}
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-[#FF735E] flex items-center justify-center text-white transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Col 2: Quick Links */}
            <div>
              <h4 className="font-heading font-bold text-lg text-white mb-4 tracking-wide">Navigation</h4>
              <ul className="space-y-2.5 text-sm text-slate-200">
                <li><a href="#founder" className="hover:text-[#FF735E] transition-colors">Founder</a></li>
                <li><a href="#parents" className="hover:text-[#FF735E] transition-colors">Parents</a></li>
                <li><a href="#coaches" className="hover:text-[#FF735E] transition-colors">Coaches</a></li>
                <li><a href="#athletes" className="hover:text-[#FF735E] transition-colors">Athletes</a></li>
                <li><a href="#testimonials" className="hover:text-[#FF735E] transition-colors">Testimonials</a></li>
              </ul>
            </div>

            {/* Col 3: Connect & Enquire */}
            <div>
              <h4 className="font-heading font-bold text-lg text-white mb-4 tracking-wide">Connect & Enquire</h4>
              <ul className="space-y-3 text-base font-normal leading-[1.6] text-slate-200">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-[#FF735E] shrink-0" />
                  <a href={`mailto:${OWNER_EMAIL}`} className="hover:text-[#FF735E] transition-colors break-all">
                    {OWNER_EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#FF735E] shrink-0" />
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF735E] transition-colors"
                  >
                    {OWNER_WHATSAPP_DISPLAY} (WhatsApp)
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Instagram className="w-4 h-4 text-[#FF735E] shrink-0" />
                  <a
                    href={OWNER_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#FF735E] transition-colors"
                  >
                    {OWNER_INSTAGRAM_HANDLE}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#FF735E] shrink-0" />
                  <span>Goa, India & International Online</span>
                </li>
              </ul>
            </div>

            {/* Col 4: Booking CTA */}
            <div>
              <h4 className="font-heading font-bold text-lg text-white mb-4 tracking-wide">Mental Advantage</h4>
              <p className="prose-copy text-slate-200 mb-6">
                Ready to elevate your sporting journey with professional sports psychology?
              </p>
              <button 
                onClick={() => openBookingModal('Athlete')}
                className="w-full py-3 rounded-xl bg-[#FF735E] hover:bg-[#ff5d44] text-white font-semibold text-sm shadow-lg shadow-[#FF735E]/20 transition-all text-center"
              >
                Book Appointment
              </button>
            </div>

          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-300 gap-4">
            <div>
              © {new Date().getFullYear()} FORTE MindSport. All rights reserved.
            </div>
            <div className="flex items-center gap-6">
              <span>Building Stronger Minds. Creating Better Performances.</span>
            </div>
          </div>
        </div>
      </footer>

      {/* APPOINTMENT BOOKING MODAL */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setBookingModalOpen(false)}
              className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-6">
              <span className="text-xs font-semibold tracking-wider text-[#FF735E] uppercase">Consultation Enquiry</span>
              <h3 className="text-2xl font-heading font-bold text-[#1746A2] mt-1">
                Book an Appointment
              </h3>
              <p className="prose-copy text-slate-700 mt-1.5">
                Take the first step towards building mental resilience and elite performance.
              </p>
            </div>

            {formSubmitted ? (
              <div className="py-6 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-2xl">
                  ✓
                </div>
                <h4 className="font-heading font-bold text-xl text-[#1746A2]">Enquiry Ready to Send</h4>
                <p className="prose-copy text-slate-700 max-w-sm mx-auto">
                  Thank you, <strong className="text-slate-900">{fullName}</strong>. Your <strong className="text-slate-900">{appointmentMode}</strong> appointment request for <strong className="text-slate-900">{selectedRole}</strong> consultation is ready. Send it directly via WhatsApp or email below:
                </p>
                <div className="flex flex-col gap-3 pt-2">
                  <a
                    href={buildBookingWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3.5 px-5 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white font-semibold text-sm shadow-lg shadow-[#25D366]/25 transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    Send Enquiry on WhatsApp ({OWNER_WHATSAPP_DISPLAY})
                  </a>
                  <a
                    href={buildBookingMailtoUrl()}
                    className="w-full py-3 px-5 rounded-xl bg-[#F1F5FA] hover:bg-slate-200 text-[#1746A2] font-semibold text-sm border border-slate-200 transition-colors flex items-center justify-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    Send via Email ({OWNER_EMAIL})
                  </a>
                  <button 
                    type="button"
                    onClick={() => setBookingModalOpen(false)}
                    className="mt-1 px-6 py-2.5 rounded-xl text-slate-600 hover:text-slate-900 font-semibold text-xs transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Full Name <span className="text-[#FF735E]">*</span>
                  </label>
                  <input 
                    type="text" 
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name" 
                    className="w-full px-4 py-3 rounded-xl bg-[#F1F5FA] border border-slate-200 focus:outline-none focus:border-[#1746A2] text-slate-900 text-sm font-medium transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Who are you? <span className="text-[#FF735E]">*</span>
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {(['Athlete', 'Coach', 'Parent'] as const).map((role) => (
                      <button
                        type="button"
                        key={role}
                        onClick={() => setSelectedRole(role)}
                        className={`py-3 px-3 rounded-xl border text-sm font-semibold transition-all text-center ${
                          selectedRole === role 
                            ? 'bg-[#1746A2] text-white border-[#1746A2] shadow-md shadow-[#1746A2]/20' 
                            : 'bg-[#F1F5FA] text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">
                    Appointment Type <span className="text-[#FF735E]">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {(['Online', 'Offline'] as const).map((mode) => (
                      <button
                        type="button"
                        key={mode}
                        onClick={() => setAppointmentMode(mode)}
                        className={`py-3 px-4 rounded-xl border text-sm font-semibold transition-all text-center ${
                          appointmentMode === mode
                            ? 'bg-[#1746A2] text-white border-[#1746A2] shadow-md shadow-[#1746A2]/20'
                            : 'bg-[#F1F5FA] text-slate-700 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {mode} Appointment
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Phone / WhatsApp</label>
                  <input 
                    type="tel" 
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210" 
                    className="w-full px-4 py-3 rounded-xl bg-[#F1F5FA] border border-slate-200 focus:outline-none focus:border-[#1746A2] text-slate-900 text-sm font-medium transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase mb-1">Additional Notes (Optional)</label>
                  <textarea 
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share any specific goals or details..."
                    className="w-full px-4 py-3 rounded-xl bg-[#F1F5FA] border border-slate-200 focus:outline-none focus:border-[#1746A2] text-slate-900 text-sm font-medium transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    className="w-full py-4 rounded-xl bg-[#FF735E] hover:bg-[#ff5d44] text-white font-semibold text-base shadow-lg shadow-[#FF735E]/25 transition-all flex items-center justify-center gap-2"
                  >
                    Continue Consultation Request
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <p className="prose-copy text-center text-slate-700 mt-2">
                  Send your enquiry directly to WhatsApp ({OWNER_WHATSAPP_DISPLAY}) or {OWNER_EMAIL}.
                </p>
              </form>
            )}
          </div>
        </div>
      )}

      {/* FULL TESTIMONIAL LETTER MODAL */}
      {activeTestimonial !== null && (() => {
        const t = testimonialsData.find(item => item.id === activeTestimonial);
        if (!t) return null;
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className={`bg-white rounded-3xl w-full p-8 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto ${t.fullLetter ? 'max-w-2xl' : 'max-w-lg'}`}>
              <button 
                onClick={() => setActiveTestimonial(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-xs font-semibold tracking-wider text-[#FF735E] uppercase mb-1">
                Full Testimonial Letter
              </div>
              <h3 className="text-2xl font-heading font-bold text-[#1746A2] mb-4">
                {t.title}
              </h3>

              {t.fullLetter ? (
                <div className="p-6 rounded-2xl bg-[#F1F5FA] border-l-4 border-[#1746A2] mb-6 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 pb-4 border-b border-slate-200">
                    <div>
                      <div className="font-heading font-bold text-lg text-[#1746A2]">{t.fullLetter.organization}</div>
                      {t.fullLetter.regNo && (
                        <div className="text-xs font-medium text-slate-600">{t.fullLetter.regNo}</div>
                      )}
                    </div>
                    {t.fullLetter.topDate && (
                      <div className="text-xs font-semibold text-slate-700 sm:text-right">{t.fullLetter.topDate}</div>
                    )}
                  </div>

                  <div>
                    <div className="font-heading font-bold text-base text-[#1746A2]">{t.fullLetter.heading}</div>
                    {t.fullLetter.subHeading && (
                      <div className="text-sm font-semibold text-slate-800 mt-0.5">{t.fullLetter.subHeading}</div>
                    )}
                    {t.fullLetter.salutation && (
                      <div className="text-xs font-bold text-slate-800 uppercase tracking-wide mt-0.5">{t.fullLetter.salutation}</div>
                    )}
                  </div>

                  <div className="prose-flow text-slate-700">
                    {t.fullLetter.paragraphs.map((para, pIdx) => (
                      <p key={pIdx}>{para}</p>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-slate-700">
                    <div>
                      {t.fullLetter.signOff.map((line, sIdx) => (
                        <p key={sIdx} className={`prose-copy ${sIdx === 1 ? 'font-bold text-slate-900' : ''}`}>{line}</p>
                      ))}
                    </div>
                    <div className="sm:text-right">
                      {t.fullLetter.contact.map((line, cIdx) => (
                        <p key={cIdx} className="prose-copy">{line}</p>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6 rounded-2xl bg-[#F1F5FA] border-l-4 border-[#1746A2] mb-6">
                  <p className="prose-copy text-slate-700 italic">
                    "{t.fullText}"
                  </p>
                </div>
              )}

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div>
                  <div className="font-heading font-bold text-slate-900">{t.attribution}</div>
                  {t.subAttribution && (
                    <div className="text-xs text-slate-500">{t.subAttribution}</div>
                  )}
                </div>
                <button 
                  onClick={() => setActiveTestimonial(null)}
                  className="px-6 py-2.5 rounded-xl bg-[#1746A2] text-white font-semibold text-sm hover:bg-[#11337b] transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      <FloatingInstagram url={OWNER_INSTAGRAM_URL} handle={OWNER_INSTAGRAM_HANDLE} />
      <FloatingWhatsApp onOpenBooking={() => openBookingModal('Athlete')} />

    </div>
  );
}
