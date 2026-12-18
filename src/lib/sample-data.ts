import type {
  Article,
  Brand,
  Category,
  CompatibleVehicle,
  FaqItem,
  Product,
  Review,
  VehicleMake,
} from "./types";

/**
 * داده‌های نمایشی برای توسعه رابط کاربری.
 * این داده‌ها معیار واقعی قیمت و موجودی نیستند؛
 * داده واقعی پس از اتصال Backend (مرحله هفتم) جایگزین می‌شود.
 */
export const IS_SAMPLE_DATA = true;

export const sampleCategories: Category[] = [
  { id: "c1", name: "قطعات موتور", slug: "engine-parts", icon: "engine" },
  { id: "c2", name: "سیستم ترمز", slug: "brake-system", icon: "brake" },
  { id: "c3", name: "سیستم تعلیق", slug: "suspension", icon: "suspension" },
  { id: "c4", name: "سیستم برق", slug: "electrical", icon: "electric" },
  { id: "c5", name: "فیلترها", slug: "filters", icon: "filters" },
  { id: "c6", name: "قطعات بدنه", slug: "body-parts", icon: "body" },
  { id: "c7", name: "لوازم مصرفی", slug: "consumables", icon: "consumables" },
  { id: "c8", name: "قطعات گیربکس", slug: "gearbox-parts", icon: "gearbox" },
  { id: "c9", name: "سیستم خنک‌کننده", slug: "cooling-system", icon: "cooling" },
];

export const sampleBrands: Brand[] = [
  { id: "b1", name: "بوش", slug: "bosch" },
  { id: "b2", name: "والئو", slug: "valeo" },
  { id: "b3", name: "دنسو", slug: "denso" },
  { id: "b4", name: "السا", slug: "elsa" },
  { id: "b5", name: "فدرال", slug: "federal" },
  { id: "b6", name: "کی‌بی‌سی", slug: "kbc" },
];

function yearRange(from: number, to: number): number[] {
  return Array.from({ length: to - from + 1 }, (_, i) => from + i);
}

export const sampleVehicleMakes: VehicleMake[] = [
  {
    id: "ikco",
    name: "ایران‌خودرو",
    models: [
      {
        id: "peugeot-206",
        name: "پژو ۲۰۶",
        years: yearRange(1375, 1403),
        trims: ["TU3", "TU5"],
      },
      {
        id: "peugeot-pars",
        name: "پژو پارس",
        years: yearRange(1378, 1403),
        trims: ["EF7", "XU7"],
      },
      {
        id: "samand",
        name: "سمند",
        years: yearRange(1382, 1403),
        trims: ["EF7", "XU7", "LX"],
      },
      {
        id: "runna",
        name: "رانا پلاس",
        years: yearRange(1390, 1403),
        trims: ["TU5", "EC5"],
      },
      {
        id: "dena",
        name: "دنا پلاس",
        years: yearRange(1394, 1403),
        trims: ["EF7", "XU7"],
      },
    ],
  },
  {
    id: "saipa",
    name: "سایپا",
    models: [
      {
        id: "pride",
        name: "پراید",
        years: yearRange(1372, 1399),
        trims: [],
      },
      {
        id: "tiba",
        name: "تیبا ۲",
        years: yearRange(1390, 1400),
        trims: [],
      },
      {
        id: "saina",
        name: "ساینا",
        years: yearRange(1395, 1403),
        trims: ["S", "S Plus"],
      },
      {
        id: "quick",
        name: "کوییک",
        years: yearRange(1398, 1403),
        trims: ["R", "Automatic"],
      },
      {
        id: "shahin",
        name: "شاهین",
        years: yearRange(1400, 1403),
        trims: ["G", "GX"],
      },
    ],
  },
];

function compat(
  make: string,
  model: string,
  yearFrom: number,
  yearTo: number,
  trim?: string,
  source: CompatibleVehicle["source"] = "catalog",
): CompatibleVehicle {
  return { make, model, yearFrom, yearTo, trim, source };
}

export const sampleProducts: Product[] = [
  {
    id: "p1",
    name: "لنت ترمز جلو پژو ۲۰۶",
    slug: "front-brake-pad-206",
    brand: "بوش",
    partCode: "BP-206-0986",
    categorySlug: "brake-system",
    price: 1_850_000,
    oldPrice: 2_150_000,
    stockStatus: "confirmed",
    leadTimeDays: 2,
    warranty: true,
    description:
      "لنت ترمز جلو بوش با ترکیب نیمه‌فلزی، مناسب استفاده روزمره شهری؛ دارای کمترین صدای ترمز و غبار کم روی رینگ.",
    specs: [
      { label: "جنس لنت", value: "نیمه‌فلزی" },
      { label: "محل نصب", value: "محور جلو" },
      { label: "تعداد در بسته", value: "۴ عدد" },
      { label: "استاندارد", value: "ECE R90" },
    ],
    compatibleVehicles: [
      compat("ایران‌خودرو", "پژو ۲۰۶", 1375, 1403, "TU3"),
      compat("ایران‌خودرو", "پژو ۲۰۶", 1375, 1403, "TU5"),
    ],
    salesCount: 340,
  },
  {
    id: "p2",
    name: "دیسک ترمز جلو پژو پارس",
    slug: "front-brake-disc-pars",
    brand: "کی‌بی‌سی",
    partCode: "BD-PRS-1102",
    categorySlug: "brake-system",
    price: 2_950_000,
    stockStatus: "confirmed",
    leadTimeDays: 3,
    warranty: true,
    description:
      "دیسک ترمز جلوی چدنی با روکش ضدزنگ؛ تعویض جفت برای عملکرد یکسان ترمز توصیه می‌شود.",
    specs: [
      { label: "قطر", value: "۲۶۶ میلی‌متر" },
      { label: "نوع", value: "توپُر (Vented)" },
      { label: "تعداد در بسته", value: "۲ عدد" },
    ],
    compatibleVehicles: [
      compat("ایران‌خودرو", "پژو پارس", 1378, 1403),
      compat("ایران‌خودرو", "سمند", 1382, 1403),
    ],
    salesCount: 180,
  },
  {
    id: "p3",
    name: "فیلتر روغن سمند EF7",
    slug: "oil-filter-samand-ef7",
    brand: "السا",
    partCode: "OF-EF7-2205",
    categorySlug: "filters",
    price: 320_000,
    stockStatus: "confirmed",
    leadTimeDays: 1,
    warranty: false,
    description:
      "فیلتر روغن با راندمان صافشی بالا و شیر اطمینان استاندارد؛ همراه هر سرویس روغن تعویض شود.",
    specs: [
      { label: "نوع", value: "کارتریجی" },
      { label: "ارتفاع", value: "۷۹ میلی‌متر" },
      { label: "رزوه", value: "M20x1.5" },
    ],
    compatibleVehicles: [
      compat("ایران‌خودرو", "سمند", 1382, 1403, "EF7"),
      compat("ایران‌خودرو", "پژو پارس", 1378, 1403, "EF7"),
      compat("ایران‌خودرو", "دنا پلاس", 1394, 1403, "EF7"),
    ],
    salesCount: 620,
  },
  {
    id: "p4",
    name: "کمک فنر جلو رانا پلاس",
    slug: "front-shock-runna",
    brand: "والئو",
    partCode: "SH-RNA-4410",
    categorySlug: "suspension",
    price: 4_800_000,
    oldPrice: 5_400_000,
    stockStatus: "on_request",
    warranty: true,
    description:
      "کمک فنر گازی جلو با تنظیم سفتی استاندارد کارخانه؛ تعویض توصیه‌شده به‌صورت جفتی.",
    specs: [
      { label: "نوع", value: "گازی" },
      { label: "محل نصب", value: "محور جلو" },
      { label: "تعداد در بسته", value: "۱ عدد" },
    ],
    compatibleVehicles: [compat("ایران‌خودرو", "رانا پلاس", 1390, 1403)],
    salesCount: 95,
  },
  {
    id: "p5",
    name: "دینام پژو ۲۰۶ TU5",
    slug: "alternator-206-tu5",
    brand: "بوش",
    partCode: "ALT-206-0124",
    categorySlug: "electrical",
    price: 8_600_000,
    stockStatus: "on_request",
    warranty: true,
    description:
      "دینام (آلترناتور) با توان ۷۰ آمپر؛ دارای کوئلینگ داخلی و بلبرینگ بوش.",
    specs: [
      { label: "توان", value: "۷۰ آمپر" },
      { label: "ولتاژ", value: "۱۴ ولت" },
      { label: "تعداد پولی", value: "۶ شیار" },
    ],
    compatibleVehicles: [compat("ایران‌خودرو", "پژو ۲۰۶", 1375, 1403, "TU5")],
    salesCount: 60,
  },
  {
    id: "p6",
    name: "تسمه تایم پژو پارس XU7",
    slug: "timing-belt-pars-xu7",
    brand: "دنسو",
    partCode: "TB-PRS-3320",
    categorySlug: "engine-parts",
    price: 1_150_000,
    stockStatus: "confirmed",
    leadTimeDays: 2,
    warranty: true,
    description:
      "تسمه تایم لاستیک‌کیفیت بالا با نخ‌های مقاوم؛ تعویض هر ۶۰ هزار کیلومتر توصیه می‌شود.",
    specs: [
      { label: "تعداد دندانه", value: "۱۴۱" },
      { label: "عرض", value: "۱۷ میلی‌متر" },
      { label: "بازه تعویض", value: "۶۰ هزار کیلومتر" },
    ],
    compatibleVehicles: [compat("ایران‌خودرو", "پژو پارس", 1378, 1403, "XU7")],
    salesCount: 210,
  },
  {
    id: "p7",
    name: "واتر پمپ سمند LX",
    slug: "water-pump-samand-lx",
    brand: "فدرال",
    partCode: "WP-SMD-5518",
    categorySlug: "cooling-system",
    price: 2_250_000,
    stockStatus: "confirmed",
    leadTimeDays: 3,
    warranty: true,
    description:
      "واتر پمپ کامل با پروانه فلزی و آب‌بند مقاوم؛ همراه واشر نصب.",
    specs: [
      { label: "جنس پروانه", value: "فلزی" },
      { label: "همراه بسته", value: "واشر آب‌بندی" },
    ],
    compatibleVehicles: [compat("ایران‌خودرو", "سمند", 1382, 1403, "LX")],
    salesCount: 140,
  },
  {
    id: "p8",
    name: "دستگاه دنده گیربکس پراید",
    slug: "gear-lever-pride",
    brand: "کی‌بی‌سی",
    partCode: "GL-PRD-7701",
    categorySlug: "gearbox-parts",
    price: 950_000,
    stockStatus: "unavailable",
    warranty: false,
    description:
      "دستگاه دنده کامل با بوش فلزی؛ در حال حاضر موجود قطعی نیست و پس از استعلام از تأمین‌کننده تأیید می‌شود.",
    specs: [
      { label: "جنس بوش", value: "فلزی" },
      { label: "پوشش", value: "کروم" },
    ],
    compatibleVehicles: [compat("سایپا", "پراید", 1372, 1399)],
    salesCount: 45,
  },
  {
    id: "p9",
    name: "شمع ایرادیوم پژو ۲۰۶",
    slug: "iridium-spark-plug-206",
    brand: "بوش",
    partCode: "SP-206-96310",
    categorySlug: "engine-parts",
    price: 2_400_000,
    oldPrice: 2_750_000,
    stockStatus: "confirmed",
    leadTimeDays: 2,
    warranty: true,
    description:
      "شمع ایرادیوم با عمر مفید بالا و استارت سرد بهتر؛ تعویض هم‌زمان هر ۴ شمع توصیه می‌شود.",
    specs: [
      { label: "الکترود مرکزی", value: "ایرادیوم" },
      { label: "بازه تعویض", value: "۶۰ هزار کیلومتر" },
      { label: "تعداد در بسته", value: "۴ عدد" },
    ],
    compatibleVehicles: [
      compat("ایران‌خودرو", "پژو ۲۰۶", 1375, 1403, "TU3"),
      compat("ایران‌خودرو", "پژو ۲۰۶", 1375, 1403, "TU5"),
    ],
    salesCount: 410,
  },
  {
    id: "p10",
    name: "سیلندر ترمز عقب تیبا ۲",
    slug: "rear-brake-cylinder-tiba",
    brand: "فدرال",
    partCode: "BC-TB2-6605",
    categorySlug: "brake-system",
    price: 780_000,
    stockStatus: "confirmed",
    leadTimeDays: 1,
    warranty: false,
    description:
      "سیلندر ترمز چرخ عقب با آب‌بند لاستیکی مقاوم به سیال ترمز DOT4.",
    specs: [
      { label: "قطر پیستون", value: "۱۷.۴۶ میلی‌متر" },
      { label: "محل نصب", value: "محور عقب" },
      { label: "تعداد در بسته", value: "۱ عدد" },
    ],
    compatibleVehicles: [compat("سایپا", "تیبا ۲", 1390, 1400)],
    salesCount: 230,
  },
  {
    id: "p11",
    name: "جلوبندی کامل ساینا S",
    slug: "suspension-kit-saina",
    brand: "والئو",
    partCode: "SK-SNA-8812",
    categorySlug: "suspension",
    price: 6_300_000,
    stockStatus: "on_request",
    warranty: true,
    description:
      "کیت جلوبندی کامل شامل سیبک، بوش و میل‌موج؛ مناسب تعویض یک‌باره پس از ۱۰۰ هزار کیلومتر.",
    specs: [
      { label: "محتویات کیت", value: "سیبک، بوش، میل‌موج" },
      { label: "تعداد قطعات", value: "۸ عدد" },
    ],
    compatibleVehicles: [compat("سایپا", "ساینا", 1395, 1403, "S")],
    salesCount: 70,
  },
  {
    id: "p12",
    name: "آینه بغل برقی پژو ۲۰۶ (راست)",
    slug: "electric-mirror-206-right",
    brand: "دنسو",
    partCode: "MR-206-1290",
    categorySlug: "body-parts",
    price: 1_950_000,
    stockStatus: "unavailable",
    warranty: false,
    description:
      "آینه بغل برقی با موتور تنظیم دو محوره؛ در حال حاضر موجود قطعی نیست.",
    specs: [
      { label: "سمت", value: "راست" },
      { label: "نوع تنظیم", value: "برقی" },
    ],
    compatibleVehicles: [compat("ایران‌خودرو", "پژو ۲۰۶", 1375, 1403)],
    salesCount: 55,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return sampleProducts.find((product) => product.slug === slug);
}

export function getProductsForCategory(categorySlug: string): Product[] {
  if (categorySlug === "all") return sampleProducts;
  return sampleProducts.filter(
    (product) => product.categorySlug === categorySlug,
  );
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return sampleCategories.find((category) => category.slug === slug);
}

export function getRelatedProducts(product: Product): Product[] {
  return sampleProducts.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug,
  );
}

export function getAlternativeProducts(product: Product): Product[] {
  const alternative = sampleProducts.find(
    (p) =>
      p.id !== product.id &&
      p.compatibleVehicles.some((v) =>
        product.compatibleVehicles.some(
          (pv) => pv.make === v.make && pv.model === v.model,
        ),
      ) &&
      p.categorySlug !== product.categorySlug,
  );
  return alternative ? [alternative] : [];
}

export const sampleReviews: Review[] = [
  {
    id: "r1",
    author: "علی م.",
    vehicle: "پژو ۲۰۶ TU5",
    text: "لنت‌ها را نصب کردم، کیفیت خوب بود و سفارش سریع رسید. زمان تأمین دقیقاً همان بود که اعلام شده بود.",
    rating: 5,
  },
  {
    id: "r2",
    author: "مهدی ر.",
    vehicle: "سمند EF7",
    text: "کد فنی قطعه دقیقاً مطابق چیزی بود که در توضیحات نوشته شده؛ برای تعمیرگاه خیلی مهم است.",
    rating: 4,
  },
  {
    id: "r3",
    author: "حسین ک.",
    vehicle: "کوییک R",
    text: "وضعیت موجودی شفاف اعلام شد و منتظر استعلام نماندم. پشتیبانی هم پاسخگو بود.",
    rating: 5,
  },
];

export const sampleArticles: Article[] = [
  {
    id: "a1",
    title: "راهنمای انتخاب لنت ترمز مناسب خودروی شما",
    slug: "brake-pad-guide",
    excerpt: "تفاوت لنت ارگانیک، نیمه‌فلزی و سرامیکی و نشانه‌های زمان تعویض.",
    readMinutes: 6,
  },
  {
    id: "a2",
    title: "هر چند کیلومتر فیلتر روغن عوض می‌شود؟",
    slug: "oil-filter-interval",
    excerpt: "بازه تعویض استاندارد فیلتر روغن در خودروهای داخلی و اثر روغن مناسب بر عمر موتور.",
    readMinutes: 4,
  },
  {
    id: "a3",
    title: "نشانه‌های خرابی کمک‌فنر و زمان تعویض",
    slug: "shock-absorber-signs",
    excerpt: "شش نشانه رایج فرسودگی کمک‌فنر و نکات خرید قطعه جایگزین با کیفیت.",
    readMinutes: 5,
  },
];

export const sampleFaqs: FaqItem[] = [
  {
    id: "f1",
    question: "چطور قطعه سازگار با خودروی خودم را پیدا کنم؟",
    answer:
      "از بخش «جستجوی قطعه بر اساس خودرو» در بالای صفحه اصلی استفاده کنید: سازنده، مدل، سال ساخت و در صورت نیاز تیپ موتور را انتخاب کنید تا فقط قطعات سازگار نمایش داده شود. سازگاری هر قطعه فقط بر اساس کاتالوگ فنی یا تأیید تأمین‌کننده ثبت می‌شود.",
  },
  {
    id: "f2",
    question: "وضعیت «قابل سفارش» یعنی چه؟",
    answer:
      "یعنی قطعه در حال حاضر موجود قطعی نیست و پس از استعلام از تأمین‌کننده، موجودی و زمان تأمین نهایی برای شما تأیید می‌شود. مبلغی قبل از تأیید نهایی از شما دریافت نمی‌شود.",
  },
  {
    id: "f3",
    question: "زمان ارسال چقدر است؟",
    answer:
      "برای قطعات موجود، زمان تقریبی ارسال روی صفحه هر محصول نمایش داده می‌شود. برای قطعات قابل سفارش، زمان تأمین پس از استعلام اعلام می‌شود.",
  },
  {
    id: "f4",
    question: "ضمانت اصالت کالا چگونه تضمین می‌شود؟",
    answer:
      "قطعات دارای نشان «ضمانت اصالت» از تأمین‌کنندگان تأییدشده تأمین می‌شوند و در صورت مغایرت، شرایط مرجوعی شامل آن‌ها می‌شود.",
  },
];
