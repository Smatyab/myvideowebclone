import {
Bookmark,
BookOpen,
Briefcase,
Clock,
PlayCircle,
Send,
User,
Video,
Zap
} from 'lucide-react';

export interface FAQItem {
    question: string;
    answer: string;
}

export interface TestimonialItem {
    name: string;
    role?: string;
    location?: string;
    earning?: string;
    review: string;
    rating?: number;
    avatar?: string;
    time?: string;
}

export interface PricingPlan {
    id: string;
    name: string;
    badge?: string;
    popular?: boolean;
    price: number;
    actualPrice: number;
    priceString: string;
    actualPriceString: string;
    features: string[];
    btnText: string;
}

export interface ActionTemplate {
    id: number;
    title: string;
    category: string;
    image: string;
    video?: string;
}

export interface BenefitItem {
    icon: any;
    title: string;
    description: string;
}

export interface BonusItem {
    icon: any;
    title: string;
    value?: string;
    badge?: string;
}

export const heroBadges = [
    { text: "Instant Download" },
    { text: "500+ Video Templates" },
    { text: "Commercial License" },
    { text: "Lifetime Access" }
];

export const creatorBenefits: BenefitItem[] = [
    {
        icon: Clock,
        title: "Save 4-6 Hours Per Project",
        description: "Need ready-to-edit premium templates for client orders?"
    },
    {
        icon: Briefcase,
        title: "Charge ₹2,000 - ₹5,000+ Per Invite",
        description: "Want to spend less time editing every invitation?"
    },
    {
        icon: Zap,
        title: "No Pro AE Skills Needed",
        description: "Want trending AI 3D designs that help you charge more?"
    }
];

export const bundleFeatures = [
    {
        title: "AI 3D Wedding Invites",
        description: "2026's most trending style, clients get impressed instantly"
    },
    {
        title: "3D Motion & 2D Styles",
        description: "options for every client budget"
    },
    {
        title: "Caricature Style Invites",
        description: "unique & personalised, charge more per order"
    },
    {
        title: "Wedding, Haldi, Mehndi, Engagement, Sangeet, Reception",
        description: "one pack, the whole function covered"
    },
    {
        title: "Birthday, Baby Shower & House Warming",
        description: "extra income all year round"
    }
];

export const worksOnSoftware = [
    { name: "Canva", tag: "Ca", bg: "bg-[#00C4CC]", text: "text-white" },
    { name: "Premiere Pro", tag: "Pr", bg: "bg-[#7c4dff]", text: "text-white" },
    { name: "After Effects", tag: "Ae", bg: "bg-[#b388ff]", text: "text-[#3B2023]" },
    { name: "Alight Motion", tag: "Am", bg: "bg-[#4a148c]", text: "text-white" },
];

export const includedBonusItems = [
    {
        icon: Video,
        title: "30+ Wedding highlight, cinematic teaser & reels — project files"
    },
    {
        icon: BookOpen,
        title: "2,000+ latest album designing PSDs (12×36, 12×18)"
    },
    {
        icon: User,
        title: "400+ Caricature PNGs"
    },
    {
        icon: Bookmark,
        title: "Client Getting Guide"
    },
    {
        icon: PlayCircle,
        title: "Step-by-step Tutorials"
    },
    {
        icon: Send,
        title: "Lifetime Access + WhatsApp Support"
    }
];

export const extraBonuses = [
    {
        tag: "Cp",
        tagBg: "bg-[#B8860B] text-white",
        title: "Canva Pro",
        subtitle: "1 Year FREE — Worth ₹3,999",
        badge: "FREE",
        border: "border-amber-400 bg-amber-50/40"
    },
    {
        tag: "Ai",
        tagBg: "bg-[#EFE6DC] text-[#3B2023]",
        title: "Adobe zip files",
        subtitle: "PR, AE, PS (2026, Windows)",
        border: "border-gray-200 bg-white"
    }
];

export const GALLERY_VIDEOS = [
    "https://media.myvideoinvites.com/uploadedFiles/video_file/4432e89f69f6bccdaa9f594eea09d213b11433d51784869658.mp4",
    "https://media.myvideoinvites.com/uploadedFiles/video_file/919fdb542833ca9d4a8b1dcade23ddf8259890751782907753.mp4",
    "https://media.myvideoinvites.com/uploadedFiles/video_file/db8ed1bd85c6ec07e072b735660e5247d120da7d1783312871.mp4",
    "https://media.myvideoinvites.com/uploadedFiles/video_file/11ec05ae6bf339cbcc92839a9c29eb2a63abebdf1784875715.mp4",
    "https://media.myvideoinvites.com/uploadedFiles/video_file/9a2fddd8b23c33be919baec9d940d182860a082a1783326878.mp4",
    "https://media.myvideoinvites.com/uploadedFiles/video_file/6c5bd3ec72bbf334eacd161b0c006b0ab79a6d0e1784701819.mp4",
    "https://media.myvideoinvites.com/uploadedFiles/video_file/db8b9fa00994c38c7d9651fddef940dd7145f5291774865807.mp4",
    "https://media.myvideoinvites.com/uploadedFiles/video_file/04c9f7674342b5e5acc888ddb45946b32f411e661778913485.mp4",
];

export const actionTemplates: ActionTemplate[] = [
    {
        id: 1,
        title: "Royal Heritage Palace",
        category: "Royal Theme",
        image: "https://media.myvideoinvites.com/uploadedFiles/video_file/db8ed1bd85c6ec07e072b735660e5247d120da7d1783312871.webp",
        video: "https://media.myvideoinvites.com/uploadedFiles/video_file/db8ed1bd85c6ec07e072b735660e5247d120da7d1783312871.mp4"
    },
    {
        id: 2,
        title: "Cute Indian Caricature",
        category: "Caricature Theme",
        image: "https://media.myvideoinvites.com/uploadedFiles/video_file/4432e89f69f6bccdaa9f594eea09d213b11433d51784869658.webp",
        video: "https://media.myvideoinvites.com/uploadedFiles/video_file/4432e89f69f6bccdaa9f594eea09d213b11433d51784869658.mp4"
    },
    {
        id: 3,
        title: "Floral Pastel Romance",
        category: "Floral Theme",
        image: "https://media.myvideoinvites.com/uploadedFiles/video_file/11ec05ae6bf339cbcc92839a9c29eb2a63abebdf1784875715.webp",
        video: "https://media.myvideoinvites.com/uploadedFiles/video_file/11ec05ae6bf339cbcc92839a9c29eb2a63abebdf1784875715.mp4"
    },
    {
        id: 4,
        title: "Traditional Ganesha Vivaah",
        category: "Traditional",
        image: "https://media.myvideoinvites.com/uploadedFiles/video_file/919fdb542833ca9d4a8b1dcade23ddf8259890751782907753.webp",
        video: "https://media.myvideoinvites.com/uploadedFiles/video_file/919fdb542833ca9d4a8b1dcade23ddf8259890751782907753.mp4"
    },
    {
        id: 5,
        title: "Golden Luxury Glitter",
        category: "Modern Theme",
        image: "https://media.myvideoinvites.com/uploadedFiles/video_file/9a2fddd8b23c33be919baec9d940d182860a082a1783326878.webp",
        video: "https://media.myvideoinvites.com/uploadedFiles/video_file/9a2fddd8b23c33be919baec9d940d182860a082a1783326878.mp4"
    }
];

export const editingSteps = [
    {
        step: "01",
        title: "Open in After Effects",
        description: "Open any template project file in Adobe After Effects (2020 or newer). No extra plugins needed."
    },
    {
        step: "02",
        title: "Replace Names & Dates",
        description: "Double click text layers to edit bride & groom names, event dates, venue details and timings."
    },
    {
        step: "03",
        title: "Drag & Drop Photos / Music",
        description: "Drop your client's couple photos, caricatures or background songs into marked placeholder comps."
    },
    {
        step: "04",
        title: "Export in 4K / Full HD",
        description: "Render high resolution vertical (9:16) video invite ready for WhatsApp, Instagram Reels & YouTube."
    }
];

export const creatorReviews: TestimonialItem[] = [
    {
        name: "Raj Wedding Studio",
        time: "10:24 AM",
        review: "After Effects templates quality ekdum premium hai. Client ko invite bahut pasand aaya aur editing bhi easy thi 🔥",
        rating: 5
    },
    {
        name: "Shree Digital Studio",
        time: "11:03 AM",
        review: "Wedding videos banana ab kaafi easy ho gaya. Templates ready-made hain aur clients ko premium look milta hai.",
        rating: 5
    },
    {
        name: "Creative Wedding Hub",
        time: "9:18 PM",
        review: "Templates ka collection bahut useful hai. Names, photos aur dates easily edit ho jate hain. Time bhi bahut save hua.",
        rating: 5
    },
    {
        name: "Royal Pixel Studio",
        time: "2:41 PM",
        review: "3 wedding invites deliver kar chuka hoon. Clients ko quality bahut pasand aayi aur ₹3,000+ per video charge kiya 😍",
        rating: 5
    }
];

export const pricingPlans: PricingPlan[] = [
    {
        id: "starter",
        name: "Starter Pack",
        price: 299,
        actualPrice: 1499,
        priceString: "₹299",
        actualPriceString: "₹1,499",
        popular: false,
        features: [
            "15 Wedding After Effects Templates",
            "Full HD 1080p Resolution Comps",
            "20+ Hindi & English Fonts Included",
            "Basic Step-by-Step Tutorial",
            "Personal Commercial License",
            "Instant WhatsApp & Email Download"
        ],
        btnText: "Get Starter Pack"
    },
    {
        id: "complete",
        name: "Complete Bundle",
        badge: "MOST POPULAR • 85% OFF",
        popular: true,
        price: 499,
        actualPrice: 4999,
        priceString: "₹499",
        actualPriceString: "₹4,999",
        features: [
            "All 500+ Video Invitation Templates",
            "Ultra HD 4K & 1080p Vertical Compositions",
            "100+ Hindi & English Typography Fonts",
            "400+ Caricature PNGs & Graphic Assets",
            "2,000+ Album Designing PSDs",
            "Canva Pro (1 Year) & Adobe Project Files",
            "Full Video Tutorials + Step-by-Step PDF",
            "Commercial License (Unlimited Client Work)",
            "Lifetime Access & Free Future Updates"
        ],
        btnText: "Get Complete Bundle"
    },
    {
        id: "agency",
        name: "Agency License",
        badge: "FOR STUDIOS & TEAMS",
        popular: false,
        price: 799,
        actualPrice: 7999,
        priceString: "₹799",
        actualPriceString: "₹7,999",
        features: [
            "Everything in Complete Bundle",
            "Raw AE Project Files & Uncompressed Stems",
            "Premiere Pro MOGRT Templates Included",
            "Multi-User License (Up to 5 Editors)",
            "Priority 24/7 WhatsApp & Call Support",
            "Client Pitch Deck & Pricing Calculator"
        ],
        btnText: "Get Agency License"
    }
];

export const faqs: FAQItem[] = [
    {
        question: "What software do I need to use these templates?",
        answer: "You can use Canva, Premiere Pro, After Effects CC 2020+, or Alight Motion! No third-party paid plugins (like Element 3D, Particular, or Optical Flares) are required. All animations and effects are 100% native."
    },
    {
        question: "I am a beginner with no AE experience. Can I still use this?",
        answer: "Yes, absolutely! We include a beginner-friendly step-by-step video tutorial and a PDF walkthrough showing how to install fonts, open projects, swap names/dates/photos, and export high quality 4K video in minutes."
    },
    {
        question: "How will I receive the files after payment?",
        answer: "Immediately upon payment, you will get an instant download link on screen, as well as on your WhatsApp and Email. You get lifetime Google Drive access to download whenever you want."
    },
    {
        question: "Can I use these templates for commercial client work?",
        answer: "Yes! The pack includes a full Commercial License, meaning you can edit, export, and sell unlimited wedding invitation videos to your clients and keep 100% of your earnings."
    },
    {
        question: "Are Hindi fonts and music tracks included in the pack?",
        answer: "Yes, 100+ premium wedding fonts (including Hindi/Devanagari calligraphy & English luxury serif fonts) and royalty-free background music tracks with sound effect stems are included in the bundle."
    },
    {
        question: "Do these templates work on both Windows and Mac?",
        answer: "Yes! Project files and assets are cross-platform and work identically on both Windows and macOS systems."
    },
    {
        question: "What if I face any issue while editing?",
        answer: "We offer dedicated customer support via WhatsApp and Email. Our team is ready to assist you with any questions or troubleshooting."
    }
];

export const afterEffectsWeddingConstant = {
    heroBadges,
    creatorBenefits,
    bundleFeatures,
    worksOnSoftware,
    includedBonusItems,
    extraBonuses,
    actionTemplates,
    editingSteps,
    creatorReviews,
    pricingPlans,
    faqs
};
