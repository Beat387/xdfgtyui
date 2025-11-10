import { Tractor, Globe, DollarSign, Package, type LucideIcon } from 'lucide-react';

export const siteConfig = {
    name: "Alharby Dates",
    description: "Premium Saudi dates from Madinah. Ajwa, Safawi, Sukkary Muftal & Rutab. USD pricing, export-grade quality, MOQ 50 kg. Request a wholesale quote or WhatsApp us.",
    contact: {
        whatsapp: "+966 53 017 2025",
        email: "Alharbyhassan54@gmail.com",
    },
    socials: {
        facebook: "https://www.facebook.com/Alharbydatesfarm",
        tiktok: "https://www.tiktok.com/@Alharbydatesfarm",
    }
};

export const navLinks = [
    { title: "Home", href: "/" },
    { title: "Shop", href: "/shop" },
    { title: "Packaging", href: "/packaging" },
    { title: "Wholesale", href: "/wholesale" },
    { title: "Pricing", href: "/pricing" },
    { title: "Price Calculator", href: "/price-calculator" },
    { title: "Worldwide Shipping Rates (SPL)", href: "/shipping-rates" },
    { title: "Nutrition", href: "/nutrition" },
    { title: "Our Farm", href: "/our-farm" },
    { title: "Policies", href: "/policies" },
    { title: "Contact", href: "/contact" },
];

export type Product = {
    name: string;
    slug: string;
    imageId: string;
    benefit: string;
    description: string;
    grades: string[];
    packSizes: string[];
    shortDescription: string;
};

export const products: Product[] = [
    {
        name: "Ajwa Dates",
        slug: "ajwa",
        imageId: "ajwa-dates",
        benefit: "Known for its soft, fruity, and dark texture, held in high esteem.",
        description: "A celebrated variety from Madinah, Ajwa dates are distinguished by their unique round shape and deep crimson, almost black, color. They offer a delightful blend of softness and a mildly sweet, prune-like flavor, making them a prized delicacy.",
        grades: ["Grade 1", "Grade 2"],
        packSizes: ["1 kg pouch", "5 kg carton", "10 kg carton"],
        shortDescription: "Flavor: Mildly sweet, prune-like. Texture: Soft, fleshy. Origin: Madinah."
    },
    {
        name: "Safawi Dates",
        slug: "safawi",
        imageId: "safawi-dates",
        benefit: "A soft, chewy date with a sweet flavor.",
        description: "Safawi dates are a soft, semi-dried date variety, characteristically identified by their particular deep black color, length, and medium size. They share similarities with Ajwa dates in terms of their refined texture and taste.",
        grades: ["Grade 1", "Grade 2"],
        packSizes: ["1 kg pouch", "5 kg carton", "10 kg carton"],
        shortDescription: "Flavor: Sweet, rich. Texture: Soft, chewy. Origin: Madinah."
    },
    {
        name: "Sukkary Muftal Dates",
        slug: "sukkary-muftal",
        imageId: "sukkary-muftal-dates",
        benefit: "Crisp, sweet, and perfect for a natural energy boost.",
        description: "Sukkary dates, often called 'Royal Dates', are famous for their golden, light, and melt-in-your-mouth quality. The Muftal variety is firm and crisp, offering a unique sweetness that is both satisfying and not overpowering.",
        grades: ["Grade 1", "Grade 2"],
        packSizes: ["1 kg pouch", "5 kg carton", "10 kg carton"],
        shortDescription: "Flavor: Very sweet, caramel-like. Texture: Crisp, firm. Origin: Al-Qassim."
    },
    {
        name: "Sukkary Rutab Dates",
        slug: "sukkary-rutab",
        imageId: "sukkary-rutab-dates",
        benefit: "Fresh and soft, a true melt-in-your-mouth experience.",
        description: "The Rutab stage of Sukkary dates is when they are fresh, soft, and exceptionally moist. They are incredibly sweet and creamy, offering a luxurious experience. Best stored refrigerated to maintain freshness.",
        grades: ["Grade 1", "Grade 2"],
        packSizes: ["1 kg pouch", "5 kg carton", "10 kg carton"],
        shortDescription: "Flavor: Extra sweet, juicy. Texture: Soft, moist, creamy. Origin: Al-Qassim."
    },
    {
        name: "Medjool Dates",
        slug: "medjool",
        imageId: "medjool-dates",
        benefit: "Large, sweet, and succulent, often called the 'King of Dates'.",
        description: "Medjool dates are revered for their large size, soft texture, and rich, caramel-like taste. They are plump and juicy, making them an excellent choice for eating fresh or for use in gourmet recipes.",
        grades: ["Grade 1", "Grade 2"],
        packSizes: ["1 kg pouch", "5 kg carton", "10 kg carton"],
        shortDescription: "Flavor: Rich, caramel-like. Texture: Soft, succulent. Origin: Palestine."
    },
];

type WhyChooseUs = {
    icon: LucideIcon;
    title: string;
    description: string;
};

export const whyChooseUs: WhyChooseUs[] = [
    { icon: Tractor, title: "Farm-Direct", description: "Freshness guaranteed, from our palms to your hands." },
    { icon: Globe, title: "Export-Ready", description: "We meet international standards for global shipping." },
    { icon: DollarSign, title: "USD Pricing", description: "Transparent and stable pricing for our partners." },
    { icon: Package, title: "Pack as You Request", description: "Custom packaging solutions to fit your brand." },
];

export const packagingOptions = [
    { title: "Retail Pouches", description: "Convenient, resealable pouches in 1 kg, 500g and 250g sizes.", imageId: "packaging-pouch" },
    { title: "Bulk Cartons", description: "Sturdy cartons for wholesale, available in 5 kg and 10 kg.", imageId: "packaging-carton" },
    { title: "Private Label", description: "Your brand, our premium dates. We work with you on custom designs.", imageId: "packaging-private-label" },
];

export const pricing = [
    { variety: "Ajwa", grade1: "$7.47", grade2: "$4.80" },
    { variety: "Safawi", grade1: "$4.53", grade2: "$3.47" },
    { variety: "Sukkary Muftal", grade1: "$5.00", grade2: "$3.52" },
    { variety: "Sukkary Rutab (Fresh/Soft)", grade1: "$4.20", grade2: "$3.47" },
    { variety: "Medjool", grade1: "Request Price", grade2: "Request Price" },
];

export const nutritionInfo = {
    title: "General Nutrition Profile per 100g",
    panel: [
        { nutrient: "Energy", value: "277 kcal" },
        { nutrient: "Carbohydrates", value: "75 g" },
        { nutrient: "Fiber", value: "7 g" },
        { nutrient: "Protein", value: "1.8 g" },
        { nutrient: "Fat", value: "0.2 g" },
    ],
    minerals: "Potassium, Magnesium, Copper, Manganese, Iron",
    vitamins: "B-complex, Vitamin K",
    antioxidants: "Rich in antioxidants",
    benefits: [
        "Dietary fiber supports healthy digestion.",
        "A great source of natural energy.",
        "Potassium helps maintain electrolyte balance.",
    ]
};

export const policies = [
    {
        title: "Terms of Use",
        content: "By using our website, you agree to all terms and policies listed below. We may modify or update these terms at any time without prior notice. Using the website for illegal purposes or in ways that may harm the store’s reputation or customers is strictly prohibited."
    },
    {
        title: "Privacy Policy",
        content: "We are committed to protecting your privacy. Personal data is collected only to process transactions, ship orders, and improve service. We do not share customer data with third parties except when necessary to complete an order or when required by law."
    },
    {
        title: "Shipping & Delivery Policy",
        content: "We offer free worldwide shipping. Orders are processed within 1–3 business days after confirmation. Delivery time varies by destination. Once dispatched, delays caused by customs are outside our control."
    },
    {
        title: "Return & Exchange Policy",
        content: "Returns or exchanges are accepted within 3 days of receipt if the product is defective or significantly different from the description. Products must be unopened and unused to maintain food safety. After the specified period, refunds are not available. Contact us with your order number and photos."
    },
    {
        title: "Payment Policy",
        content: "We accept bank transfer, credit/debit cards, and cash on delivery (where available). All prices are in USD. A 15% tax is applied to all orders. For orders delivered inside Saudi Arabia, an additional VAT may apply."
    },
    {
        title: "Dates Sales & Quality Terms",
        content: "• Dates are classified by quality: Grade 1, Grade 2 based on approved standards. • Dates are stored under optimal conditions until delivery. • Customers are responsible for proper storage in a cool, dry place after receipt; Sukkary Rutab is best kept refrigerated. • Prices are listed in the official file and updated periodically. • Minimum order quantity (MOQ) is 50 kg unless otherwise agreed. • Packaging can be customized as per your request."
    }
];

export const incoterms = ["FOB", "CIF", "DDP"];

export type ShippingRate = {
    Country: string;
    '1-10 kg (SAR)': string;
    '10-20 kg (SAR)': string;
    '20-30 kg (SAR)': string;
};
