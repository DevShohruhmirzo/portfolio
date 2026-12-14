/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'

const dict = {
  en: {
    nav: { about: 'About', skills: 'Skills', experience: 'Experience', projects: 'Projects', contact: 'Contact' },
    hero: {
      hello: "Hi, I'm",
      roles: ['Full Stack Developer', 'MERN Stack Engineer', 'Web Development Mentor'],
      intro:
        'I build fast, modern web applications from the interface to the database — and I teach others to do the same.',
      cta: 'View my work',
      cv: 'Download CV',
      talk: "Let's talk",
      available: 'Open to new opportunities',
    },
    about: {
      kicker: 'About me',
      title: 'Developer by craft, mentor by heart',
      p1: "I'm Shohruhmirzo, a Full Stack Developer from Tashkent working with React, Node.js, Express and MongoDB. I enjoy turning ideas into clean, responsive products and shipping them to production on Vercel and Render.",
      p2: 'For over three years I have taught web development at IT education centers — from kids writing their first lines of code to adults changing careers. Teaching keeps my fundamentals sharp and my explanations simple.',
      stats: ['Years of teaching', 'Students now', 'Live projects', 'Certificates'],
      location: 'Tashkent, Uzbekistan',
    },
    skills: {
      kicker: 'Skills',
      title: 'My toolkit',
      groups: { frontend: 'Frontend', backend: 'Backend', tools: 'Tools & Deploy' },
    },
    experience: {
      kicker: 'Experience',
      title: 'Where I have worked',
      current: 'Current',
      items: {
        ithouse: {
          role: 'Mentor',
          points: [
            'Teach 100+ students across three tracks: Foundation, Web Development and IT Kids.',
            'Lead students from their first HTML/CSS pages to interactive JavaScript and React apps.',
            'Tailor lessons and pace to each age group, from young children to adult beginners.',
          ],
        },
        target: {
          role: 'Web Development Mentor',
          points: [
            'Taught frontend and full-stack courses: HTML, CSS, JavaScript, React, Node.js, Express and MongoDB.',
            'Prepared course materials, assignments and practice projects.',
            'Reviewed student code, taught Git and clean-code practices, guided final projects to deployment.',
          ],
        },
        fastech: {
          role: 'Mentor',
          points: ['Taught HTML, CSS, JavaScript and frontend frameworks; prepared lesson plans and homework.'],
        },
        fanlar: {
          role: 'Mentor',
          points: ['Taught introductory web development; ran assessments and gave individual feedback.'],
        },
      },
    },
    projects: {
      kicker: 'Projects',
      title: 'Selected work',
      filters: { all: 'All', fullstack: 'Full Stack', react: 'React', html: 'HTML/CSS' },
      live: 'Live demo',
      code: 'Code',
      featured: 'Featured',
      more: 'See all repositories on GitHub',
      items: {
        mirzotest: 'Testing platform for an IT school: timed tests in 6 subjects, live teacher dashboard and Excel reports, in three languages.',
        oqtepa: 'Fast-food ordering site with menu by category, cart, favourites and JWT authentication on a Node.js REST API.',
        exam: 'Online testing platform: pick a subject, answer questions from the database and get your result instantly.',
        mern: 'Product manager with a full CRUD REST API, Joi validation and a React (Vite) frontend.',
        uzmm: 'E-commerce marketplace UI with catalogue, banners, cart and favourites powered by Redux.',
        robotics: 'Bilingual landing page for a robotics & programming school with sliders and course cards.',
        quiz: 'Interactive quiz on HTML, CSS and JavaScript with answer review, results and confetti.',
        burger: 'Responsive restaurant landing page built with pure HTML and CSS.',
      },
    },
    certs: { kicker: 'Certificates', title: 'Verified learning', verify: 'Verify' },
    contact: {
      kicker: 'Contact',
      title: "Let's build something together",
      text: 'Have a project, a job offer or just a question? Send a message — it lands straight in my Telegram and I usually reply within a day.',
      name: 'Your name',
      email: 'Email or Telegram',
      message: 'Your message',
      send: 'Send message',
      sending: 'Sending…',
      ok: 'Thank you! Your message has been delivered. I will get back to you soon.',
      err: 'Something went wrong. Please try again or write to me on Telegram.',
      required: 'Please fill in all fields.',
    },
    footer: { rights: 'All rights reserved.', built: 'Designed & built by Shohruhmirzo' },
  },
  uz: {
    nav: { about: 'Men haqimda', skills: "Ko'nikmalar", experience: 'Tajriba', projects: 'Loyihalar', contact: "Bog'lanish" },
    hero: {
      hello: 'Salom, men',
      roles: ['Full Stack dasturchi', 'MERN Stack muhandisi', 'Web dasturlash mentori'],
      intro:
        "Interfeysdan ma'lumotlar bazasigacha tez va zamonaviy web ilovalar yarataman — va boshqalarni ham shunga o'rgataman.",
      cta: "Ishlarimni ko'rish",
      cv: 'CV yuklab olish',
      talk: 'Gaplashamiz',
      available: 'Yangi takliflarga ochiqman',
    },
    about: {
      kicker: 'Men haqimda',
      title: 'Kasbim dasturchi, qalbim mentor',
      p1: "Men Shohruhmirzo — Toshkentlik Full Stack dasturchiman. React, Node.js, Express va MongoDB bilan ishlayman. G'oyalarni toza va moslashuvchan mahsulotga aylantirib, Vercel va Render'da ishga tushirishni yaxshi ko'raman.",
      p2: "Uch yildan ortiq vaqtdan beri IT o'quv markazlarida web dasturlashdan dars beraman — ilk kodini yozayotgan bolalardan tortib kasbini o'zgartirayotgan kattalargacha. O'qitish asosiy bilimlarimni mustahkam, tushuntirishlarimni esa sodda qiladi.",
      stats: ['Yillik tajriba', "Hozirgi o'quvchilar", 'Jonli loyihalar', 'Sertifikatlar'],
      location: "Toshkent, O'zbekiston",
    },
    skills: {
      kicker: "Ko'nikmalar",
      title: 'Mening asboblarim',
      groups: { frontend: 'Frontend', backend: 'Backend', tools: 'Asboblar va deploy' },
    },
    experience: {
      kicker: 'Tajriba',
      title: 'Qayerlarda ishlaganman',
      current: 'Hozir',
      items: {
        ithouse: {
          role: 'Mentor',
          points: [
            "Uch yo'nalishda 100+ o'quvchiga dars beraman: Foundation, Web dasturlash va IT Kids.",
            "O'quvchilarni ilk HTML/CSS sahifalaridan interaktiv JavaScript va React ilovalarigacha olib boraman.",
            "Darslar va sur'atni har bir yosh guruhiga — kichik bolalardan kattalargacha moslashtiraman.",
          ],
        },
        target: {
          role: 'Web dasturlash mentori',
          points: [
            "Frontend va full-stack kurslarini o'qitdim: HTML, CSS, JavaScript, React, Node.js, Express va MongoDB.",
            'Kurs materiallari, topshiriqlar va amaliy loyihalarni tayyorladim.',
            "O'quvchilar kodini tekshirdim, Git va toza kod amaliyotlarini o'rgatdim, bitiruv loyihalarini deploygacha olib bordim.",
          ],
        },
        fastech: {
          role: 'Mentor',
          points: ["HTML, CSS, JavaScript va frontend freymvorklarini o'qitdim; dars rejalari va uy vazifalarini tayyorladim."],
        },
        fanlar: {
          role: 'Mentor',
          points: ["Web dasturlash asoslarini o'qitdim; nazoratlar o'tkazib, har bir o'quvchiga alohida fikr bildirdim."],
        },
      },
    },
    projects: {
      kicker: 'Loyihalar',
      title: 'Tanlangan ishlar',
      filters: { all: 'Hammasi', fullstack: 'Full Stack', react: 'React', html: 'HTML/CSS' },
      live: 'Jonli demo',
      code: 'Kod',
      featured: 'Asosiy',
      more: "Barcha repozitoriyalarni GitHub'da ko'rish",
      items: {
        mirzotest: "IT maktab uchun test platformasi: 6 fandan vaqtli testlar, ustoz uchun jonli natijalar va Excel hisobot, uch tilda.",
        oqtepa: "Fast-food buyurtma sayti: kategoriya bo'yicha menyu, savatcha, sevimlilar va Node.js REST API'dagi JWT autentifikatsiya.",
        exam: "Onlayn test platformasi: fan tanlanadi, savollar bazadan chiqadi va natija darhol ko'rsatiladi.",
        mern: "To'liq CRUD REST API, Joi validatsiya va React (Vite) frontendga ega mahsulotlar boshqaruvi.",
        uzmm: "Katalog, bannerlar, savatcha va sevimlilarga ega Redux asosidagi marketplace interfeysi.",
        robotics: "Robototexnika va dasturlash maktabi uchun ikki tilli landing sahifa, slayderlar va kurs kartochkalari bilan.",
        quiz: "HTML, CSS va JavaScript bo'yicha interaktiv test: javoblarni ko'rib chiqish, natija va konfetti.",
        burger: "Sof HTML va CSS'da yasalgan moslashuvchan restoran landing sahifasi.",
      },
    },
    certs: { kicker: 'Sertifikatlar', title: 'Tasdiqlangan bilim', verify: 'Tekshirish' },
    contact: {
      kicker: "Bog'lanish",
      title: 'Keling, birga nimadir yarataylik',
      text: "Loyiha, ish taklifi yoki savolingiz bormi? Xabar yuboring — u to'g'ridan-to'g'ri Telegram'imga keladi, odatda bir kun ichida javob beraman.",
      name: 'Ismingiz',
      email: 'Email yoki Telegram',
      message: 'Xabaringiz',
      send: 'Xabar yuborish',
      sending: 'Yuborilmoqda…',
      ok: 'Rahmat! Xabaringiz yetkazildi. Tez orada javob beraman.',
      err: "Xatolik yuz berdi. Qaytadan urinib ko'ring yoki Telegram'da yozing.",
      required: "Iltimos, barcha maydonlarni to'ldiring.",
    },
    footer: { rights: 'Barcha huquqlar himoyalangan.', built: "Shohruhmirzo tomonidan yaratilgan" },
  },
}

const I18nCtx = createContext(null)

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'en' || saved === 'uz') return saved
  } catch {
    /* storage unavailable */
  }
  return navigator.language?.toLowerCase().startsWith('uz') ? 'uz' : 'en'
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(initialLang)
  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
    }
  }, [lang])
  return <I18nCtx.Provider value={{ lang, setLang, t: dict[lang] }}>{children}</I18nCtx.Provider>
}

export const useI18n = () => useContext(I18nCtx)
