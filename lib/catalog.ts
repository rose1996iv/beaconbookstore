import type {
  Book,
  Category,
  Collection,
  PurchaseOption,
  PurchaseVariant,
  Testimonial,
} from "@/lib/types";

export const categories: Category[] = [
  {
    slug: "bible-study",
    name: "Bible Study",
    shortDescription: "Resources for careful reading and faithful application.",
    description:
      "Explore Scripture with guides, commentaries, and study helps shaped for church, family, and personal devotion.",
    accent: "from-[#15243f] via-[#263b63] to-[#7d6847]",
  },
  {
    slug: "devotional",
    name: "Devotional",
    shortDescription: "Daily reading for prayerful reflection.",
    description:
      "Find devotional books that draw the heart toward Christ with steady, practical encouragement.",
    accent: "from-[#8a6b43] via-[#bc9664] to-[#efe1c4]",
  },
  {
    slug: "prayer",
    name: "Prayer",
    shortDescription: "Books that deepen a life of prayer.",
    description:
      "Learn to pray with reverence, confidence, and Gospel hope in the midst of daily life.",
    accent: "from-[#324c5e] via-[#557d89] to-[#dfebe6]",
  },
  {
    slug: "theology",
    name: "Theology",
    shortDescription: "Clear doctrine for confident faith.",
    description:
      "Theology titles that help readers understand God, salvation, the church, and the Christian life with clarity.",
    accent: "from-[#2a2035] via-[#4d3d5c] to-[#cfbfaa]",
  },
  {
    slug: "christian-living",
    name: "Christian Living",
    shortDescription: "Faithful discipleship in ordinary life.",
    description:
      "Practical books on holiness, vocation, endurance, and joyful obedience in everyday settings.",
    accent: "from-[#5d4b37] via-[#8b7559] to-[#efe8dc]",
  },
  {
    slug: "leadership",
    name: "Leadership",
    shortDescription: "Christlike leadership for church and home.",
    description:
      "Encouraging resources for pastors, ministry leaders, and servants who lead with humility.",
    accent: "from-[#22304e] via-[#465d85] to-[#decfba]",
  },
  {
    slug: "sermons",
    name: "Sermons",
    shortDescription: "Preaching, exposition, and pastoral wisdom.",
    description:
      "Collections and guides that strengthen expository preaching and Gospel proclamation.",
    accent: "from-[#4f2b25] via-[#81574b] to-[#f0e3d0]",
  },
  {
    slug: "family-marriage",
    name: "Family & Marriage",
    shortDescription: "Christ-centered wisdom for families.",
    description:
      "Books for marriage, parenting, and household discipleship with tenderness and truth.",
    accent: "from-[#5e4334] via-[#95715c] to-[#f5ead9]",
  },
  {
    slug: "youth",
    name: "Youth",
    shortDescription: "Discipleship for students and young adults.",
    description:
      "Fresh, faithful books helping younger readers follow Jesus with courage and conviction.",
    accent: "from-[#153244] via-[#3f6175] to-[#d6e4e8]",
  },
  {
    slug: "children",
    name: "Children",
    shortDescription: "Story-rich books for young hearts.",
    description:
      "Warm, trustworthy Christian books and story Bibles for children and families.",
    accent: "from-[#7f5d42] via-[#b08863] to-[#f4e8d2]",
  },
  {
    slug: "worship-music",
    name: "Worship & Music",
    shortDescription: "Resources for singing and gathered worship.",
    description:
      "Song books and worship resources for churches, small groups, and home fellowship.",
    accent: "from-[#203441] via-[#4d6776] to-[#dde7ea]",
  },
  {
    slug: "evangelism",
    name: "Evangelism",
    shortDescription: "Gospel witness with grace and courage.",
    description:
      "Books to equip believers to share Christ clearly and compassionately in Myanmar and beyond.",
    accent: "from-[#4a3026] via-[#80553f] to-[#f2ddc6]",
  },
  {
    slug: "myanmar-books",
    name: "Myanmar Books",
    shortDescription: "စာဖတ်ရှုရန် မြန်မာဘာသာရင်းနှီးသည့် ခရစ်ယာန်စာအုပ်များ။",
    description:
      "Myanmar-language Christian books written and translated for churches, families, and individual readers.",
    accent: "from-[#283650] via-[#44567c] to-[#ded6c5]",
  },
  {
    slug: "english-books",
    name: "English Books",
    shortDescription: "Trusted Gospel resources in English.",
    description:
      "English-language books for pastors, students, and readers who want faithful theological depth.",
    accent: "from-[#37443c] via-[#61715d] to-[#e6ddcc]",
  },
];

export const books: Book[] = [
  {
    id: "book-01",
    slug: "light-for-the-weary-soul",
    title: "နွမ်းလျသောဝိညာဉ်အတွက် အလင်း",
    author: "Daw Esther Lwin",
    price: 18500,
    currency: "MMK",
    stripeAmount: 14,
    stripeCurrency: "usd",
    description:
      "A gentle Myanmar devotional for believers who long to rest in Christ through prayer, Scripture, and quiet trust.",
    shortDescription:
      "A 40-day Myanmar devotional for seasons of waiting, grief, and renewed hope.",
    language: "Myanmar",
    categories: ["devotional", "prayer", "myanmar-books"],
    stock: 18,
    featured: true,
    newArrival: true,
    specialCollection: "Lenten Reading",
    pages: 212,
    format: "Paperback",
    isbn: "978-1-955001-01-7",
    publishedYear: 2025,
    coverTheme: {
      background: "#21324e",
      foreground: "#f4ecdd",
      accent: "#caa56a",
    },
  },
  {
    id: "book-02",
    slug: "grace-for-the-quiet-hour",
    title: "Grace for the Quiet Hour",
    author: "Miriam Clarke",
    price: 26000,
    currency: "MMK",
    stripeAmount: 19,
    stripeCurrency: "usd",
    description:
      "Short meditations anchored in the Gospel, written for readers who want a calm and nourishing daily rhythm.",
    shortDescription:
      "Daily readings with Scripture, prayer prompts, and gentle pastoral reflection.",
    language: "English",
    categories: ["devotional", "christian-living", "english-books"],
    stock: 14,
    featured: true,
    bestSeller: true,
    pages: 288,
    format: "Hardcover",
    isbn: "978-1-955001-02-4",
    publishedYear: 2024,
    coverTheme: {
      background: "#7a5b39",
      foreground: "#f8f2e8",
      accent: "#21324e",
    },
  },
  {
    id: "book-03",
    slug: "transforming-prayer-myanmar",
    title: "ဘဝပြောင်းလဲစေသော ဆုတောင်းခြင်း",
    author: "Rev. Naw Htoo",
    price: 22000,
    currency: "MMK",
    stripeAmount: 16,
    stripeCurrency: "usd",
    description:
      "A practical guide to personal and congregational prayer, with Burmese-friendly examples and Scripture-rich encouragement.",
    shortDescription:
      "A prayer guide for believers, small groups, and churches across Myanmar.",
    language: "Myanmar",
    categories: ["prayer", "myanmar-books", "christian-living"],
    stock: 10,
    bestSeller: true,
    pages: 244,
    format: "Paperback",
    isbn: "978-1-955001-03-1",
    publishedYear: 2023,
    coverTheme: {
      background: "#355160",
      foreground: "#f3ece1",
      accent: "#d8b274",
    },
  },
  {
    id: "book-04",
    slug: "kingdom-foundations",
    title: "Kingdom Foundations",
    author: "Dr. Stephen Hale",
    price: 31500,
    currency: "MMK",
    stripeAmount: 22,
    stripeCurrency: "usd",
    description:
      "An accessible introduction to core Christian doctrine for readers who want theological depth without unnecessary complexity.",
    shortDescription:
      "Readable theology covering God, salvation, the church, and Christian hope.",
    language: "English",
    categories: ["theology", "bible-study", "english-books"],
    stock: 8,
    featured: true,
    pages: 352,
    format: "Hardcover",
    isbn: "978-1-955001-04-8",
    publishedYear: 2025,
    coverTheme: {
      background: "#2f2540",
      foreground: "#f5ecde",
      accent: "#b9945a",
    },
  },
  {
    id: "book-05",
    slug: "family-built-by-faith",
    title: "ယုံကြည်ခြင်းဖြင့် မိသားစုတည်ဆောက်ခြင်း",
    author: "U Timothy Zaw",
    price: 24500,
    currency: "MMK",
    stripeAmount: 18,
    stripeCurrency: "usd",
    description:
      "A warm and practical book on marriage, parenting, and household worship shaped by Scripture and Myanmar family life.",
    shortDescription:
      "Biblical encouragement for marriage, parenting, and family discipleship.",
    language: "Myanmar",
    categories: ["family-marriage", "christian-living", "myanmar-books"],
    stock: 12,
    bestSeller: true,
    pages: 268,
    format: "Paperback",
    isbn: "978-1-955001-05-5",
    publishedYear: 2024,
    coverTheme: {
      background: "#604736",
      foreground: "#fbf2e7",
      accent: "#d3af78",
    },
  },
  {
    id: "book-06",
    slug: "shepherd-hearts-for-young-leaders",
    title: "Shepherd Hearts for Young Leaders",
    author: "Jonathan Price",
    price: 27500,
    currency: "MMK",
    stripeAmount: 20,
    stripeCurrency: "usd",
    description:
      "A leadership book rooted in character, service, and Gospel humility for youth leaders and campus ministries.",
    shortDescription:
      "Christlike leadership for youth workers, students, and ministry teams.",
    language: "English",
    categories: ["leadership", "youth", "english-books"],
    stock: 9,
    newArrival: true,
    pages: 236,
    format: "Paperback",
    isbn: "978-1-955001-06-2",
    publishedYear: 2025,
    coverTheme: {
      background: "#243550",
      foreground: "#f5efe2",
      accent: "#d6b06f",
    },
  },
  {
    id: "book-07",
    slug: "john-gospel-study-guide",
    title: "ရှင်ယောဟန်ဝတ္တု လေ့လာမှုလမ်းညွှန်",
    author: "Pastor Simon Aung",
    price: 19800,
    currency: "MMK",
    stripeAmount: 15,
    stripeCurrency: "usd",
    description:
      "A chapter-by-chapter study guide through the Gospel of John with questions for personal study and group discussion.",
    shortDescription:
      "A Myanmar Bible study guide through the Gospel of John.",
    language: "Myanmar",
    categories: ["bible-study", "myanmar-books", "sermons"],
    stock: 22,
    featured: true,
    pages: 190,
    format: "Paperback",
    isbn: "978-1-955001-07-9",
    publishedYear: 2025,
    coverTheme: {
      background: "#182b46",
      foreground: "#f3ebdd",
      accent: "#af8d5b",
    },
  },
  {
    id: "book-08",
    slug: "songs-for-the-pilgrim-church",
    title: "Songs for the Pilgrim Church",
    author: "Rachel Monroe",
    price: 22500,
    currency: "MMK",
    stripeAmount: 16,
    stripeCurrency: "usd",
    description:
      "A reflective resource for churches seeking to shape gathered worship with theological depth and pastoral wisdom.",
    shortDescription:
      "On worship, singing, liturgy, and forming a Christ-centered church culture.",
    language: "English",
    categories: ["worship-music", "theology", "english-books"],
    stock: 7,
    pages: 214,
    format: "Hardcover",
    isbn: "978-1-955001-08-6",
    publishedYear: 2023,
    coverTheme: {
      background: "#203746",
      foreground: "#f7f0e5",
      accent: "#d2b06d",
    },
  },
  {
    id: "book-09",
    slug: "children-of-the-good-shepherd",
    title: "Children of the Good Shepherd",
    author: "Hannah Rees",
    price: 17200,
    currency: "MMK",
    stripeAmount: 13,
    stripeCurrency: "usd",
    description:
      "Illustrated Bible stories for children, designed for bedtime reading, family devotion, and Sunday school gifting.",
    shortDescription:
      "A warm story-rich Christian book for children and families.",
    language: "English",
    categories: ["children", "english-books"],
    stock: 17,
    bestSeller: true,
    pages: 128,
    format: "Hardcover",
    isbn: "978-1-955001-09-3",
    publishedYear: 2024,
    coverTheme: {
      background: "#7d5e43",
      foreground: "#fff7ec",
      accent: "#304255",
    },
  },
  {
    id: "book-10",
    slug: "gospel-hope-in-uncertain-days",
    title: "Gospel Hope in Uncertain Days",
    author: "Caleb Mercer",
    price: 23500,
    currency: "MMK",
    stripeAmount: 17,
    stripeCurrency: "usd",
    description:
      "Pastoral essays for readers navigating anxiety, instability, and suffering while learning to cling to the promises of Christ.",
    shortDescription:
      "Gospel encouragement for seasons of uncertainty and endurance.",
    language: "English",
    categories: ["christian-living", "evangelism", "english-books"],
    stock: 11,
    newArrival: true,
    pages: 208,
    format: "Paperback",
    isbn: "978-1-955001-10-9",
    publishedYear: 2025,
    coverTheme: {
      background: "#495b39",
      foreground: "#f7f0e5",
      accent: "#c7a469",
    },
  },
  {
    id: "book-11",
    slug: "understanding-pauls-letters",
    title: "ရှင်ပေါလု၏ စာများကို နားလည်ခြင်း",
    author: "Saw Daniel Hser",
    price: 28500,
    currency: "MMK",
    stripeAmount: 21,
    stripeCurrency: "usd",
    description:
      "A rich but readable introduction to Paul's letters, with historical context, doctrine, and practical reflection in Myanmar language.",
    shortDescription:
      "A Myanmar theology and Bible study guide to the letters of Paul.",
    language: "Myanmar",
    categories: ["theology", "bible-study", "myanmar-books"],
    stock: 6,
    featured: true,
    pages: 324,
    format: "Hardcover",
    isbn: "978-1-955001-11-6",
    publishedYear: 2024,
    coverTheme: {
      background: "#2d2742",
      foreground: "#f4ecdf",
      accent: "#d3b37b",
    },
  },
  {
    id: "book-12",
    slug: "everyday-discipleship-for-yangon",
    title: "Everyday Discipleship for Yangon",
    author: "Naomi Ellis",
    price: 21200,
    currency: "MMK",
    stripeAmount: 15,
    stripeCurrency: "usd",
    description:
      "A city-aware guide for young adults learning to follow Jesus in work, study, friendship, and witness.",
    shortDescription:
      "Discipleship reflections for young adults in busy urban life.",
    language: "English",
    categories: ["youth", "christian-living", "evangelism", "english-books"],
    stock: 13,
    newArrival: true,
    pages: 176,
    format: "Paperback",
    isbn: "978-1-955001-12-3",
    publishedYear: 2025,
    coverTheme: {
      background: "#2f4952",
      foreground: "#f9f1e4",
      accent: "#cda56c",
    },
  },
  {
    id: "book-13",
    slug: "sermons-of-living-hope",
    title: "အသက်ရှင်သောမျှော်လင့်ခြင်း တရားဟောချက်များ",
    author: "Rev. Paul Thant",
    price: 23800,
    currency: "MMK",
    stripeAmount: 17,
    stripeCurrency: "usd",
    description:
      "A curated collection of pastoral sermons proclaiming Christ, repentance, grace, and hope for the church in difficult times.",
    shortDescription:
      "Myanmar sermon collection focused on Christ and living hope.",
    language: "Myanmar",
    categories: ["sermons", "myanmar-books", "evangelism"],
    stock: 15,
    pages: 256,
    format: "Paperback",
    isbn: "978-1-955001-13-0",
    publishedYear: 2023,
    coverTheme: {
      background: "#4a2f28",
      foreground: "#fbf2e6",
      accent: "#d0a66b",
    },
  },
  {
    id: "book-14",
    slug: "rhythms-of-faithful-home",
    title: "Rhythms of a Faithful Home",
    author: "Bethany Cole",
    price: 24800,
    currency: "MMK",
    stripeAmount: 18,
    stripeCurrency: "usd",
    description:
      "A thoughtful guide to household worship, hospitality, and Christian habits that shape peace in the home.",
    shortDescription:
      "Simple liturgies and habits for a Christ-centered family home.",
    language: "English",
    categories: ["family-marriage", "devotional", "english-books"],
    stock: 9,
    featured: true,
    pages: 232,
    format: "Hardcover",
    isbn: "978-1-955001-14-7",
    publishedYear: 2025,
    coverTheme: {
      background: "#6e5640",
      foreground: "#fcf4e8",
      accent: "#294058",
    },
  },
];

export const testimonials: Testimonial[] = [
  {
    name: "May Thazin",
    location: "Yangon",
    quote:
      "Beacon Bookstore feels peaceful and trustworthy. I found Myanmar devotionals for my mother and an English theology book for our small group in one place.",
  },
  {
    name: "Ko Aung Min",
    location: "Mandalay",
    quote:
      "The book pages are easy to read on mobile, and the recommendations feel carefully chosen for church life rather than random bestsellers.",
  },
  {
    name: "Naw Paw Eh",
    location: "Taunggyi",
    quote:
      "I appreciate the mix of Burmese and English titles. It makes it easier for our family to read, study, and give meaningful gifts.",
  },
];

export const collections: Collection[] = [
  {
    slug: "lent-and-prayer",
    title: "Lent & Prayer",
    description: "Quiet reading for repentance, reflection, and renewed hope.",
    categorySlugs: ["prayer", "devotional"],
  },
  {
    slug: "church-leadership",
    title: "Church Leadership",
    description:
      "Books for pastors, youth leaders, and servants shaping healthy ministries.",
    categorySlugs: ["leadership", "sermons", "theology"],
  },
  {
    slug: "family-shelf",
    title: "Family Shelf",
    description:
      "Trusted books for marriage, children, household worship, and gentle discipleship at home.",
    categorySlugs: ["family-marriage", "children", "devotional"],
  },
];

export function getAllBooks() {
  return books;
}

export function getAllCategories() {
  return categories;
}

export function getBookBySlug(slug: string) {
  return books.find((book) => book.slug === slug);
}

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getBooksByCategory(slug: string) {
  return books.filter((book) => book.categories.includes(slug));
}

export function getFeaturedBooks() {
  return books.filter((book) => book.featured).slice(0, 4);
}

export function getNewArrivals() {
  return books.filter((book) => book.newArrival).slice(0, 4);
}

export function getBestSellers() {
  return books.filter((book) => book.bestSeller).slice(0, 4);
}

export function getRelatedBooks(book: Book) {
  return books
    .filter(
      (candidate) =>
        candidate.id !== book.id &&
        candidate.categories.some((category) => book.categories.includes(category)),
    )
    .slice(0, 4);
}

function roundToNearestHundred(value: number) {
  return Math.max(1000, Math.round(value / 100) * 100);
}

export function getBookPurchaseOptions(book: Book): PurchaseOption[] {
  const pdfPrice = roundToNearestHundred(book.price * 0.62);

  return [
    {
      key: "print",
      label: `${book.format} Book`,
      formatLabel: book.format,
      price: book.price,
      currency: book.currency,
      stripeAmount: book.stripeAmount,
      stripeCurrency: book.stripeCurrency,
      stock: book.stock,
      deliveryType: "physical",
      note: "Printed copy shipped across Myanmar.",
    },
    {
      key: "pdf",
      label: "PDF Download",
      formatLabel: "Digital PDF",
      price: pdfPrice,
      currency: book.currency,
      stripeAmount: Math.max(6, book.stripeAmount - 5),
      stripeCurrency: book.stripeCurrency,
      stock: null,
      deliveryType: "digital",
      note: "Digital PDF delivered to the signed-in account after purchase.",
    },
  ];
}

export function getPurchaseOption(
  book: Book,
  variant: PurchaseVariant = "print",
) {
  return (
    getBookPurchaseOptions(book).find((option) => option.key === variant) ??
    getBookPurchaseOptions(book)[0]
  );
}

export function getLowestBookPrice(book: Book) {
  return Math.min(...getBookPurchaseOptions(book).map((option) => option.price));
}

export function queryBooks({
  search,
  category,
  language,
  sort,
}: {
  search?: string;
  category?: string;
  language?: string;
  sort?: string;
}) {
  const normalizedSearch = search?.trim().toLowerCase();

  const filtered = books.filter((book) => {
    const matchesSearch =
      !normalizedSearch ||
      [
        book.title,
        book.author,
        book.shortDescription,
        book.description,
        ...book.categories,
      ]
        .join(" ")
        .toLowerCase()
        .includes(normalizedSearch);

    const matchesCategory = !category || book.categories.includes(category);
    const matchesLanguage = !language || book.language === language;

    return matchesSearch && matchesCategory && matchesLanguage;
  });

  const sorted = [...filtered];

  switch (sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "title":
      sorted.sort((a, b) => a.title.localeCompare(b.title));
      break;
    case "newest":
      sorted.sort((a, b) => b.publishedYear - a.publishedYear);
      break;
    default:
      sorted.sort((a, b) => {
        const scoreA = Number(Boolean(a.featured)) + Number(Boolean(a.bestSeller));
        const scoreB = Number(Boolean(b.featured)) + Number(Boolean(b.bestSeller));
        return scoreB - scoreA;
      });
  }

  return sorted;
}

