import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Car, 
  MapPin, 
  User, 
  ChevronLeft, 
  ChevronRight, 
  Search, 
  Loader2, 
  CheckCircle, 
  FileText, 
  Info, 
  ShieldAlert, 
  Calendar, 
  Clock, 
  Phone, 
  ArrowLeft,
  ArrowRight,
  X,
  HelpCircle,
  Award,
  Users,
  Compass,
  AlertTriangle
} from "lucide-react";

// List of major Saudi cities for training coordination
const SAUDI_CITIES = [
  "الرياض",
  "جدة",
  "مكة المكرمة",
  "المدينة المنورة",
  "الدمام",
  "الهفوف",
  "الطائف",
  "تبوك",
  "بريدة",
  "خميس مشيط",
  "الجبيل",
  "حائل",
  "نجران",
  "ينبع",
  "أبها",
  "عرعر",
  "جازان",
  "الباحة",
  "سكاكا",
  "الخرج",
  "القطيف",
  "عنيزة",
  "حفر الباطن",
  "القريات",
  "الدوادمي",
  "بيشة",
  "الرس",
  "المجمعة",
  "الزلفي"
];

const LICENSE_PROGRAMS = [
  {
    title: "نقل خفيف",
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "أجرة",
    image: "https://images.unsplash.com/photo-1492664738948-2ec93a5c0942?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "دراجة نارية",
    image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "خصوصي",
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "تصريح مؤقت",
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "نقل ثقيل",
    image: "https://images.unsplash.com/photo-1501700493788-fa1a4fc9fe62?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "حافلة كبيرة",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "حافلة صغيرة",
    image: "https://images.unsplash.com/photo-1549417229-aa67d3263c09?auto=format&fit=crop&w=600&q=80"
  },
  {
    title: "آليات طرق",
    image: "https://images.unsplash.com/photo-1579621970795-87facc2f976d?auto=format&fit=crop&w=600&q=80"
  }
];

export default function App() {
  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Selection states
  const [trainingType, setTrainingType] = useState<string | null>(null);
  const [gender, setGender] = useState<string | null>(null);
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  
  // Loading and result states
  const [isLoading, setIsLoading] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showDirectBookingAlert, setShowDirectBookingAlert] = useState(false);

  // Slider reference for programs horizontal ribbon
  const sliderRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -360, behavior: "smooth" });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 360, behavior: "smooth" });
    }
  };

  // Filtered cities list
  const filteredCities = SAUDI_CITIES.filter(city => 
    city.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  // Handle the start coordination button click
  const handleStart = () => {
    // Reset all selection states
    setTrainingType(null);
    setGender(null);
    setSelectedCity(null);
    setCurrentStep(1);
    setSearchQuery("");
    setIsLoading(false);
    setLoadingProgress(0);
    setShowResult(false);
    setIsModalOpen(true);
  };

  // Close modal safely
  const closeModal = () => {
    setIsModalOpen(false);
  };

  // Timer simulation for step 4 (Loader)
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setLoadingProgress(0);
      interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => {
              setIsLoading(false);
              setShowResult(true);
            }, 300);
            return 100;
          }
          return prev + 5; // Takes about 3 seconds to complete with interval of 150ms
        });
      }, 150);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isLoading]);

  // Handle step progression
  const handleSelectTrainingType = (type: string) => {
    setTrainingType(type);
    setCurrentStep(2);
  };

  const handleSelectGender = (selectedGender: string) => {
    setGender(selectedGender);
    setCurrentStep(3);
  };

  const handleSelectCity = (city: string) => {
    setSelectedCity(city);
    // Move to step 4 (loading animation)
    setCurrentStep(4);
    setIsLoading(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8f9fa] relative overflow-x-hidden text-right" dir="rtl">
      
      {/* Top Warning Banner / Google Safety Compliance Header */}
      <div id="safety-top-banner" className="bg-[#122119] text-gray-300 py-3 px-4 text-xs select-none border-b border-[#004b23]/25">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-block bg-[#fdb813] text-[#122119] px-2.5 py-0.5 rounded-sm font-bold text-[10px]">تنويه قاطع</span>
            <p className="font-medium text-gray-200">
              هذه المنصة تقنية مستقلة لتسهيل وتنسيق التسجيل، وليست الموقع الرسمي لمدرسة دلة لتعليم القيادة.
            </p>
          </div>
          <div className="flex items-center gap-3 text-gray-400">
            <span className="text-[#fdb813] font-bold">الاستقلالية المطلقة 100%</span>
            <span className="w-1.5 h-1.5 bg-[#fdb813] rounded-full"></span>
            <span>بوابة وسيطة معتمدة تقنياً</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header id="main-header" className="bg-white/95 backdrop-blur-md sticky top-0 z-40 shadow-sm border-b border-gray-150 transition-all h-20 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 w-full flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center gap-4">
            {/* Custom SVG Steering Wheel Logo with Green Circle and Gold Accents */}
            <div className="relative group transition-transform duration-300 hover:rotate-12 shrink-0">
              <svg className="w-12 h-12 pointer-events-none" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                {/* Outer green circle mapping steering wheel rim */}
                <circle cx="50" cy="50" r="42" stroke="#004b23" strokeWidth="8" fill="none" />
                {/* Inner gold dashed ring */}
                <circle cx="50" cy="50" r="37" stroke="#fdb813" strokeWidth="2" strokeDasharray="5 3" fill="none" />
                {/* Inner support circle */}
                <circle cx="50" cy="50" r="26" stroke="#004b23" strokeWidth="2" fill="none" />
                {/* Center boss with beautiful star of gold */}
                <circle cx="50" cy="50" r="13" fill="#004b23" stroke="#fdb813" strokeWidth="2.5" />
                <circle cx="50" cy="50" r="5" fill="#fdb813" />
                {/* Spokes of the steering wheel */}
                <path d="M16 50H37" stroke="#004b23" strokeWidth="6" strokeLinecap="round" />
                <path d="M16 50H37" stroke="#fdb813" strokeWidth="2" strokeLinecap="round" />
                
                <path d="M63 50H84" stroke="#004b23" strokeWidth="6" strokeLinecap="round" />
                <path d="M63 50H84" stroke="#fdb813" strokeWidth="2" strokeLinecap="round" />
                
                <path d="M50 63V84" stroke="#004b23" strokeWidth="6" strokeLinecap="round" />
                <path d="M50 63V84" stroke="#fdb813" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <div className="absolute -inset-0.5 bg-[#fdb813]/20 rounded-full blur group-hover:opacity-100 opacity-0 transition duration-500"></div>
            </div>

            <div className="flex flex-col">
              <span className="font-extrabold text-xl sm:text-2xl text-[#004b23] tracking-tight font-sans leading-tight">
                بوابة دلة لتنسيق التدريب
              </span>
              <span className="text-[11px] text-gray-500 font-bold tracking-wide">
                نظام تنسيق المواعيد الموحد (بوابة مستقلة)
              </span>
            </div>
          </div>

          {/* Quick Stats / Highlights */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-bold text-gray-650">
            <a href="#workflow" className="text-[#004b23] border-b-2 border-[#fdb813] pb-1 hover:text-[#004b23] transition duration-200">الرئيسية</a>
            <a href="#workflow" className="hover:text-[#004b23] transition duration-200">خطوات التنسيق</a>
            <a href="#features" className="hover:text-[#004b23] transition duration-200">عن المنصة</a>
            <a href="#education-section" className="hover:text-[#004b23] transition duration-200">الأسئلة الشائعة</a>
          </nav>

          {/* Header Action Button */}
          <button 
            id="header-cta-btn"
            onClick={handleStart}
            className="bg-[#004b23] hover:bg-[#122119] text-white font-bold text-xs sm:text-sm py-2.5 px-5 rounded-xl shadow-md hover:shadow-lg transition duration-200 transform active:scale-95 flex items-center gap-2"
          >
            <span>ابدأ حجز الموعد</span>
            <ChevronLeft className="w-4 h-4 text-[#fdb813]" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow">
        
        {/* Banner Section / Alert Notice */}
        <section className="bg-amber-50 border-b border-amber-200 text-amber-950 py-3 px-4 text-xs sm:text-sm font-semibold shadow-inner">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0" />
              <span>
                تنبيه هام ومستمر للعملاء: تتيح هذه البوابة خدمات الإرشاد والتنسيق فقط لتوفير أوقات مراجعى مدارس دله.
              </span>
            </div>
            <a 
              href="#disclaimer-section" 
              className="text-amber-800 underline hover:text-amber-950 text-xs flex-shrink-0 whitespace-nowrap"
            >
              قراءة التفاصيل القانونية
            </a>
          </div>
        </section>

        {/* Hero Section */}
        <section id="hero-section" className="relative py-20 sm:py-28 bg-gradient-to-b from-white via-[#f8f9fa] to-slate-50 overflow-hidden">
          
          {/* Subtle Decorative Background Lines */}
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none select-none">
            <svg width="100%" height="100%">
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#004b23" strokeWidth="1.5" />
              </pattern>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
          </div>
          
          {/* Subtle Radial Gradient */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#004b23]/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            
            {/* Super Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-green-100 text-[#004b23] font-bold text-xs px-5 py-2 rounded-full border border-[#004b23]/15 mb-8"
            >
              <Award className="w-4 h-4 text-[#fdb813]" />
              <span>بوابة مستقلة - تسجيل وتنسيق غير رسمي</span>
            </motion.div>

            {/* Giant Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-[#004b23] tracking-tight font-sans leading-tight sm:leading-none"
            >
              المنصة الموحدة <br className="hidden sm:inline" />
              <span className="text-[#fdb813] font-extrabold block mt-3">
                لتنسيق تدريب القيادة — بوابة مستقلة
              </span>
            </motion.h1>

            {/* Paragraph Description */}
            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium"
            >
              نساعدك في اختيار أفضل المواعيد المتاحة بمدارس دلة لتعليم القيادة بكافة مدن المملكة عبر نظام ذكي مستقل لتبسيط رحلة القيادة وتوعيتك بكافة الخطوات الرسمية.
            </motion.p>

            {/* Big Golden Action Button */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-5"
            >
              <button
                id="hero-cta-btn"
                onClick={handleStart}
                className="w-full sm:w-auto px-10 py-5 bg-[#fdb813] hover:bg-amber-400 text-[#004b23] text-xl font-bold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 active:scale-95 flex items-center justify-center gap-3 border border-amber-300/40 relative group"
              >
                <div className="absolute -inset-1 bg-[#fdb813]/20 rounded-xl blur opacity-30 group-hover:opacity-100 transition duration-300"></div>
                <span className="relative">ابدأ حجز الموعد الآن</span>
                <ChevronLeft className="w-5 h-5 text-[#004b23] relative animate-pulse" />
              </button>

              <a
                href="#workflow"
                className="w-full sm:w-auto text-gray-700 bg-white hover:bg-gray-100 font-bold text-sm py-5 px-9 rounded-xl border border-gray-200 transition duration-200 text-center flex items-center justify-center gap-2 shadow-sm"
              >
                <span>شرح الخطوات الثلاث</span>
              </a>
            </motion.div>

            {/* Features Tags */}
            <div className="mt-16 pt-10 border-t border-gray-200 max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4 text-right">
              <div className="bg-white p-4 rounded-xl border border-gray-150 flex items-center gap-3 shadow-xs">
                <div className="bg-[#004b23]/10 p-2 rounded-lg text-[#004b23]">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800">تغطية المملكة</h4>
                  <p className="text-[10px] text-gray-500 font-semibold">كافة فروع مدارس دله</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-150 flex items-center gap-3 shadow-xs">
                <div className="bg-[#004b23]/10 p-2 rounded-lg text-[#004b23]">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800">لكافة الفئات</h4>
                  <p className="text-[10px] text-gray-500 font-semibold">كادر رجال وكادر نساء</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-150 flex items-center gap-3 shadow-xs">
                <div className="bg-[#004b23]/10 p-2 rounded-lg text-[#004b23]">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800">مستويات التدريب</h4>
                  <p className="text-[10px] text-gray-500 font-semibold">مبتدئ، متقدم وشامل</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-gray-150 flex items-center gap-3 shadow-xs">
                <div className="bg-[#004b23]/10 p-2 rounded-lg text-[#004b23]">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-gray-800">توفير الوقت والجهد</h4>
                  <p className="text-[10px] text-gray-500 font-semibold">فحص ذكي للفرع والمدينة</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Workflow Guide Section */}
        <section id="workflow" className="py-20 bg-white border-t border-b border-gray-150">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-2xl sm:text-3.5xl font-extrabold text-[#004b23]">نظام المساعد الذكي لتنسيق المواعيد</h2>
              <p className="text-gray-500 text-xs sm:text-sm mt-3 font-semibold">
                قمنا بتبسيط آلية فحص وحجز المواعيد في مدرسة دلة إلى ٣ خطوات مريحة للغاية وذكية
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 1 Visual Card */}
              <div className="bg-slate-50/75 rounded-2xl p-8 border border-gray-100 relative overflow-hidden group hover:border-[#004b23]/30 hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 bg-[#004b23] text-white font-extrabold text-lg px-5 py-2.5 rounded-bl-2xl">١</div>
                <div className="bg-[#004b23]/10 w-14 h-14 rounded-2xl flex items-center justify-center text-[#004b23] mb-6 mt-4">
                  <Car className="w-7 h-7 text-[#004b23]" />
                </div>
                <h3 className="font-extrabold text-xl text-gray-900 mb-3">تحديد البرنامج التدريبي</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                  اختر المستوى المناسب مابين مبتدئ (برنامج كامل 30 ساعة) أو متقدم، أو جلسة تقييم مباشرة لتحديد ساعات التدريب.
                </p>
              </div>

              {/* Step 2 Visual Card */}
              <div className="bg-slate-50/75 rounded-2xl p-8 border border-gray-100 relative overflow-hidden group hover:border-[#004b23]/30 hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 bg-[#004b23] text-white font-extrabold text-lg px-5 py-2.5 rounded-bl-2xl">٢</div>
                <div className="bg-[#004b23]/10 w-14 h-14 rounded-2xl flex items-center justify-center text-[#004b23] mb-6 mt-4">
                  <User className="w-7 h-7 text-[#004b23]" />
                </div>
                <h3 className="font-extrabold text-xl text-gray-900 mb-3">اختيار جنس المدرب</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                  حرية الاختيار التامة والخصوصية الكاملة، نتيح التنسيق الفوري مع مدربين مؤهلين للرجال أو مدربات محترفات للسيدات.
                </p>
              </div>

              {/* Step 3 Visual Card */}
              <div className="bg-slate-50/75 rounded-2xl p-8 border border-gray-100 relative overflow-hidden group hover:border-[#004b23]/30 hover:bg-white hover:shadow-lg transition-all duration-300">
                <div className="absolute top-0 right-0 bg-[#004b23] text-white font-extrabold text-lg px-5 py-2.5 rounded-bl-2xl">٣</div>
                <div className="bg-[#004b23]/10 w-14 h-14 rounded-2xl flex items-center justify-center text-[#004b23] mb-6 mt-4">
                  <MapPin className="w-7 h-7 text-[#004b23]" />
                </div>
                <h3 className="font-extrabold text-xl text-gray-900 mb-3">تحديد المدينة وموقع الفرع</h3>
                <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-medium">
                  حدد مدينتك من قائمة تغطي كافة فروع دله بالمملكة لنقوم بالبحث المباشر وعرض المواعيد الشاغرة والقابلة للحجز الفوري.
                </p>
              </div>
            </div>
            
            <div className="mt-14 text-center">
              <button
                onClick={handleStart}
                className="bg-[#004b23] text-white hover:bg-neutral-900 shadow-md hover:shadow-lg font-bold text-sm py-4 px-10 rounded-xl transition duration-200 cursor-pointer"
              >
                جرب محاكاة الموعد الآن وافحص فروع مدينتك
              </button>
            </div>
          </div>
        </section>

        {/* Licenses Grid Section as requested */}
        <section id="licenses-section" className="py-20 bg-white border-b border-gray-150">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Header with right-aligned titles and left-aligned navigation arrows just like the screenshot */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6 text-right">
              <div>
                <span className="text-[#004b23] text-sm font-bold block mb-1">اختر نوع الرخصة</span>
                <h2 className="text-2xl sm:text-3.5xl font-extrabold text-[#1a1a1a] tracking-tight" id="licenses-main-heading">
                  خطوة واحدة تفصلك عن رخصة قيادتك
                </h2>
                <p className="text-gray-500 text-xs sm:text-sm mt-2 font-medium">
                  اختر نوع الرخصة التي تناسبك، وسنوجهك بكل احترافية واهتمام
                </p>
              </div>
              
              {/* Modern grey slider outline arrows from Dallah website screenshot */}
              <div className="flex items-center gap-3">
                <button 
                  onClick={scrollRight}
                  aria-label="السابق"
                  className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-[#004b23] hover:border-[#004b23] hover:shadow-sm transition-all cursor-pointer active:scale-95"
                >
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button 
                  onClick={scrollLeft}
                  aria-label="التالي"
                  className="w-11 h-11 rounded-full border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-[#004b23] hover:border-[#004b23] hover:shadow-sm transition-all cursor-pointer active:scale-95"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Slider Ribbon: horizontal scrollable layout, hiding scrollbar and snapping cards */}
            <div 
              ref={sliderRef}
              className="flex flex-row overflow-x-auto gap-6 sm:gap-8 pb-6 justify-start scroll-smooth no-scrollbar snap-x snap-mandatory"
            >
              {LICENSE_PROGRAMS.map((program, idx) => (
                <div
                  key={idx}
                  onClick={handleStart}
                  className="cursor-pointer group bg-white border border-gray-100 rounded-[22px] p-4 shadow-[0_2px_10px_rgba(0,0,0,0.01)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.05)] hover:border-emerald-600/5 transition-all duration-300 flex flex-col gap-4 w-[280px] sm:w-[320px] flex-shrink-0 snap-start"
                  id={`license-card-${idx}`}
                >
                  {/* Top Part: Image with identical dimensions and smooth soft rounded corners */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-gray-50 border border-gray-100/40">
                    <img
                      src={program.image}
                      alt={program.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-103 rounded-[16px]"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Bottom Part: Clean White Space (Name aligned Right in black, Small Green Arrow aligned Left pointing left) */}
                  <div className="flex items-center justify-between text-right px-1 pb-1">
                    {/* Aligned Right: Program Title in elegant Cairo Bold Black */}
                    <h3 className="font-bold text-base sm:text-lg text-black transition-colors group-hover:text-[#004b23]">
                      {program.title}
                    </h3>
                    
                    {/* Aligned Left: Small Green Arrow (#004b23) pointing Left (←) with translation on card hover */}
                    <div className="text-[#004b23] flex items-center justify-center transition-transform duration-300 group-hover:-translate-x-1.5">
                      <ArrowLeft className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features / Why Choose Us Section */}
        <section id="features" className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div>
                <span className="text-[#004b23] font-bold text-xs tracking-wider uppercase bg-green-100 px-4 py-2 rounded-full border border-[#004b23]/10">مميزات المنصة</span>
                <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mt-6 leading-tight">
                  عناء البحث والتنقل انتهى. نسهل لك حجز مواعيد دلة مجاناً وبكل احترافية.
                </h2>
                <p className="text-gray-650 mt-5 text-xs sm:text-sm md:text-base leading-relaxed font-semibold">
                  تأسست هذه المنصة التقنية كمبادرة مستقلة لخدمة قائدي وقائدات المركبات الجدد وتوعيتهم بالبرامج والخيارات المطروحة لدى مدرسة دلة، بمساعدة ذكية ترشدك لتفادي طوابير الانتظار ومعرفة الشواغر فوراً.
                </p>

                <div className="mt-10 space-y-5">
                  <div className="bg-white p-5 rounded-xl flex items-start gap-3 border border-gray-150 shadow-xs">
                    <div className="bg-[#fdb813]/20 text-[#a37500] p-1.5 rounded-full mt-1">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm sm:text-base text-gray-900">البحث التلقائي الذكي</h4>
                      <p className="text-xs text-gray-550 mt-1 font-semibold">يقوم النظام بفرز المواعيد والتواريخ المتاحة استناداً لخياراتك ليوفر عليك ساعات من البحث اليدوي.</p>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-xl flex items-start gap-3 border border-gray-150 shadow-xs">
                    <div className="bg-[#fdb813]/20 text-[#a37500] p-1.5 rounded-full mt-1">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm sm:text-base text-gray-900">دعم متكامل ومستقل لكافة فروع ومدن المملكة</h4>
                      <p className="text-xs text-gray-550 mt-1 font-semibold">نغطي كافة مناطق المملكة وشرقها وغربها من خلال تحديث دوري لقوائم الفروع والشواغر المسجلة.</p>
                    </div>
                  </div>

                  <div className="bg-white p-5 rounded-xl flex items-start gap-4 border border-gray-150 shadow-xs">
                    <div className="bg-[#fdb813]/20 text-[#a37500] p-1.5 rounded-full mt-1">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-extrabold text-sm sm:text-base text-gray-900">بوابة آمنة ومجانية بالكامل</h4>
                      <p className="text-xs text-gray-550 mt-1 font-semibold">لا نتقاضى أي رسوم إضافية مقابل التوجيه، هدفنا تسهيل إجراءاتك وتقديم الدعم الإرشادي.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Promo Visual Frame */}
              <div className="bg-gradient-to-tr from-[#004b23] to-[#122119] rounded-2xl p-8 text-white relative shadow-2xl overflow-hidden self-stretch flex flex-col justify-between min-h-[460px]">
                
                {/* Visual Glow */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-[#fdb813]/10 rounded-full blur-3xl pointer-events-none"></div>
                
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <div className="bg-white/10 px-4 py-1.5 rounded-full text-xs font-bold text-[#fdb813]">
                      إحصائيات العام الحالي (بوابة مستقلة)
                    </div>
                    <div className="text-[#fdb813] flex gap-0.5 text-sm">★ ★ ★ ★ ★</div>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-5 leading-tight">
                    انضم لـ أكثر من ٥٠,٠٠٠+ متدرب تم تنسيق موعدهم بنجاح.
                  </h3>
                  <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-6 font-medium">
                    العديد من الراغبين في رخص القيادة يواجهون صعوبة في إيجاد مواعيد قريبة ومناسبة. بمساعدتنا المستقلة، تمكنوا من معرفة المواعيد الشاغرة بذكاء والتسجيل بسهولة فائقة دون أي تعقيد.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 text-right">
                  <div>
                    <h5 className="text-lg sm:text-xl font-black text-[#fdb813]">٢٩+</h5>
                    <p className="text-xs text-gray-400 font-bold">مدينة مغطاة</p>
                  </div>
                  <div>
                    <h5 className="text-lg sm:text-xl font-black text-[#fdb813]">٩٨٪</h5>
                    <p className="text-xs text-gray-400 font-bold font-sans">نسبة الرضا</p>
                  </div>
                  <div>
                    <h5 className="text-lg sm:text-xl font-black text-[#fdb813]">١٠٠٪</h5>
                    <p className="text-xs text-gray-450 font-bold">أمنة ومستقلة</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* The Simulation & Appointment Coordination modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 overflow-y-auto" id="coordination-system-modal">
            
            {/* Modal Backdrop with fade in */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              id="modal-backdrop"
            />
            
            {/* Modal Box */}
            <div className="flex min-h-screen items-center justify-center p-4">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden relative z-10"
                id="modal-content"
              >
                
                {/* Modal Header */}
                <div className="bg-[#004b23] text-white p-5 flex justify-between items-center relative gap-2">
                  <div className="flex items-center gap-3">
                    <div className="bg-white/10 p-2 rounded-xl text-[#fdb813]">
                      <Car className="w-5 h-5 text-[#fdb813]" />
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base tracking-wide">منسق مواعيد دلة المستقل</h3>
                      <p className="text-[10px] text-gray-300 font-bold">نظام فحص الشواغر الفوري بالمناطق</p>
                    </div>
                  </div>
                  
                  {/* Close button */}
                  <button 
                    onClick={closeModal}
                    className="p-1 rounded-full text-white/85 hover:text-white hover:bg-white/10 transition-colors"
                    aria-label="إغلاق النافذة"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Progress Indicators (except on loader and result screens) */}
                {currentStep <= 3 && (
                  <div className="bg-slate-50 border-b border-gray-100 px-6 py-3 flex justify-between items-center gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${currentStep >= 1 ? 'bg-[#004b23] text-white' : 'bg-gray-200 text-gray-500'}`}>١</span>
                      <span className="text-xs font-bold text-gray-600">برنامج التدريب</span>
                    </div>
                    <div className="flex-grow h-[1px] bg-gray-200 mx-2"></div>
                    <div className="flex items-center gap-1.5">
                      <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${currentStep >= 2 ? 'bg-[#004b23] text-white' : 'bg-gray-200 text-gray-500'}`}>٢</span>
                      <span className="text-xs font-bold text-gray-600">الجنس</span>
                    </div>
                    <div className="flex-grow h-[1px] bg-gray-200 mx-2"></div>
                    <div className="flex items-center gap-1.5">
                      <span className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${currentStep >= 3 ? 'bg-[#004b23] text-white' : 'bg-gray-200 text-gray-500'}`}>٣</span>
                      <span className="text-xs font-bold text-gray-600">المدينة</span>
                    </div>
                  </div>
                )}

                {/* Modal Body Container with animated transition */}
                <div className="p-6">
                  <AnimatePresence mode="wait">
                    
                    {/* STEP 1: TRAINING TYPE */}
                    {currentStep === 1 && (
                      <motion.div
                        key="step1"
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 15 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="text-right">
                          <h4 className="font-extrabold text-base text-gray-900">الخطوة ١: ما هو نوع البرنامج التدريبي المطلوب؟</h4>
                          <p className="text-xs text-gray-500 mt-1">يرجى تحديد رغبتك ونوع مستوى مهارات القيادة الحالية</p>
                        </div>

                        <div className="grid grid-cols-1 gap-3.5 pt-2">
                          <button
                            onClick={() => handleSelectTrainingType("مبتدئ (برنامج كامل - ٣٠ ساعة)")}
                            className="bg-white hover:bg-slate-50 hover:border-[#004b23] border border-gray-200 rounded-xl p-4 text-right transition-all group duration-250 flex items-center gap-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#004b23]"
                          >
                            <div className="bg-[#004b23]/5 group-hover:bg-[#004b23] group-hover:text-white p-3 rounded-lg text-[#004b23] transition-all">
                              <Car className="w-5 h-5" />
                            </div>
                            <div className="flex-grow">
                              <h5 className="font-extrabold text-sm text-gray-900">برنامج تدريب للمبتدئين</h5>
                              <p className="text-xs text-gray-500 mt-0.5">برنامج شامل مكثف مدته ٣٠ ساعة لمن ليست لديه أي خبرة مسبقة.</p>
                            </div>
                            <ChevronLeft className="w-4 h-4 text-gray-400 group-hover:text-[#004b23] transition-transform group-hover:-translate-x-1" />
                          </button>

                          <button
                            onClick={() => handleSelectTrainingType("متقدم (برنامج تكميلي - ١٥ ساعة)")}
                            className="bg-white hover:bg-slate-50 hover:border-[#004b23] border border-gray-200 rounded-xl p-4 text-right transition-all group duration-250 flex items-center gap-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#004b23]"
                          >
                            <div className="bg-[#004b23]/5 group-hover:bg-[#004b23] group-hover:text-white p-3 rounded-lg text-[#004b23] transition-all">
                              <Award className="w-5 h-5" />
                            </div>
                            <div className="flex-grow">
                              <h5 className="font-extrabold text-sm text-[#1a1a1a]">برنامج تدريب متقدم</h5>
                              <p className="text-xs text-gray-500 mt-0.5">لمن يمتلك مبادىء القيادة ويرغب في تحسين مهارات المرور والميكانيكا.</p>
                            </div>
                            <ChevronLeft className="w-4 h-4 text-gray-400 group-hover:text-[#004b23] transition-transform group-hover:-translate-x-1" />
                          </button>

                          <button
                            onClick={() => handleSelectTrainingType("تحديد مستوى (جلسة تقييم)")}
                            className="bg-white hover:bg-slate-50 hover:border-[#004b23] border border-gray-200 rounded-xl p-4 text-right transition-all group duration-250 flex items-center gap-4 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#004b23]"
                          >
                            <div className="bg-[#004b23]/5 group-hover:bg-[#004b23] group-hover:text-white p-3 rounded-lg text-[#004b23] transition-all">
                              <Compass className="w-5 h-5" />
                            </div>
                            <div className="flex-grow">
                              <h5 className="font-extrabold text-sm text-[#1a1a1a]">جلسة تحديد مستوى وتقييم</h5>
                              <p className="text-xs text-gray-500 mt-0.5">جلسة تحديد مستوى لتشخيص المهارة وتعيين عدد الساعات المطلوبة رسمياً.</p>
                            </div>
                            <ChevronLeft className="w-4 h-4 text-gray-400 group-hover:text-[#004b23] transition-transform group-hover:-translate-x-1" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2: GENDER OF INSTRUCTOR */}
                    {currentStep === 2 && (
                      <motion.div
                        key="step2"
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 15 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="flex justify-between items-center">
                          <div className="text-right">
                            <h4 className="font-extrabold text-base text-gray-900">الخطوة ٢: جنس مدرب التدريب المطلوب؟</h4>
                            <p className="text-xs text-gray-500 mt-1">تحديد الخصوصية لتدريب الرجال أو النساء بمدارس دلة</p>
                          </div>
                          
                          <button 
                            onClick={() => setCurrentStep(1)}
                            className="text-gray-400 hover:text-gray-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <span>رجوع</span>
                            <ArrowLeft className="w-3.5 h-3.5 transform rotate-180" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          {/* Male trainer */}
                          <button
                            onClick={() => handleSelectGender("مدرب للرجال")}
                            className="bg-white hover:bg-slate-50 hover:border-[#004b23] border border-gray-200 rounded-xl p-6 text-center transition-all group duration-250 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#004b23] flex flex-col items-center justify-center gap-3"
                          >
                            <div className="bg-blue-50 group-hover:bg-[#004b23] group-hover:text-white w-14 h-14 rounded-full flex items-center justify-center text-blue-600 transition-all shadow-sm">
                              <User className="w-7 h-7" />
                            </div>
                            <div>
                              <h5 className="font-extrabold text-[#1a1a1a] text-sm">كادر مدربين (رجال)</h5>
                              <p className="text-xs text-gray-500 mt-1">مخصص للمتدربين الرجال</p>
                            </div>
                          </button>

                          {/* Female Trainer */}
                          <button
                            onClick={() => handleSelectGender("مدربة للنساء")}
                            className="bg-white hover:bg-slate-50 hover:border-[#004b23] border border-gray-200 rounded-xl p-6 text-center transition-all group duration-250 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#004b23] flex flex-col items-center justify-center gap-3"
                          >
                            <div className="bg-pink-50 group-hover:bg-[#004b23] group-hover:text-white w-14 h-14 rounded-full flex items-center justify-center text-pink-600 transition-all shadow-sm">
                              <User className="w-7 h-7" />
                            </div>
                            <div>
                              <h5 className="font-extrabold text-[#1a1a1a] text-sm">كادر مدربات (نساء)</h5>
                              <p className="text-xs text-gray-500 mt-1">مخصص للمتدربات النساء</p>
                            </div>
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: CITY SELECTION WITH SEARCH FILTER */}
                    {currentStep === 3 && (
                      <motion.div
                        key="step3"
                        initial={{ opacity: 0, x: -15 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 15 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="flex justify-between items-center">
                          <div className="text-right">
                            <h4 className="font-extrabold text-base text-gray-900">الخطوة ٣: حدد مدينة التدريب المطلوبة؟</h4>
                            <p className="text-xs text-gray-500 mt-1">البحث متاح لجميع مناطق الفروع الرئيسية والفرعية بالسعودية</p>
                          </div>
                          
                          <button 
                            onClick={() => setCurrentStep(2)}
                            className="text-gray-400 hover:text-gray-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                          >
                            <span>رجوع</span>
                            <ArrowLeft className="w-3.5 h-3.5 transform rotate-180" />
                          </button>
                        </div>

                        {/* Search Input Box */}
                        <div className="relative pt-1">
                          <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-gray-400 pt-1">
                            <Search className="w-4 h-4" />
                          </div>
                          <input 
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="ابحث عن المدينة (مثال: الرياض، جدة، أبها...)"
                            className="w-full pr-10 pl-4 py-3 bg-slate-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[#004b23] focus:bg-white transition-all text-right"
                            autoFocus
                          />
                          {searchQuery && (
                            <button
                              onClick={() => setSearchQuery("")}
                              className="absolute inset-y-0 left-0 pl-3 flex items-center text-xs text-amber-600 hover:text-amber-800 font-bold pt-1 cursor-pointer"
                            >
                              إزالة الحقل
                            </button>
                          )}
                        </div>

                        {/* Cities grid scrolling box */}
                        <div className="max-h-56 overflow-y-auto border border-gray-100 rounded-xl bg-slate-50/50 p-2 space-y-1.5 scrollbar-thin">
                          {filteredCities.length > 0 ? (
                            filteredCities.map((city, idx) => (
                              <button
                                key={idx}
                                onClick={() => handleSelectCity(city)}
                                className="w-full bg-white hover:bg-[#004b23] hover:text-white border border-gray-150 rounded-lg py-2.5 px-4 text-right text-xs sm:text-sm font-bold transition-all duration-150 flex items-center justify-between group cursor-pointer"
                              >
                                <span className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4 text-[#fdb813] group-hover:text-white" />
                                  <span>{city}</span>
                                </span>
                                <span className="text-[10px] bg-slate-100 group-hover:bg-white/20 text-gray-500 group-hover:text-white px-2 py-0.5 rounded">
                                  دلة {city}
                                </span>
                              </button>
                            ))
                          ) : (
                            <div className="text-center py-8 text-xs text-gray-400">
                              عذراً، لم يتم العثور على مدينة مطابقة لبحثك.
                            </div>
                          )}
                        </div>

                        <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-right flex items-start gap-2 text-[11px] text-amber-850">
                          <Info className="w-4 h-4 text-amber-700 mt-0.5 flex-shrink-0" />
                          <p>
                            ملاحظة: إذا تعذر إيجاد مدينتك، نوصيك بتحديد أقرب مدينة كبرى لك في القائمة لإجراء فحص مواعيد الإسناد بنجاح.
                          </p>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 4: LOADER FOR 3 SECONDS */}
                    {currentStep === 4 && isLoading && (
                      <motion.div
                        key="step4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="text-center py-10 space-y-6 flex flex-col items-center justify-center"
                      >
                        {/* Elegant Circular Steering wheel rotating animation speed linked */}
                        <div className="relative">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                            className="relative z-10"
                          >
                            <svg className="w-20 h-20" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <circle cx="50" cy="50" r="42" stroke="#004b23" strokeWidth="8" fill="none" />
                              <circle cx="50" cy="50" r="37" stroke="#fdb813" strokeWidth="2" strokeDasharray="5 3" fill="none" />
                              <circle cx="50" cy="50" r="14" fill="#004b23" stroke="#fdb813" strokeWidth="2" />
                              <circle cx="50" cy="50" r="6" fill="#fdb813" />
                              <path d="M16 50H36" stroke="#004b23" strokeWidth="6" strokeLinecap="round" />
                              <path d="M16 50H36" stroke="#fdb813" strokeWidth="2" strokeLinecap="round" />
                              <path d="M64 50H84" stroke="#004b23" strokeWidth="6" strokeLinecap="round" />
                              <path d="M64 50H84" stroke="#fdb813" strokeWidth="2" strokeLinecap="round" />
                              <path d="M50 64V84" stroke="#004b23" strokeWidth="6" strokeLinecap="round" />
                              <path d="M50 64V84" stroke="#fdb813" strokeWidth="2" strokeLinecap="round" />
                            </svg>
                          </motion.div>
                          <div className="absolute -inset-2 bg-[#004b23]/10 rounded-full blur-xl"></div>
                        </div>

                        <div>
                          <h4 className="font-extrabold text-sm text-[#004b23]">
                            جاري فحص توافر المواعيد في فروع دلة بمدينة {selectedCity}...
                          </h4>
                          <p className="text-xs text-gray-500 mt-2">
                            نقوم الآن بالتحقق من جداول المدربين والمدربات المعتمدين والمقاعد الشاغرة
                          </p>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full max-w-xs bg-slate-100 rounded-full h-2.5 overflow-hidden border border-gray-200">
                          <div 
                            className="bg-[#fdb813] h-full rounded-full transition-all duration-150"
                            style={{ width: `${loadingProgress}%` }}
                          />
                        </div>

                        <span className="text-xs font-mono font-bold text-gray-400">
                          {loadingProgress}% تم فحص الخوادم المحلية
                        </span>
                      </motion.div>
                    )}

                    {/* STEP 5: FINAL EMBED (SUCCESS SCREEN) */}
                    {currentStep === 4 && !isLoading && showResult && (
                      <motion.div
                        key="step5"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                        className="space-y-6"
                      >
                        {/* Giant Success Alert Badge */}
                        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 text-right flex items-start gap-3">
                          <div className="bg-emerald-600 text-white rounded-full p-1.5 mt-0.5 flex-shrink-0 animate-bounce">
                            <CheckCircle className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="font-extrabold text-base text-emerald-800">
                              تم العثور على مواعيد متاحة! يمكنك إكمال التسجيل أدناه
                            </h4>
                            <p className="text-xs text-emerald-700/90 mt-1 leading-relaxed">
                              تم العثور على شواغر فورية تناسب برنامج ({trainingType}) لـ ({gender}) بمدارس دلة لتعليم القيادة بفرع <strong>{selectedCity}</strong> للأسابيع القادمة.
                            </p>
                          </div>
                        </div>

                        {/* The Embed Empty Iframe Section placeholder but styled gorgeously */}
                        <div className="space-y-2">
                          <label className="block text-xs font-bold text-gray-500 text-right">
                            بوابة ربط التنسيق المؤمنة (قاعدة بيانات تدريب القيادة)
                          </label>
                          
                          <div className="border-2 border-dashed border-gray-200 bg-slate-50 rounded-xl p-0.5 relative group overflow-hidden">
                            {/* Empty iframe as requested. It is rendered with zero background styling or custom size */}
                            <iframe 
                              src="about:blank"
                              title="بوابة حجز مواعيد دلة - مستقلة"
                              className="w-full h-80 bg-white rounded-lg block overflow-hidden border-0 shadow-inner"
                              id="dallah-coordination-iframe"
                            />

                            {/* Secure Layout Mask on top of iframe (Simulates database form with fields which will be bound with Firebase later) */}
                            <div className="absolute inset-0 pointer-events-auto bg-white/95 flex flex-col justify-between p-5 text-right">
                              
                              {/* Inside Iframe Header simulation */}
                              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                                <div className="flex items-center gap-1.5">
                                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                                  <span className="text-[11px] font-bold text-gray-600">متصل الآن بقاعدة بيانات بوابة التنسيق المستقلة</span>
                                </div>
                                <span className="text-[10px] bg-slate-100 text-gray-400 px-2 py-0.5 rounded font-mono">DALLAH_GATE_SECURE</span>
                              </div>

                              {/* Form Fields inside iframe space */}
                              <div className="space-y-3.5 my-4">
                                <p className="text-xs text-gray-500 font-medium">
                                  الرجاء إدخال بياناتك الأولية لربط الموعد وتصديره وحفظه في سجلات الفرز لمدينة <strong className="text-dallah-green">{selectedCity}</strong>:
                                </p>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <div>
                                    <label className="block text-[10px] font-bold text-gray-600 mb-1">الاسم الكامل للمتدرب/ة</label>
                                    <input 
                                      type="text" 
                                      placeholder="الاسم ثلاثي"
                                      className="w-full text-xs p-2.5 border border-gray-200 rounded bg-slate-50 text-right font-medium"
                                      disabled
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-[10px] font-bold text-gray-600 mb-1">رقم الهوية الوطنية أو الإقامة</label>
                                    <input 
                                      type="text" 
                                      placeholder="10XXXXXXXX"
                                      className="w-full text-xs p-2.5 border border-gray-200 rounded bg-slate-50 text-right font-mono"
                                      disabled
                                    />
                                  </div>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <div>
                                    <label className="block text-[10px] font-bold text-gray-600 mb-1">رقم الجوال الفعال لتسلم رسالة الموعد</label>
                                    <input 
                                      type="text" 
                                      placeholder="05XXXXXXXX"
                                      className="w-full text-xs p-2.5 border border-gray-200 rounded bg-slate-50 text-right font-mono"
                                      disabled
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-[10px] font-bold text-gray-600 mb-1">تاريخ التدريب المفضل تقريباً</label>
                                    <input 
                                      type="text" 
                                      placeholder="مثال: يفضل الفترة الصباحية خلال اسبوعين"
                                      className="w-full text-xs p-2.5 border border-gray-200 rounded bg-slate-50 text-right"
                                      disabled
                                    />
                                  </div>
                                </div>
                              </div>

                              {/* Simulation Notice */}
                              <div className="bg-slate-50 border border-gray-200 rounded p-3 text-center">
                                <p className="text-[11px] text-gray-500 font-bold">
                                  ⚠️ سيتم تفعيل وإتاحة الحقول الحية وجداول المواعيد عند ربط قاعدة بيانات Firebase لاحقاً
                                </p>
                                <p className="text-[10px] text-gray-400 mt-1">
                                  مستوى الحجز المحدد حالياً: {trainingType} - {gender} - مدينة {selectedCity}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Back-up Orange button */}
                        <div className="space-y-4 pt-1">
                          <button
                            id="backup-orange-booking-btn"
                            onClick={() => setShowDirectBookingAlert(true)}
                            className="w-full bg-[#f34e12] hover:bg-neutral-900 text-white font-extrabold text-sm py-4 px-6 rounded-xl shadow-lg transition duration-200 flex items-center justify-center gap-2 cursor-pointer border border-[#f34e12]/20 text-center"
                          >
                            <span>إذا واجهت مشكلة في العرض، انقر هنا للحجز المباشر</span>
                            <ChevronLeft className="w-5 h-5 text-white" />
                          </button>

                          {/* Fallback info */}
                          <AnimatePresence>
                            {showDirectBookingAlert && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-orange-50 border border-orange-200 rounded-xl p-4 text-xs text-orange-900 leading-relaxed space-y-2 mt-2"
                              >
                                <p className="font-extrabold">📌 الحجز المباشر الاحتياطي والمجاني الفوري:</p>
                                <p>
                                  إذا تعثر تحميل النظام المرتبط بقاعدة البيانات للمدينة الخاصة بك، يمكنك وبكل بساطة مراجعة الفرع الأقرب لـ <strong>{selectedCity}</strong> مباشرة وصحبة معك بطاقة الهوية ورقم فحص الموعد الحالي: <code className="bg-orange-100 px-1 py-0.5 rounded font-bold font-mono">DLL-{selectedCity ? selectedCity.codePointAt(0) : 'DDC'}-2026</code>. 
                                </p>
                                <p className="text-[11px] text-gray-500">
                                  سوف يسهل هذا الرمز تسريع إمضاء قبول وتنسيق الحصص الدراسية وتعديلها لدى موظفي دلة.
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>

                        <div className="flex justify-between items-center pt-2">
                          <button
                            onClick={() => {
                              setShowDirectBookingAlert(false);
                              setCurrentStep(3);
                            }}
                            className="bg-gray-100 hover:bg-gray-200 font-bold text-xs py-2.5 px-5 rounded-lg text-gray-600 transition duration-150"
                          >
                            تعديل خيارات المدينة والمستوى
                          </button>
                          
                          <button
                            onClick={closeModal}
                            className="bg-dallah-green text-white font-bold text-xs py-2.5 px-5 rounded-lg hover:bg-neutral-900 transition duration-150"
                          >
                            إغلاق النافذة والعودة للرئيسية
                          </button>
                        </div>

                      </motion.div>
                    )}

                  </AnimatePresence>
                </div>

              </motion.div>
            </div>

          </div>
        )}
      </AnimatePresence>

      {/* Trust Badges / Verification Row */}
      <section id="trust-badges-row" className="bg-white border-t border-b border-gray-155 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="p-4">
              <span className="text-3xl font-extrabold text-dallah-green block">١٠٠٪</span>
              <span className="text-xs font-bold text-gray-600 block mt-2">منصة وطنية حرة ومستقلة</span>
              <p className="text-[11px] text-gray-500 mt-1 max-w-xs mx-auto">تهدف لإرشاد المتدربين بالمملكة ومساعدتهم لتسجيل وحجز المواعيد</p>
            </div>
            
            <div className="border-y sm:border-y-0 sm:border-x border-gray-100 p-4">
              <span className="text-3xl font-extrabold text-dallah-green block">محاكاة فورية</span>
              <span className="text-xs font-bold text-gray-600 block mt-2">سيرفرات كفاءة سريعة</span>
              <p className="text-[11px] text-gray-500 mt-1 max-w-xs mx-auto text-center">فحص آلي مباشر لتواجد المقاعد المتاحة بالمدن والقرى دون طوابير</p>
            </div>

            <div className="p-4">
              <span className="text-3xl font-extrabold text-dallah-green block">توعية القيادة</span>
              <span className="text-xs font-bold text-gray-600 block mt-2">إرشادات السلامة المرورية</span>
              <p className="text-[11px] text-gray-500 mt-1 max-w-xs mx-auto">مرفقات تفصيلية عن اختبارات الإشارات والامتحان النظري والعملي</p>
            </div>
          </div>
        </div>
      </section>

      {/* Brief educational resource section to increase professional density and UI premium feel */}
      <section id="education-section" className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#1a1a1a]">الأسئلة الشائعة والمعلومات الإرشادية</h3>
            <p className="text-gray-500 text-xs sm:text-sm mt-1.5">أجوبتنا لتوضيح طبيعة عمل هذه البوابة للمستفيدين الجدد</p>
          </div>

          <div className="space-y-4">
            <div className="bg-slate-50 p-5 rounded-xl border border-gray-100">
              <h4 className="font-extrabold text-sm sm:text-base text-gray-900">هل هذه البوابة تابعة مباشرة لإدارة مدرسة دلة الرسمية؟</h4>
              <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed">
                لا. بوابة دلة لتنسيق التدريب هي <strong>مبادرة تقنية مستقلة</strong> ولا نتبع لمدرسة دلة الرسمية أو أي جهة حكومية. هذه البوابة تخدم المستخدمين بشكل وسيط لتفسير خطوات التقديم ومحاكاة البحث عن أسرع المواعيد المتاحة بمدن المملكة لإرشادك وتوفير وقت مراجعتك.
              </p>
            </div>

            <div className="bg-slate-50 p-5 rounded-xl border border-gray-100">
              <h4 className="font-extrabold text-sm sm:text-base text-gray-900">ما هي المستندات المطلوبة للتقديم عند الذهاب لموعد مدرسة دلة؟</h4>
              <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed">
                ستحتاج عادة إلى: الهوية الوطنية الأصلية وصورة منها (أو الإقامة للوافدين)، عدد 4 صور شخصية حديثة مقاس 4*6، تقرير فحص طبي معتمد للرخصة في نظام إفادة، وسداد الرسوم الرسمية المقررة بحسب الساعات المطلوبة.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prominent Legal Disclaimer Footer as specified (Google Safety Compliance) */}
      <footer id="disclaimer-section" className="bg-[#122119] text-gray-300 py-12 px-4 sm:px-6 lg:px-8 border-t-4 border-dallah-gold">
        <div className="max-w-5xl mx-auto space-y-8">
          
          {/* Main Legal Disclaimer block with heavy alert background */}
          <div className="bg-amber-950/40 border border-amber-600/30 p-6 sm:p-8 rounded-xl text-right space-y-4">
            <div className="flex items-center gap-3 text-dallah-gold">
              <ShieldAlert className="w-6 h-6 flex-shrink-0" />
              <h4 className="font-extrabold text-sm sm:text-base tracking-wide uppercase">
                إخلاء مسؤولية قاطع وحاسم - بوابة مستقلة
              </h4>
            </div>
            
            <p className="text-gray-200 text-xs sm:text-sm leading-relaxed font-bold">
              إخلاء مسؤولية قاطع: بوابة دلة لتنسيق التدريب هي منصة تقنية مستقلة ولا تتبع لمدرسة دلة الرسمية أو أي جهة حكومية أو أي إدارة عامة للمرور بالمملكة العربية السعودية. نحن نقدم خدمة وسيطة إرشادية وتنسيقية للمواعيد فقط، ولتسهيل وتنظيم المراجعة للراغبين بالتدريب مجاناً بمجهود تقني فردي.
            </p>
            
            <p className="text-gray-400 text-[11px] leading-relaxed">
              جميع الأسماء، الشعارات، والعلامات التجارية المستخدمة في هذه الصفحة هي ملك لأصحابها المعنيين بالكامل. موقع مدرسة دلة الرسمي يمكن الوصول إليه مباشرة عبر منافذ حجز المواعيد الرسمية المعتمدة لدى منصة أبشر التابعة لوزارة الداخلية. لسنا مخولين بإصدار رخص قيادة أو جباية أموال، وبوابة التسجيل والتنسيق الحالية غير ربحية تماماً وتستخدم لغايات المحاكاة والتوجيه السلس.
            </p>
          </div>

          {/* Footer Bottom Metadata and Brand */}
          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 border-t border-gray-800 gap-4 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-gray-400">© 2026 جميع الحقوق محفوظة لـ</span>
              <span className="font-bold text-dallah-gold">بوابة دلة لتنسيق التدريب (مستقلة)</span>
            </div>
            
            <div className="flex gap-4 text-gray-400">
              <a href="#workflow" className="hover:text-white transition">الخطوات الثلاث</a>
              <span>•</span>
              <a href="#features" className="hover:text-white transition">مميزاتنا المساعدة</a>
              <span>•</span>
              <a href="#disclaimer-section" className="hover:text-white transition">سياسة الخصوصية القانونية</a>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
