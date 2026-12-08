
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUpLeft,
  BookOpen,
  Coffee,
  GraduationCap,
  Heart,
  Moon,
  Rocket,
  Share2,
  Sparkles,
  Stars,
  Sun,
  Trophy,
  X,
} from "lucide-react";

function LTR({ children }: { children: React.ReactNode }) {
  return (
    <span dir="ltr" className="ltr-text">
      {children}
    </span>
  );
}

const experiences = [
  {
    icon: Moon,
    title: "شب‌های بی‌پایان",
    description: "ساعت سه صبح است و هنوز یک فصل دیگر باقی مانده. تو می‌توانی!",
    number: "01",
  },
  {
    icon: Coffee,
    title: "سوختِ رویاها",
    description: "قهوه، لپ‌تاپ و هزار ایده‌ای که منتظرند به دنیا بیایند.",
    number: "02",
  },
  {
    icon: BookOpen,
    title: "مسیر یادگیری",
    description: "هر چیزی که امروز یاد می‌گیری، بخشی از آینده توست.",
    number: "03",
  },
  {
    icon: Heart,
    title: "آدم‌های ماندگار",
    description: "دوستی‌هایی که شاید از یک کلاس ساده شروع شده باشند.",
    number: "04",
  },
];

const messages = [
  "تو فقط برای گرفتن یک مدرک اینجا نیستی؛ تو اینجایی تا آینده‌ای را بسازی که هنوز وجود ندارد.",
  "اگر مسیر سخت شده، شاید چون داری به جای مهمی می‌رسی. به خودت ایمان داشته باش.",
  "هیچ شب امتحانی، هیچ شکست و هیچ نمره‌ای نمی‌تواند ارزش رؤیاهای تو را تعیین کند.",
  "جهان به آدم‌هایی نیاز دارد که هنوز از یاد گرفتن، ساختن و سؤال پرسیدن دست نکشیده‌اند.",
];

function App() {
  const [name, setName] = useState("");
  const [personalMessage, setPersonalMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const createMessage = () => {
    if (!name.trim()) {
      setPersonalMessage("اول اسمت رو وارد کن تا پیام مخصوص خودت رو بسازیم ✨");
      return;
    }

    const message = messages[Math.floor(Math.random() * messages.length)];
    setPersonalMessage(`${name.trim()} عزیز، ${message}`);
    setCopied(false);
  };

  const shareMessage = async () => {
    const text = personalMessage || "روز دانشجو مبارک! ✨";
    const shareData = {
      title: "STUDENTVERSE",
      text,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
        setCopied(true);
      }
    } catch {
      try {
        await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
        setCopied(true);
      } catch {
        setCopied(false);
      }
    }
  };

  return (
    <main>
      <div className="space-background" aria-hidden="true">
        <div className="nebula nebula-one" />
        <div className="nebula nebula-two" />
        <div className="stars stars-one" />
        <div className="stars stars-two" />
        <div className="stars stars-three" />
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
      </div>

      <nav className="navbar">
        <a href="#home" className="brand">
          <span className="brand-icon"><Stars size={19} /></span>
          <span>STUDENT<span className="brand-accent">VERSE</span></span>
        </a>
        <a href="#message" className="nav-link">
          پیام مخصوص تو <ArrowUpLeft size={15} />
        </a>
      </nav>

      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="eyebrow">
            <Sparkles size={14} />
            <span>16 آذر · روز دانشجو</span>
            <Sparkles size={14} />
          </div>

          <div className="hero-orb">
            <div className="orb-ring ring-one" />
            <div className="orb-ring ring-two" />
            <div className="orb-core">
              <GraduationCap size={57} strokeWidth={1.15} />
            </div>
            <span className="orb-star star-a">✦</span>
            <span className="orb-star star-b">✧</span>
            <span className="orb-star star-c">✦</span>
          </div>

          <h1>
            تو بخشی از
            <br />
            <span>آینده‌ای.</span>
          </h1>

          <p className="hero-description">
            برای تمام شب‌های بیداری، رؤیاهای بزرگ،
            <br className="desktop-break" />
            تلاش‌های بی‌صدا و قدم‌هایی که هنوز برنداشته‌ای.
          </p>

          <a href="#story" className="primary-button">
            ورود به جهان دانشجو
            <ArrowLeft size={17} />
          </a>

          <div className="scroll-hint">
            <span>برای کشف بیشتر اسکرول کن</span>
            <ArrowDown size={15} />
          </div>
        </motion.div>

        <div className="hero-side-note">A UNIVERSE OF POSSIBILITIES</div>
        <div className="hero-bottom-note">MADE FOR DREAMERS · 2026</div>
      </section>

      <section className="story-section section" id="story">
        <div className="section-heading">
          <span className="section-kicker">YOUR JOURNEY</span>
          <h2>
            دانشجو بودن،
            <br />
            <span>فقط درس خواندن نیست.</span>
          </h2>
          <p>
            داستان تو از جایی شروع می‌شود که تصمیم می‌گیری بیشتر بدانی،
            بیشتر بسازی و از نسخه دیروز خودت فراتر بروی.
          </p>
        </div>

        <div className="experience-grid">
          {experiences.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                className="experience-card"
                key={item.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="card-top">
                  <span>{item.number}</span>
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className="card-line" />
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="quote-section">
        <div className="quote-glow" />
        <span className="section-kicker">A LITTLE REMINDER</span>
        <div className="quote-mark">“</div>
        <h2>
          قرار نیست از همین امروز
          <br />
          همه‌چیز را بدانی؛
          <span> فقط ادامه بده.</span>
        </h2>
        <p>آینده، از همین قدم‌های کوچک ساخته می‌شود.</p>
        <div className="quote-decoration"><Sparkles size={20} /></div>
      </section>

      <section className="message-section section" id="message">
        <div className="message-card">
          <div className="message-icon"><Rocket size={27} /></div>
          <span className="section-kicker">YOUR OWN UNIVERSE</span>
          <h2>
            این پیام،
            <br />
            <span>برای توست.</span>
          </h2>
          <p className="message-intro">
            اسمت رو وارد کن و یک یادگاری کوچک از جهان STUDENTVERSE بساز.
          </p>

          <div className="name-form">
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") createMessage();
              }}
              placeholder="اسم تو چیه؟"
              maxLength={35}
              aria-label="نام شما"
            />
            <button onClick={createMessage} className="generate-button">
              ساخت پیام <Sparkles size={16} />
            </button>
          </div>

          {personalMessage && (
            <motion.div
              className="personal-result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Stars size={20} />
              <p>{personalMessage}</p>
              <button onClick={shareMessage} className="share-button">
                <Share2 size={16} />
                {copied ? "کپی شد!" : "اشتراک‌گذاری پیام"}
              </button>
            </motion.div>
          )}
        </div>
      </section>

      <footer className="footer">
        <div className="footer-brand">
          <Stars size={18} />
          STUDENTVERSE
        </div>
        <p>برای تمام کسانی که هنوز رؤیا دارند.</p>
        <div className="footer-bottom">
          <span>16 AZAR · STUDENT DAY</span>
          <span>MADE WITH <Heart size={12} /> FOR STUDENTS</span>
        </div>
      </footer>
    </main>
  );
}

export default App;
