"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { MessageCircle, MapPin, Calendar, Clock, Ticket, Target, BarChart3, Users, Rocket, ChevronUp, Menu, X } from "lucide-react";

const whatsappLink = "https://wa.me/1234567890";

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
  { label: "الرئيسية", href: "#hero" },
  { label: "عن الحدث", href: "#about" },
  { label: "لماذا الحضور", href: "#why-attend" },
  { label: "المتحدثون", href: "#speakers" }];


  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-[#0a0a0a]/95 backdrop-blur-md shadow-lg shadow-[#0094d9]/5" : "bg-transparent"}`
      }>

      <div className="mx-auto max-w-7xl px-6 py-4">
        <div className="flex items-center justify-between !w-full !h-full">
          <div className="flex items-center gap-3">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/Design-sans-titre-7-1765651426375.png?width=8000&height=8000&resize=contain"
              alt="Hotel Connect Logo"
              className="object-contain !w-[150px] !h-[60px]" />

          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) =>
            <a
              key={item.href}
              href={item.href}
              className="text-zinc-400 hover:text-[#0094d9] transition-colors text-sm font-medium">

                {item.label}
              </a>
            )}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href="#register"
              className="hidden md:inline-flex items-center gap-2 bg-gradient-to-r from-[#dcfe11] to-[#b4dc02] text-black px-6 py-2.5 rounded-full font-bold text-sm hover:from-[#ccfa04] hover:to-[#dcfe11] transition-all shadow-lg shadow-[#dcfe11]/25">

              احجز مقعدك الآن
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white">

              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen &&
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden mt-4 pb-4 border-t border-zinc-800">

            <nav className="flex flex-col gap-4 pt-4">
              {navItems.map((item) =>
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-zinc-400 hover:text-[#0094d9] transition-colors text-sm font-medium">

                  {item.label}
                </a>
            )}
              <a
              href="#register"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#dcfe11] to-[#b4dc02] text-black px-6 py-2.5 rounded-full font-bold text-sm">

                احجز مقعدك الآن
              </a>
            </nav>
          </motion.div>
        }
      </div>
    </header>);

}

function HeroSection() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[#0a0a0a]">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=2070')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-transparent to-[#0a0a0a]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0094d9]/50 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}>

          <div className="inline-flex items-center gap-2 bg-[#0094d9]/10 border border-[#0094d9]/20 rounded-full px-4 py-2 mb-8">
            <span className="h-2 w-2 rounded-full bg-[#0094d9] animate-pulse" />
            <span className="text-[#0094d9] text-sm font-medium">حدث حصري لأصحاب الفنادق</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight">
            املأ غرف فندقك عبر
            <br />
            <span className="bg-gradient-to-r from-[#0094d9] to-[#1875bb] bg-clip-text text-transparent">
              Media Buyers محترفين
            </span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto mb-10 leading-relaxed">
            التقِ بمتخصصين في الإعلانات الرقمية قادرين على جلب حجوزات حقيقية للفنادق عبر إعلانات Meta و Google
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#register"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#dcfe11] to-[#b4dc02] text-black px-8 py-4 rounded-full font-bold text-lg hover:from-[#ccfa04] hover:to-[#dcfe11] transition-all shadow-lg shadow-[#dcfe11]/25 w-full sm:w-auto justify-center">

              احجز مقعدك الآن
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-zinc-800/50 border border-zinc-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-zinc-800 transition-all w-full sm:w-auto justify-center">

              <MessageCircle size={20} />
              تواصل معنا
            </a>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-zinc-500">

          <ChevronUp size={24} className="rotate-180" />
        </motion.div>
      </div>
    </section>);

}

function AboutSection() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <span className="text-[#0094d9] text-sm font-semibold tracking-wider uppercase">عن الحدث</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">ما هو هذا الحدث؟</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative">

            <div className="aspect-video rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=2070"
                alt="Hotel Event"
                className="w-full h-full object-cover" />

            </div>
            <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#0094d9] to-[#16498c] rounded-2xl flex items-center justify-center">
              <span className="text-3xl font-black text-white">+50</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6">

            <p className="text-lg text-zinc-300 leading-relaxed">
              هذا الحدث الحصري موجّه لأصحاب ومديري الفنادق الراغبين في زيادة الحجوزات عبر الإعلانات الرقمية.
            </p>
            <p className="text-lg text-zinc-400 leading-relaxed">
              خلال هذا الحدث، ستلتقي بـ Media Buyers ذوي خبرة فعلية في مجال تسويق الفنادق وتحويل ميزانيات الإعلانات إلى حجوزات حقيقية.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-center">
                <span className="text-3xl font-bold text-[#0094d9]">20+</span>
                <p className="text-zinc-500 text-sm mt-1">Media Buyer</p>
              </div>
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-4 text-center">
                <span className="text-3xl font-bold text-[#0094d9]">100+</span>
                <p className="text-zinc-500 text-sm mt-1">فندق مشارك</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>);

}

function ProblemSection() {
  const problems = [
  { icon: "💸", text: "صرف ميزانيات إعلانية بدون عائد واضح" },
  { icon: "🚫", text: "وكالات تعد بالنتائج دون تحقيقها" },
  { icon: "🏨", text: "غرف فارغة خلال المواسم الهادئة" },
  { icon: "❌", text: "غياب استراتيجية واضحة لإعلانات Meta و Google" }];


  return (
    <section className="py-24 bg-zinc-950 relative">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <span className="text-red-400 text-sm font-semibold tracking-wider uppercase">المشكلة</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            لماذا تعاني أغلب الفنادق من ضعف الحجوزات؟
          </h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {problems.map((problem, index) =>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center hover:border-red-500/30 transition-colors group">

              <span className="text-4xl mb-4 block">{problem.icon}</span>
              <p className="text-zinc-300 group-hover:text-white transition-colors">{problem.text}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}

function SolutionSection() {
  const solutions = [
  { icon: Users, text: "لقاء Media Buyers متخصصين في حجوزات الفنادق" },
  { icon: Target, text: "التعرّف على استراتيجيات إعلانية مجرّبة" },
  { icon: BarChart3, text: "الاطلاع على دراسات حالة حقيقية" },
  { icon: Rocket, text: "بناء شراكات طويلة المدى تحقق نتائج مستمرة" }];


  return (
    <section className="py-24 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0094d9]/30 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <span className="text-[#0094d9] text-sm font-semibold tracking-wider uppercase">الحل</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">
            ربط مباشر مع Media Buyers يحققون النتائج
          </h2>
          <p className="text-zinc-400 mt-4 text-lg">من خلال هذا الحدث، ستتمكن من:</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {solutions.map((solution, index) =>
          <motion.div
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="flex items-center gap-4 bg-gradient-to-r from-zinc-900/80 to-zinc-900/40 border border-zinc-800 rounded-xl p-5 hover:border-[#0094d9]/30 transition-colors">

              <div className="h-12 w-12 rounded-xl bg-[#0094d9]/10 flex items-center justify-center flex-shrink-0">
                <solution.icon className="h-6 w-6 text-[#0094d9]" />
              </div>
              <p className="text-zinc-200 font-medium">{solution.text}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}

function WhyAttendSection() {
  const benefits = [
  { icon: Target, title: "الوصول إلى Media Buyers موثوقين", color: "from-[#0094d9] to-[#1875bb]" },
  { icon: BarChart3, title: "استراتيجيات تركّز على الحجوزات وليس المشاهدات", color: "from-[#1875bb] to-[#16498c]" },
  { icon: Users, title: "فرص Networking عالية الجودة", color: "from-[#dcfe11] to-[#ccfa04]" },
  { icon: Rocket, title: "أنظمة قابلة للتوسّع لزيادة الحجوزات باستمرار", color: "from-[#ccfa04] to-[#b4dc02]" }];


  return (
    <section id="why-attend" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#0094d9]/5 rounded-full blur-3xl" />
      
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <span className="text-[#0094d9] text-sm font-semibold tracking-wider uppercase">لماذا يجب أن تحضر؟</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">ماذا ستستفيد من هذا الحدث؟</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) =>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center hover:scale-105 transition-transform">

              <div className={`h-16 w-16 rounded-2xl bg-gradient-to-br ${benefit.color} flex items-center justify-center mx-auto mb-4`}>
                <benefit.icon className={`h-8 w-8 ${index < 2 ? 'text-white' : 'text-black'}`} />
              </div>
              <h3 className="text-white font-semibold">{benefit.title}</h3>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}

function SpeakersSection() {
  const speakers = [
  {
    name: "أحمد محمد",
    role: "Media Buyer متخصص في إعلانات الفنادق",
    hotels: "عمل مع +30 فندق",
    results: "زيادة الحجوزات بنسبة 200%",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200"
  },
  {
    name: "سارة أحمد",
    role: "خبيرة إعلانات Meta للقطاع الفندقي",
    hotels: "عملت مع +25 فندق",
    results: "تحسين ROI بنسبة 150%",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200"
  },
  {
    name: "محمد علي",
    role: "متخصص Google Ads للسياحة",
    hotels: "عمل مع +40 فندق",
    results: "خفض تكلفة الحجز 60%",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200"
  }];


  return (
    <section id="speakers" className="py-24 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16">

          <span className="text-[#0094d9] text-sm font-semibold tracking-wider uppercase">المتحدثون</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">تعرّف على Media Buyers المشاركين</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {speakers.map((speaker, index) =>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
            className="bg-zinc-900/50 border border-zinc-800 rounded-2xl p-6 text-center hover:border-[#0094d9]/30 transition-colors group">

              <div className="relative mx-auto w-24 h-24 mb-4">
                <img
                src={speaker.image}
                alt={speaker.name}
                className="w-full h-full rounded-full object-cover border-2 border-zinc-700 group-hover:border-[#0094d9] transition-colors" />

                <div className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full bg-[#dcfe11] flex items-center justify-center">
                  <span className="text-xs font-bold text-black">✓</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-1">{speaker.name}</h3>
              <p className="text-[#0094d9] text-sm mb-3">{speaker.role}</p>
              <div className="space-y-2 text-sm">
                <p className="text-zinc-400">{speaker.hotels}</p>
                <p className="text-emerald-400 font-medium">{speaker.results}</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}

function TestimonialsSection() {
  return (
    <section className="py-24 bg-zinc-950 relative">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center">

          <span className="text-[#0094d9] text-sm font-semibold tracking-wider uppercase">آراء وتجارب</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4 mb-8">موثوق من طرف أصحاب فنادق</h2>
          
          <div className="max-w-3xl mx-auto bg-gradient-to-r from-zinc-900 to-zinc-900/50 border border-zinc-800 rounded-2xl p-8 md:p-12">
            <p className="text-xl md:text-2xl text-zinc-300 italic leading-relaxed">
              "الفنادق التي حضرت فعالياتنا السابقة سجّلت ارتفاعاً ملحوظاً في عدد الحجوزات."
            </p>
            <div className="flex items-center justify-center gap-2 mt-6">
              {[1, 2, 3, 4, 5].map((star) =>
              <span key={star} className="text-[#dcfe11] text-xl">★</span>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>);

}

function EventDetailsSection() {
  const details = [
  { icon: MapPin, label: "المكان", value: "[مكان الحدث]" },
  { icon: Calendar, label: "التاريخ", value: "[تاريخ الحدث]" },
  { icon: Clock, label: "التوقيت", value: "[توقيت الحدث]" },
  { icon: Ticket, label: "عدد المقاعد", value: "محدود ومخصّص لأصحاب الفنادق فقط" }];


  return (
    <section className="py-24 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#0094d9]/30 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12">

          <span className="text-[#0094d9] text-sm font-semibold tracking-wider uppercase">تفاصيل الحدث</span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mt-4">معلومات الحضور</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {details.map((detail, index) =>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-zinc-900/50 border border-zinc-800 rounded-xl p-6 text-center">

              <detail.icon className="h-8 w-8 text-[#0094d9] mx-auto mb-3" />
              <p className="text-zinc-500 text-sm mb-1">{detail.label}</p>
              <p className="text-white font-semibold">{detail.value}</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}

function UrgencySection() {
  return (
    <section id="register" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#0094d9]/10 via-transparent to-[#0094d9]/10" />
      
      <div className="relative mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-zinc-900 to-zinc-900/50 border border-[#0094d9]/20 rounded-3xl p-8 md:p-16 text-center">

          <span className="inline-block bg-red-500/10 text-red-400 px-4 py-2 rounded-full text-sm font-semibold mb-6">
            ⚠️ عدد المقاعد محدود
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">عدد المقاعد محدود</h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-8">
            حرصاً على جودة اللقاءات والتواصل بين الفنادق و Media Buyers، عدد المقاعد محدود.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#dcfe11] to-[#b4dc02] text-black px-10 py-4 rounded-full font-bold text-lg hover:from-[#ccfa04] hover:to-[#dcfe11] transition-all shadow-lg shadow-[#dcfe11]/25">

            احجز مقعدك الآن
          </a>
        </motion.div>
      </div>
    </section>);

}

function CTASection() {
  return (
    <section className="py-24 bg-[#0a0a0a] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-800 to-transparent" />
      
      <div className="mx-auto max-w-7xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}>

          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">حوّل الإعلانات إلى حجوزات حقيقية</h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-10">
            لا تفوّت فرصة التواصل مع محترفين قادرين على ملء غرف فندقك.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#register"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#dcfe11] to-[#b4dc02] text-black px-8 py-4 rounded-full font-bold text-lg hover:from-[#ccfa04] hover:to-[#dcfe11] transition-all shadow-lg shadow-[#dcfe11]/25 w-full sm:w-auto justify-center">

              احجز مقعدك الآن
            </a>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-emerald-500 transition-all w-full sm:w-auto justify-center">

              <MessageCircle size={20} />
              تواصل عبر واتساب
            </a>
          </div>
        </motion.div>
      </div>
    </section>);

}

function Footer() {
  return (
    <footer className="py-12 bg-zinc-950 border-t border-zinc-800">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/render/image/public/document-uploads/Design-sans-titre-7-1765651426375.png?width=8000&height=8000&resize=contain"
              alt="Hotel Connect Logo"
              className="object-contain !w-[115px] !h-full !max-w-[115px]" />

          </div>

          <div className="flex items-center gap-6">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-zinc-400 hover:text-emerald-400 transition-colors">

              <MessageCircle size={20} />
              <span>واتساب</span>
            </a>
          </div>

          <p className="text-zinc-500 text-sm">© Coin Carriere – جميع الحقوق محفوظة</p>
        </div>
      </div>
    </footer>);

}

export default function Home() {
  return (
    <div dir="rtl" className="font-sans bg-[#0a0a0a] text-white antialiased">
      <Header />
      <HeroSection />
      <AboutSection />
      <ProblemSection />
      <SolutionSection />
      <WhyAttendSection />
      <SpeakersSection />
      <TestimonialsSection />
      <EventDetailsSection />
      <UrgencySection />
      <CTASection />
      <Footer />
    </div>);

}