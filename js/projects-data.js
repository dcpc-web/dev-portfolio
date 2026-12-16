/* ==========================================================================
   DCPC Studio Portfolio — Visual-First Registry with Real Live Screenshots
   برای ویرایش پروژه‌ها یا اضافه کردن مورد جدید، همین فایل را به‌روزرسانی کنید.
   ========================================================================== */

window.DCPC_DATA = {
  brand: {
    name: "DCPC",
    subtitle: "گروه طراحی و مهندسی وب",
    githubOrgUrl: "https://github.com/dcpc-web",
    telegramUrl: "https://t.me/parsaahady9",
    telegramHandle: "@parsaahady9",
    email: "parsaahady5@gmail.com"
  },

  categories: [
    { id: "all", label: "همه آثار" },
    { id: "ecommerce", label: "فروشگاهی" },
    { id: "platform", label: "ورزشی" },
    { id: "cultural", label: "فرهنگی" },
    { id: "hospitality", label: "رستورانی" }
  ],

  flagship: {
    id: "nobel-kids",
    index: "01",
    badge: "★ پروژه شاخص فروشگاهی",
    title: "نوبل کیدز",
    englishName: "NOBEL Kids",
    category: "ecommerce",
    categoryLabel: "فروشگاه عمده B2B",
    url: "https://mynobelkids.ir/",
    domainDisplay: "mynobelkids.ir",
    oneLiner: "فروشگاه عمده پوشاک بچه‌گانه با سفارش پک ۵ عددی، تخفیف پلکانی و ورود OTP روی هاست اقتصادی.",
    tags: ["Next.js + PHP 8", "تخفیف پلکانی عمده", "سفارش پک ۵ عددی"],
    palette: {
      primary: "#7A1E32",
      accent: "#C9A46B",
      surface: "#FAF6F0"
    },
    canvasRGB: {
      primary: [166, 43, 69],
      secondary: [201, 164, 107]
    },
    screens: [
      {
        src: "./assets/screenshots/nobel-hero.webp",
        label: "صفحه اصلی",
        alt: "نمای واقعی صفحه اصلی فروشگاه عمده نوبل کیدز"
      },
      {
        src: "./assets/screenshots/nobel-catalog.webp",
        label: "ویترین محصولات",
        alt: "نمای واقعی لیست محصولات و پک‌های ۵ عددی نوبل کیدز"
      },
      {
        src: "./assets/screenshots/nobel-detail.webp",
        label: "صفحه اختصاصی محصول",
        alt: "نمای واقعی صفحه جزئیات محصول و انتخاب رنگ و پک در نوبل کیدز"
      }
    ]
  },

  projects: [
    {
      id: "pishro-academy",
      index: "02",
      title: "آکادمی پیشرو هاکی",
      englishName: "Pishro Hockey",
      category: "platform",
      categoryLabel: "ورزشی و سازمانی",
      url: "https://pishrohockey.ir/",
      domainDisplay: "pishrohockey.ir",
      oneLiner: "وب‌سایت باشگاه اسکیت و هاکی با پروفایل بازیکنان، جدول دوره‌ها و پنل مدیریت اختصاصی.",
      tags: ["HTML / CSS / JS", "PHP 8 + MySQL", "پنل ادمین"],
      palette: {
        primary: "#FF6B2B",
        accent: "#38BDF8",
        surface: "#0B1220"
      },
      canvasRGB: {
        primary: [255, 107, 43],
        secondary: [56, 189, 248]
      },
      screens: [
        {
          src: "./assets/screenshots/pishro-hero.webp",
          label: "صفحه اصلی",
          alt: "اسکرین‌شات واقعی صفحه اصلی آکادمی پیشرو هاکی"
        },
        {
          src: "./assets/screenshots/pishro-inner.webp",
          label: "دوره‌های آموزشی",
          alt: "اسکرین‌شات واقعی پلن‌های آموزشی آکادمی پیشرو هاکی",
          pos: "center 72%"
        }
      ]
    },
    {
      id: "hengam-jadooei",
      index: "03",
      title: "جشنواره هنگام جادویی",
      englishName: "Hengam Jadooei",
      category: "cultural",
      categoryLabel: "فرهنگی و رویداد · سئوشده",
      url: "https://festivaljadooei.ir/",
      domainDisplay: "festivaljadooei.ir",
      oneLiner: "سایت رسمی و سئوشده جشنواره نمایشنامه‌خوانی با نورپردازی صحنه، جست‌وجوی آنی و گالری آثار.",
      tags: ["SPA اختصاصی", "سئوی گوگل", "جست‌وجوی آنی"],
      palette: {
        primary: "#195E44",
        accent: "#D4AF37",
        surface: "#0B241B"
      },
      canvasRGB: {
        primary: [25, 118, 86],
        secondary: [212, 175, 55]
      },
      screens: [
        {
          src: "./assets/screenshots/festival-hero.webp",
          label: "صفحه اصلی",
          alt: "اسکرین‌شات واقعی صفحه اصلی جشنواره هنگام جادویی"
        },
        {
          src: "./assets/screenshots/festival-inner.webp",
          label: "گالری پوسترها",
          alt: "اسکرین‌شات واقعی گالری پوسترهای جشنواره هنگام جادویی"
        }
      ]
    },
    {
      id: "lokanta-restaurant",
      index: "04",
      title: "رستوران لوکانتا",
      englishName: "LOKANTA",
      category: "hospitality",
      categoryLabel: "رستوران و منوی دیجیتال",
      url: "https://parsaahady.github.io/lokanta-restaurant/",
      domainDisplay: "parsaahady.github.io/lokanta-restaurant",
      oneLiner: "منوی دیجیتال فوق‌سبک رستوران ترکی با بج وضعیت باز/بسته، جست‌وجوی لحظه‌ای و PWA.",
      tags: ["Zero-Dependency JS", "منوی تعاملی", "سفارش واتساپ"],
      palette: {
        primary: "#1A5E63",
        accent: "#C67A4B",
        surface: "#F7F1E5"
      },
      canvasRGB: {
        primary: [26, 128, 132],
        secondary: [198, 122, 75]
      },
      screens: [
        {
          src: "./assets/screenshots/lokanta-hero.webp",
          label: "صفحه اصلی",
          alt: "اسکرین‌شات واقعی صفحه اصلی رستوران لوکانتا"
        },
        {
          src: "./assets/screenshots/lokanta-menu.webp",
          label: "منوی دیجیتال",
          alt: "اسکرین‌شات واقعی بخش منوی دیجیتال رستوران لوکانتا"
        }
      ]
    },
    {
      id: "maze-kabab",
      index: "05",
      title: "رستوران مزه کباب",
      englishName: "Maze Kabab",
      category: "hospitality",
      categoryLabel: "رستوران و کبابی",
      url: "https://dcpc-web.github.io/maze-kabab-restaurant/",
      domainDisplay: "dcpc-web.github.io/maze-kabab-restaurant",
      oneLiner: "وب‌سایت لوکس رستوران کباب ایرانی در قزوین با تم زعفرانی، رزرو میز و سفارش گروهی مجالس.",
      tags: ["طراحی لوکس تیره", "رزرو میز", "سفارش گروهی"],
      palette: {
        primary: "#E5A93B",
        accent: "#8C3B2B",
        surface: "#141210"
      },
      canvasRGB: {
        primary: [229, 169, 59],
        secondary: [166, 62, 46]
      },
      screens: [
        {
          src: "./assets/screenshots/kabab-hero.webp",
          label: "صفحه اصلی",
          alt: "اسکرین‌شات واقعی صفحه اصلی رستوران مزه کباب"
        },
        {
          src: "./assets/screenshots/kabab-inner.webp",
          label: "منوی کباب‌ها",
          alt: "اسکرین‌شات واقعی منوی کباب‌های رستوران مزه کباب"
        }
      ]
    }
  ],

  /* --------------------------------------------------------------------------
     الگوی آماده برای اضافه شدن physioelectric.ir پس از رفع خطای ۵۲۲ سرور مبدا:
     {
       id: "physioelectric",
       index: "06",
       title: "فیزیوالکتریک",
       englishName: "PhysioElectric",
       category: "platform",
       categoryLabel: "تکنولوژی و مهندسی",
       url: "https://physioelectric.ir/",
       domainDisplay: "physioelectric.ir",
       oneLiner: "سایت دوزبانه پورتفولیو و بلاگ با معماری Docker، PHP 8.3 و پنل ادمین امن.",
       tags: ["PHP 8.3", "دوزبانه", "Docker"],
       palette: { primary: "#0EA5E9", accent: "#38BDF8", surface: "#081424" },
       canvasRGB: { primary: [14, 165, 233], secondary: [56, 189, 248] },
       screens: []
     }
     -------------------------------------------------------------------------- */

  easterEggMessages: [
    "گفتم نزن! 😅 حالا که زدی، یه نمونه‌کار اولیه رایگان از DCPC برنده شدی!",
    "دوباره زدی؟ مهندس‌های DCPC الان دارن چایی می‌ریزن برات سایت بزنن ☕",
    "عجب کنجکاوی داری! 😎 خب بیا تلگرام، پروژه بعدی مال خودته 🚀",
    "رکورد کلیک شکسته شد! کافیه بگی کسب‌وکارت چیه تا پیش‌نمایششو بسازیم ✨"
  ],

  businessTypes: [
    "آنلاین‌شاپ / فروشگاه",
    "رستوران / کافه",
    "آکادمی / باشگاه",
    "شرکتی / برند شخصی"
  ]
};
