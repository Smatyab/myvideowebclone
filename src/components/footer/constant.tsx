import { FaXTwitter } from "react-icons/fa6";
import { FaPinterest } from "react-icons/fa";
import { Instagram, Youtube } from "lucide-react";

export const pages = [
    { name: "Home", href: "/" },
    { name: "Contact Us", href: "/contact-us" },
    { name: "About Us", href: "/about-us" },
    { name: "Sitemap", href: "/html-sitemap" },
];

export const videoTemplates = [
    { label: "Wedding invitation video", link: "/wedding-invitation-video" },
    { label: "Engagement invitation video", link: "/engagement-invitation-video" },
    { label: "Birthday invitation video", link: "/birthday-invitation-video" },
    { label: "Baby Shower invitation video", link: "/baby-shower-invitation-video" },
    { label: "Anniversary invitation video", link: "/anniversary-invitation-video" },
    { label: "Pooja invitation video", link: "/pooja-invitation-video" },
    { label: "Naming Ceremony invitation video", link: "/naming-ceremony-invitation-video" },

];

export const social = [
    {
        name: "Instagram",
        href: "https://www.instagram.com/myvideoinvites/",
        icon: <Instagram size={18} />,
        title: "Instagram",
    },
    {
        name: "YouTube",
        href: "https://www.youtube.com/@myvideoinvites_7",
        icon: <Youtube size={18} />,
        title: "YouTube",
    },
    {
        name: "Pinterest",
        href: "https://in.pinterest.com/myvideoinvites_7/",
        icon: <FaPinterest size={18} />,
        title: "Pinterest",
    },
    {
        name: "Twitter",
        href: "https://x.com/myvideoinvites_",
        icon: <FaXTwitter size={18} />,
        title: "Twitter",
    },
];

export const footerLinks = [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Use", href: "/terms-conditions" },
    { label: "Refund & Cancellation Policy", href: "/refund-policy" },
];