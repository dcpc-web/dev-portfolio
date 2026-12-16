/* ==========================================================================
   DCPC Studio Portfolio — Central Content & Verified Live Projects Registry
   برای اضافه کردن یا ویرایش هر پروژه، کافی است همین فایل را به‌روزرسانی کنید.
   ========================================================================== */

window.DCPC_DATA = {
  brand: {
    name: "DCPC",
    persianTitle: "گروه مهندسی و طراحی وب DCPC",
    tagline: "طراحی وب‌سایت اختصاصی، فروشگاه اینترنتی و پلتفرم‌های سفارشی",
    subtagline:
      "این مجموعه بخشی از پروژه‌های زنده و عمومی گروه ماست؛ هر پروژه با هویت بصری اختصاصی، سرعت بالا و متناسب با مدل درآمدی همان کسب‌وکار ساخته شده است.",
    githubOrgUrl: "https://github.com/dcpc-web",
    githubPersonalUrl: "https://github.com/parsaahady",
    telegramUrl: "https://t.me/parsaahady9",
    telegramHandle: "@parsaahady9",
    email: "parsaahady5@gmail.com",
    location: "تهران و قزوین"
  },

  categories: [
    { id: "all", label: "همه آثار منتخب" },
    { id: "ecommerce", label: "فروشگاه اینترنتی" },
    { id: "platform", label: "ورزشی و سازمانی" },
    { id: "cultural", label: "فرهنگی و رویداد" },
    { id: "hospitality", label: "رستوران و منوی دیجیتال" }
  ],

  flagship: {
    id: "nobel-kids",
    index: "01",
    badge: "پروژه شاخص فروشگاه اینترنتی",
    title: "نوبل کیدز",
    englishName: "NOBEL Kids",
    category: "ecommerce",
    categoryLabel: "فروشگاه عمده و اختصاصی B2B",
    url: "https://mynobelkids.ir/",
    domainDisplay: "mynobelkids.ir",
    hostType: "دامنه اختصاصی زنده",
    summary:
      "پلتفرم فروش عمده پوشاک بچه‌گانه در بازار بزرگ تهران با سفارش پک‌های ۵ عددی، تخفیف پلکانی خودکار، پیش‌فاکتور آنلاین، ورود با کد پیامکی (OTP) و پنل مدیریت کامل.",
    businessImpact:
      "به‌جای قالب‌های سنگین و تکراری، فرانت‌اند فوق‌سریع با بک‌اند سبک PHP 8 و MySQL ساخته شد تا با هزینه بسیار پایین روی هاست اشتراکی DirectAdmin هم سرعت بالا و تجربه خرید روان موبایلی بدهد.",
    stack: ["Next.js Static", "PHP 8 REST API", "MySQL", "DirectAdmin", "اینماد + OTP"],
    palette: {
      bg: "#FAF6F0",
      accent: "#7A1E32",
      accent2: "#C9A46B",
      text: "#3B1E1A",
      aura: "rgba(122, 30, 50, 0.24)"
    },
    highlights: [
      "فروش پک‌محور (پک ۵ عددی) متناسب با نیاز واقعی عمده‌فروشان",
      "محاسبه خودکار تخفیف پلکانی (۵٪ و ۱۰٪) و صدور پیش‌فاکتور آنلاین",
      "انتخاب تعاملی رنگ، ثبت سفارش سریع و ورود امن با رمز یک‌بارمصرف (OTP)",
      "پنل مدیریت اختصاصی سفارش‌ها و موجودی بدون نیاز به سرورهای گران"
    ],
    simulatorColors: [
      { id: "burgundy", name: "زرشکی اصیل", hex: "#7A1E32", product: "ست دورس بهاره فیری — پک ۵ عددی" },
      { id: "sand", name: "کرم کاراملی", hex: "#B98350", product: "سویشرت پنبه‌ای نوبل — پک ۵ عددی" },
      { id: "sage", name: "سبز سدری", hex: "#4D6B57", product: "ست دو تیکه کتان کودک — پک ۵ عددی" }
    ],
    packUnitPriceToman: 1450000
  },

  projects: [
    {
      id: "pishro-academy",
      index: "02",
      title: "آکادمی پیشرو هاکی",
      englishName: "Pishro Hockey Academy",
      category: "platform",
      categoryLabel: "ورزشی و سازمانی",
      url: "https://pishrohockey.ir/",
      domainDisplay: "pishrohockey.ir",
      hostType: "دامنه اختصاصی زنده",
      summary:
        "پلتفرم جامع باشگاه اسکیت، اینلاین هاکی و هاکی روی یخ قزوین با طراحی تیره و پرانرژی، ساختار بنتو، پروفایل اختصاصی بازیکنان و مربیان، وبلاگ و پنل مدیریت.",
      challenge:
        "نمایش حرفه‌ای تیم‌ها در رده‌های سنی مختلف، ثبت درخواست مشاوره هنرجویان جدید و مدیریت محتوای خبری و بازیکنان توسط مدیران باشگاه.",
      solution:
        "طراحی رابط مدرن ورزشی با کنتراست سرمه‌ای تیره و نارنجی، بخش‌بندی بنتو (۰۱ تا ۰۶)، جدول شفاف دوره‌های آموزشی، فرم مشاوره هوشمند و API اختصاصی PHP/MySQL.",
      highlights: [
        "پروفایل اختصاصی بازیکنان با شماره پیراهن، پست بازی و سابقه",
        "بخش‌بندی رده‌های سنی (نونهالان تا بزرگسالان) و معرفی مربیان",
        "سیستم وبلاگ و مقالات تخصصی با قابلیت نظردهی و تایید ادمین",
        "فرم ثبت مشاوره رایگان و سوالات متداول (FAQ) تعاملی"
      ],
      stack: ["HTML5 / CSS3", "Vanilla JS", "PHP 8.2+ API", "MySQL", "Admin Panel"],
      palette: {
        bg: "#0B1220",
        accent: "#FF6B2B",
        accent2: "#38BDF8",
        text: "#F8FAFC",
        aura: "rgba(255, 107, 43, 0.20)"
      },
      previewType: "hockey"
    },
    {
      id: "hengam-jadooei",
      index: "03",
      title: "جشنواره هنگام جادویی",
      englishName: "Hengam Jadooei Festival",
      category: "cultural",
      categoryLabel: "فرهنگی و رویداد",
      url: "https://festivaljadooei.ir/",
      domainDisplay: "festivaljadooei.ir",
      hostType: "دامنه اختصاصی · سئوشده",
      summary:
        "وب‌سایت رسمی جشنواره نمایشنامه‌خوانی هنگام جادویی با کارگردانی هنری تئاتری (سبز زمردی و طلایی)، افکت نور صحنه، جست‌وجوی آنی عوامل و آرشیو دوره‌ها.",
      challenge:
        "خلق فضایی هم‌تراز با اتمسفر تئاتر و صحنه برای آرشیو آثار، عوامل، پوسترها و اخبار چند دوره جشنواره همراه با سئوی قابل‌یافتن در گوگل.",
      solution:
        "طراحی ادیتوریال تمام‌سفارشی با گرافیک نور صحنه، جست‌وجوی آنی و دسته‌بندی‌شده بین نمایشنامه‌ها و هنرمندان، فیلتر دوره به دوره و ساختار تمیز Sitemap و SEO.",
      highlights: [
        "سئوشده و ایندکس‌شده در نتایج اول گوگل برای نام جشنواره",
        "مودال جست‌وجوی آنی با تفکیک هنرمندان، نقش‌ها و نمایش‌ها",
        "صفحه اختصاصی هر دوره همراه با جدول اجرا، برگزیدگان و گالری",
        "معماری سبک و بدون وابستگی سنگین، بهینه برای میزبانی استاتیک"
      ],
      stack: ["Custom SPA", "Editorial UI", "Instant Search", "SEO & Sitemap", "GitHub Pages Ready"],
      palette: {
        bg: "#0B241B",
        accent: "#D4AF37",
        accent2: "#194736",
        text: "#F5EFE2",
        aura: "rgba(212, 175, 55, 0.20)"
      },
      previewType: "festival"
    },
    {
      id: "lokanta-restaurant",
      index: "04",
      title: "رستوران لوکانتا",
      englishName: "LOKANTA Digital Menu",
      category: "hospitality",
      categoryLabel: "رستوران و منوی دیجیتال",
      url: "https://parsaahady.github.io/lokanta-restaurant/",
      domainDisplay: "parsaahady.github.io/lokanta-restaurant",
      hostType: "دموی زنده GitHub Pages",
      summary:
        "وب‌سایت و منوی دیجیتال فوق‌سبک رستوران غذاهای اصیل ترکی در قزوین؛ بدون هیچ وابستگی خارجی و با قابلیت جست‌وجوی لحظه‌ای منو، دسته‌بندی و سفارش واتساپ.",
      challenge:
        "باز شدن آنی منوی موبایلی برای مشتریان سر میز بدون مصرف حجم یا تاخیر فریم‌ورک‌های سنگین، همراه با نمایش وضعیت باز یا بسته بودن رستوران.",
      solution:
        "توسعه با HTML/CSS/JS خالص، طراحی گرم کرم و فیروزه‌ای-مسی، فیلتر ۶ دسته‌بندی غذایی، انتخاب نوع سرو، لیست علاقه‌مندی و پشتیبانی از PWA.",
      highlights: [
        "بج هوشمند وضعیت لحظه‌ای رستوران (باز / ساعت شروع سرویس)",
        "جست‌وجوی آنی روی ۱۴+ آیتم منو با ۶ تب دسته‌بندی و انتخاب نوع سرو",
        "اجرای صددرصد خالص بدون Build Step و بدون وابستگی به CDN",
        "آماده نصب به‌عنوان وب‌اپ موبایل (PWA) + اتصال به سفارش واتساپ"
      ],
      stack: ["Pure HTML/CSS/JS", "PWA Manifest", "Zero Dependency", "WhatsApp Order", "RTL Mobile-First"],
      palette: {
        bg: "#F7F1E5",
        accent: "#1A5E63",
        accent2: "#C67A4B",
        text: "#1F2933",
        aura: "rgba(26, 94, 99, 0.22)"
      },
      previewType: "lokanta"
    },
    {
      id: "maze-kabab",
      index: "05",
      title: "رستوران مزه کباب",
      englishName: "Maze Kabab Restaurant",
      category: "hospitality",
      categoryLabel: "رستوران و منوی دیجیتال",
      url: "https://dcpc-web.github.io/maze-kabab-restaurant/",
      domainDisplay: "dcpc-web.github.io/maze-kabab-restaurant",
      hostType: "دموی زنده سازمانی DCPC",
      summary:
        "وب‌سایت لوکس و تیره‌تم رستوران کباب ایرانی در قزوین با تم ذغالی و طلایی زعفرانی، بخش سفارش گروهی مجالس، گالری، رزرو میز و سئوی محلی قزوین.",
      challenge:
        "جلب اعتماد مشتریان برای رزرو میز و سفارش‌های گروهی مجالس با نمایشی باشکوه و متمایز نسبت به منوهای ساده رستورانی.",
      solution:
        "هویت بصری لوکس با فونت خوانای فارسی، دکمه‌های دعوت به اقدام (رزرو میز و مشاهده منو)، معرفی منوی گروهی و ارتباط مستقیم با پیج اینستاگرام رستوران.",
      highlights: [
        "هویت بصری لوکس تیره با رنگ ذغالی و طلایی زعفرانی",
        "جریان اختصاصی سفارش گروهی برای مجالس و مهمانی‌ها",
        "طراحی واکنش‌گرا برای موبایل با دسترسی سریع به تماس و رزرو میز",
        "ساختار بهینه برای جست‌وجوهای محلی (رستوران کباب ایرانی قزوین)"
      ],
      stack: ["HTML5", "Modern CSS", "Vanilla JS", "Local SEO", "GitHub Pages"],
      palette: {
        bg: "#141210",
        accent: "#E5A93B",
        accent2: "#8C3B2B",
        text: "#F7F2E7",
        aura: "rgba(229, 169, 59, 0.20)"
      },
      previewType: "kabab"
    }
  ],

  /* --------------------------------------------------------------------------
     آماده برای اضافه شدن در آینده:
     سایت PhysioElectric فعلاً روی دامنه physioelectric.ir خطای 522 دارد.
     به محض بالا آمدن سرور، آبجکت زیر را به آرایه projects اضافه کنید:
     {
       id: "physioelectric",
       index: "06",
       title: "تیم مهندسی فیزیوالکتریک",
       englishName: "PhysioElectric",
       category: "platform",
       categoryLabel: "تکنولوژی و مهندسی",
       url: "https://physioelectric.ir/",
       domainDisplay: "physioelectric.ir",
       hostType: "دامنه اختصاصی زنده",
       summary: "وب‌سایت دوزبانه (فارسی/انگلیسی) پورتفولیو و بلاگ با پنل مدیریت امن و سئوی عمیق.",
       highlights: ["دوزبانه کامل RTL/LTR", "پنل مدیریت و سیستم پیام با امنیت بالا", "معماری Docker + PHP 8.3 + MySQL 8"],
       stack: ["PHP 8.3", "MySQL 8", "Tailwind CSS", "Docker", "Bilingual"],
       palette: { bg: "#081424", accent: "#38BDF8", accent2: "#0EA5E9", text: "#F1F5F9", aura: "rgba(56, 189, 248, 0.20)" },
       previewType: "hockey"
     }
     -------------------------------------------------------------------------- */

  processSteps: [
    {
      num: "۰۱",
      title: "ساخت نمونه‌کار اولیه رایگان",
      desc: "قبل از هر هزینه یا تعهدی، یک طرح اولیه اختصاصی متناسب با برند و محصولات خودتان آماده می‌کنیم تا خروجی واقعی را ببینید."
    },
    {
      num: "۰۲",
      title: "طراحی ۱۰۰٪ سفارشی، نه قالب تکراری",
      desc: "همانطور که در ۵ پروژه بالا می‌بینید، هیچ‌کدام شبیه هم نیستند؛ رنگ، تایپوگرافی و چیدمان دقیقاً بر اساس هویت کسب‌وکار شما ساخته می‌شود."
    },
    {
      num: "۰۳",
      title: "سریع، اقتصادی و آماده فروش",
      desc: "کدنویسی تمیز برای اجرا روی هاست‌های اقتصادی ایران، سئوی اصولی گوگل، پنل مدیریت ساده و تمرکز مستقیم روی تبدیل بازدیدکننده به مشتری."
    }
  ],

  builderOptions: {
    businessTypes: [
      { id: "shop", label: "آنلاین‌شاپ / فروشگاه" },
      { id: "restaurant", label: "رستوران / کافه" },
      { id: "academy", label: "آکادمی / باشگاه / کلینیک" },
      { id: "corporate", label: "شرکتی / رویداد / برند شخصی" }
    ],
    features: [
      "سفارش آنلاین و سبد خرید",
      "فروش عمده / تخفیف پلکانی",
      "ورود پیامکی (OTP)",
      "منوی دیجیتال موبایلی",
      "پنل مدیریت ساده",
      "سئو و دیده‌شدن در گوگل"
    ]
  }
};
