"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";

// ---------- 1. جسيمات ذهبية متطايرة (تُولّد فقط على العميل) ----------
const FloatingParticles = ({ count = 50 }) => {
  const [particles, setParticles] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      size: number;
      duration: number;
      delay: number;
      opacity: number;
      xMovement: number;
      yMovement: number;
    }>
  >([]);

  const generatedRef = useRef(false);

  useEffect(() => {
    // نمنع التوليد على الخادم أو إذا تم التوليد مسبقاً
    if (typeof window === "undefined" || generatedRef.current) return;

    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 6 + 2,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 8,
      opacity: Math.random() * 0.6 + 0.2,
      xMovement: (Math.random() - 0.5) * 60,
      yMovement: (Math.random() - 0.5) * 60,
    }));

    setParticles(generated);
    generatedRef.current = true;
  }, [count]);

  if (particles.length === 0) return null;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            width: p.size,
            height: p.size,
            left: `${p.x}%`,
            top: `${p.y}%`,
            background: `radial-gradient(circle, #d4af37, #ffd700)`,
            boxShadow: `0 0 ${p.size * 2}px #d4af37`,
            opacity: p.opacity,
          }}
          animate={{
            x: [0, p.xMovement, 0],
            y: [0, p.yMovement, 0],
            scale: [1, 1.8, 1],
            opacity: [p.opacity, p.opacity * 1.5, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// ---------- 2. خلفية متحركة ----------
const AnimatedBackground = () => (
  <div className="absolute inset-0 overflow-hidden">
    <motion.div
      className="absolute inset-0"
      style={{
        background: "radial-gradient(ellipse at 20% 50%, #2d4b2c 0%, transparent 50%), radial-gradient(ellipse at 80% 50%, #1a1a1a 0%, #000 70%)",
      }}
      animate={{ backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"] }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
    />
    <motion.div
      className="absolute inset-0 opacity-30"
      style={{ background: "radial-gradient(circle at 50% 50%, #d4af37 0%, transparent 70%)" }}
      animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  </div>
);

// ---------- 3. قلوب متطايرة (تُولّد فقط على العميل) ----------
const HeartsExplosion = ({ onComplete }: { onComplete: () => void }) => {
  const [hearts, setHearts] = useState<
    Array<{
      id: number;
      x: number;
      y: number;
      size: number;
      rotate: number;
      delay: number;
      color: string;
    }>
  >([]);

  const generatedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined" || generatedRef.current) return;

    const generated = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * 800,
      y: (Math.random() - 0.5) * 800,
      size: Math.random() * 40 + 20,
      rotate: Math.random() * 720,
      delay: Math.random() * 0.2,
      color: ["#ff0000", "#ff3333", "#ff6666", "#ff9999", "#d4af37"][
        Math.floor(Math.random() * 5)
      ],
    }));

    setHearts(generated);
    generatedRef.current = true;

    // إلغاء المكون بعد 2 ثانية
    const timer = setTimeout(onComplete, 2000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  if (hearts.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {hearts.map((h) => (
        <motion.div
          key={h.id}
          initial={{ opacity: 1, scale: 0, x: 0, y: 0, rotate: 0 }}
          animate={{ opacity: 0, scale: 1.5, x: h.x, y: h.y, rotate: h.rotate }}
          transition={{ duration: 1.8, ease: "easeOut", delay: h.delay }}
          className="absolute top-1/2 left-1/2"
          style={{ fontSize: h.size, color: h.color, textShadow: `0 0 20px ${h.color}` }}
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};

// ---------- 4. تأثير الكتابة ----------
const Typewriter = ({ text, className }: { text: string; className?: string }) => {
  const [displayed, setDisplayed] = useState("");
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index < text.length) {
      const timeout = setTimeout(() => {
        setDisplayed((prev) => prev + text[index]);
        setIndex(index + 1);
      }, 80);
      return () => clearTimeout(timeout);
    }
  }, [index, text]);

  return <span className={className}>{displayed}</span>;
};

// ---------- 5. رتبة العقيد  ----------
const RankBadge = () => (
  <motion.div
    className="inline-flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-1.5 sm:py-2 bg-gold/10 border border-gold/30 rounded-full backdrop-blur-sm"
    initial={{ scale: 0, rotate: -180 }}
    animate={{ scale: 1, rotate: 0 }}
    transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.8 }}
  >
    <motion.span
      animate={{ rotate: 360 }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      className="text-xl sm:text-2xl"
    >
      🦅
    </motion.span>
    <motion.span
      animate={{ scale: [1, 1.3, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      className="text-xl sm:text-2xl text-gold"
    >
      ⭐
    </motion.span>
    <motion.span
      animate={{ scale: [1, 1.3, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      className="text-xl sm:text-2xl text-gold"
    >
      ⭐
    </motion.span>
    <span className="text-xl sm:text-2xl md:text-3xl font-bold text-gold animate-glow">
      عقيد
    </span>
    <motion.span
      animate={{ scale: [1, 1.3, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      className="text-xl sm:text-2xl text-gold"
    >
      ⭐
    </motion.span>
    <motion.span
      animate={{ scale: [1, 1.3, 1] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
      className="text-xl sm:text-2xl text-gold"
    >
      ⭐
    </motion.span>
    <motion.span
      animate={{ rotate: -360 }}
      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
      className="text-xl sm:text-2xl"
    >
      🦅
    </motion.span>
  </motion.div>
);

// ---------- 6. الصفحة الرئيسية ----------
export default function Home() {
  const [showHearts, setShowHearts] = useState(false);
  const [shareMessage, setShareMessage] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [confettiPieces, setConfettiPieces] = useState<
    Array<{ id: number; x: number; y: number; rotate: number; delay: number; startX: number; startY: number }>
  >([]);

  // حركة الماوس 3D
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 200, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 30 });
  const rotateX = useTransform(springY, [-300, 300], [10, -10]);
  const rotateY = useTransform(springX, [-300, 300], [-10, 10]);

  const handleCelebrate = () => {
    // توليد الكونفيتي على العميل
    const newPieces = Array.from({ length: 80 }, (_, i) => ({
      id: i,
      x: (Math.random() - 0.5) * window.innerWidth * 2,
      y: (Math.random() - 0.5) * window.innerHeight * 2,
      rotate: Math.random() * 720,
      delay: Math.random() * 0.5,
      startX: window.innerWidth / 2 + (Math.random() - 0.5) * 100,
      startY: window.innerHeight / 2 + (Math.random() - 0.5) * 100,
    }));
    setConfettiPieces(newPieces);
    setShowConfetti(true);
    setShowHearts(true);

    setTimeout(() => {
      setShowConfetti(false);
      setConfettiPieces([]);
    }, 1500);
    setTimeout(() => setShowHearts(false), 2000);
  };

  const handleShare = () => {
    setShareMessage(true);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
    }
    setTimeout(() => setShareMessage(false), 3000);
  };

  return (
    <main
      className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-4 sm:p-6"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set(e.clientX - rect.left - rect.width / 2);
        mouseY.set(e.clientY - rect.top - rect.height / 2);
      }}
    >
      <AnimatedBackground />
      <FloatingParticles count={60} />

      {showHearts && <HeartsExplosion onComplete={() => setShowHearts(false)} />}

      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-40">
          {confettiPieces.map((p) => (
            <motion.div
              key={p.id}
              initial={{
                x: p.startX,
                y: p.startY,
                opacity: 1,
                scale: 0,
                rotate: 0,
              }}
              animate={{
                x: p.x,
                y: p.y,
                opacity: 0,
                scale: 1,
                rotate: p.rotate,
              }}
              transition={{ duration: 1.5, ease: "easeOut", delay: p.delay }}
              className="absolute w-2 h-2 bg-gold rounded-sm"
              style={{ boxShadow: "0 0 10px #d4af37" }}
            />
          ))}
        </div>
      )}

      {/* شرائط ذهبية علوية */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-transparent via-gold to-transparent z-20"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
      />
      <motion.div
        className="absolute top-1 left-0 right-0 h-0.5 bg-gold/20 z-20"
        animate={{ x: ["-100%", "100%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />

      {/* الكارد الرئيسي */}
      <motion.div
        style={{ rotateX, rotateY }}
        initial={{ opacity: 0, y: 80, scale: 0.85 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 1.5,
          type: "spring",
          stiffness: 100,
          damping: 25,
          delay: 0.2,
        }}
        className="relative max-w-4xl w-full bg-black/40 backdrop-blur-3xl border border-gold/40 rounded-3xl shadow-[0_0_80px_rgba(212,175,55,0.15)] py-8 sm:py-10 md:py-12 px-6 sm:px-10 md:px-14 text-center z-10 overflow-hidden"
      >
        <div className="absolute inset-0 bg-linear-to-br from-gold/5 via-transparent to-gold/5" />
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{ background: "radial-gradient(circle at 50% 50%, #d4af37 0%, transparent 70%)" }}
          animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* زوايا ذهبية */}
        <div className="absolute -top-12 -right-12 w-32 sm:w-40 h-32 sm:h-40 border-t-2 border-r-2 border-gold/30 rounded-tr-3xl" />
        <div className="absolute -bottom-12 -left-12 w-32 sm:w-40 h-32 sm:h-40 border-b-2 border-l-2 border-gold/30 rounded-bl-3xl" />

        <div className="relative z-10">
          {/* النص العلوي */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 mb-4 sm:mb-6">
              <span className="text-3xl sm:text-4xl">🇪🇬</span>
              <p className="text-gold/80 text-xs sm:text-sm md:text-base uppercase tracking-[0.2em] sm:tracking-[0.4em] font-semibold text-center">
                جمهورية مصر العربية • وزارة الداخلية
              </p>
              <span className="text-3xl sm:text-4xl">🇪🇬</span>
            </div>
          </motion.div>

          {/* أيقونة النجمة */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.8, duration: 0.8, type: "spring", stiffness: 200 }}
            className="my-4 sm:my-5"
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.1, 0.9, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", repeatDelay: 1 }}
              className="inline-block text-6xl sm:text-7xl md:text-8xl filter drop-shadow-[0_0_30px_rgba(212,175,55,0.5)]"
            >
              🎖️
            </motion.span>
          </motion.div>

          {/* الرتبة */}
          <div className="my-3 sm:my-4">
            <RankBadge />
          </div>

          {/* الاسم */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}>
            <Typewriter
              text="محمد عبدالعزيز"
              className="text-3xl sm:text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-linear-to-r from-gold via-yellow-300 to-gold bg-size-[300%_auto] animate-glow"
            />
          </motion.div>

          {/* الفاصل الذهبي */}
          <motion.div
            className="my-6 sm:my-8 h-0.5 w-24 sm:w-32 mx-auto bg-linear-to-r from-transparent via-gold to-transparent"
            initial={{ width: 0 }}
            animate={{ width: "8rem" }}
            transition={{ delay: 1.6, duration: 1 }}
          />

          {/* نص التهنئة */}
          <motion.p
            className="text-lg sm:text-xl md:text-2xl text-gray-300 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            بمناسبة{" "}
            <span className="text-gold font-semibold animate-pulse">بقائه في السلاح</span>
            <br />
            <span className="text-sm sm:text-base md:text-lg text-gold/70">
              نحتفل بعطائه وإخلاصه لوطنه
            </span>
          </motion.p>

          {/* الأزرار */}
          <motion.div
            className="mt-8 sm:mt-10 flex flex-wrap gap-3 sm:gap-5 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.2 }}
          >
            <motion.button
              whileHover={{ scale: 1.08, boxShadow: "0 0 50px rgba(212,175,55,0.6)" }}
              whileTap={{ scale: 0.92 }}
              onClick={handleCelebrate}
              className="relative px-6 sm:px-10 py-3 sm:py-4 bg-linear-to-r from-gold to-yellow-500 text-black font-bold rounded-full text-base sm:text-lg shadow-2xl shadow-gold/30 overflow-hidden group"
            >
              <span className="relative z-10">♥ أهنئه</span>
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-yellow-400 via-gold to-yellow-400"
                animate={{ x: ["-100%", "100%"] }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.08, boxShadow: "0 0 40px rgba(212,175,55,0.3)" }}
              whileTap={{ scale: 0.92 }}
              onClick={handleShare}
              className="relative px-6 sm:px-10 py-3 sm:py-4 border-2 border-gold text-gold font-bold rounded-full text-base sm:text-lg hover:bg-gold/10 transition-all"
            >
              📢 شارك التهنئة
              {shareMessage && (
                <motion.span
                  initial={{ opacity: 0, y: -10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute -top-12 sm:-top-14 left-1/2 -translate-x-1/2 bg-gold text-black px-3 sm:px-5 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm whitespace-nowrap shadow-lg"
                >
                  ✅ تم نسخ الرابط!
                </motion.span>
              )}
            </motion.button>
          </motion.div>

          {/* تذييل */}
          <motion.div
            className="absolute bottom-3 sm:bottom-4 right-3 sm:right-6 text-gold/20 text-[10px] sm:text-xs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.8 }}
          >
            #تحيا_مصر
          </motion.div>
        </div>
      </motion.div>

      {/* شرائط سفلية */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-gold to-transparent z-20"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 2, delay: 1 }}
      />
      <motion.div
        className="absolute bottom-1 left-0 right-0 h-0.5 bg-gold/10 z-20"
        animate={{ x: ["100%", "-100%"] }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      />
    </main>
  );
}