"use client";
import { IUserBase } from '@/interface/iUser';
import { RootState } from '@/redux';
import api from '@/services/api';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';
import { useSelector } from 'react-redux';
import { ALink, Box, BR, Button, Input, Label, Li, Span, Textarea, Typography, Ul } from '@/components/ui-elements';
import { getPublicDomain, handleClickWhatsapp, handleEmailClick, isMobileDevice, handleSupportWhatsapp, handleCustomOrderWhatsapp } from '@/utils/utils';
import CustomHead from '@/components/seo-meta/CustomHead';
import Footer from '@/components/footer/Footer';
import { Heart, Instagram, MapPin, Phone, Send, Star, Youtube, Clock, Mail, Sparkles, UserRound } from 'lucide-react';
import { FaPinterest } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import PhoneInputField from "@/components/ui-elements/PhoneInputField";
import { parsePhoneNumber } from "react-phone-number-input";

export interface ISystemInfo {
    language: string;
    screenResolution: string;
    deviceMemory: number | "unknown";
    cpuCores: number | "unknown";
    touchSupport: boolean;
    userAgentData: IUserAgentData | string | null;
    online: boolean;
    timezone: string;
}

interface IUserAgentBrand {
    brand: string;
    version: string;
}

interface IUserAgentData {
    brands: IUserAgentBrand[];
    mobile: boolean;
    platform: string;
}

const CONTACT_EMAIL = "support@myvideoinvites.com";
const CONTACT_PHONE_TEL = "tel:+919274578205";
const CONTACT_PHONE_LABEL = "+91 92745 78205";

export default function ContactUs({ addHideFooter }: { addHideFooter: boolean }) {
    const userData: IUserBase | undefined = useSelector(
        (state: RootState) => state.actions.userInfo
    );
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
        mobile: "",
    });
    const [isMobile, setIsMobile] = useState(false);
    const [countryCode, setCountryCode] = useState<string>("in");
    useEffect((): void => {
        setIsMobile(isMobileDevice());
    }, []);

    const href = isMobile
        ? "tel:+919274578205"
        : handleClickWhatsapp();

    useEffect(() => {
        if (userData?.user) {
            const rawContact = userData.user.contact_no || userData.user.number || userData.user_details?.number || "";
            const cleanContact = (rawContact && rawContact.toString().trim().toLowerCase() !== "null") ? rawContact.toString().trim() : "";

            setFormData((prev) => ({
                ...prev,
                name: prev.name === "" ? (userData.user.name || "") : prev.name,
                email: prev.email === "" ? (userData.user.email || "") : prev.email,
                mobile: prev.mobile === "" ? cleanContact : prev.mobile,
            }));
        }
    }, [userData]);

    const getSystemInfo = () => {
        const nav = navigator as any;
        return {
            language: navigator.language,
            screenResolution: `${window.screen.width}x${window.screen.height}`,
            deviceMemory: nav.deviceMemory || "unknown",
            cpuCores: nav.hardwareConcurrency || "unknown",
            touchSupport: navigator.maxTouchPoints > 0,
            userAgentData: nav.userAgentData || null,
            online: navigator.onLine,
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
        };
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const contactUsWeb = () => {
        const nameTrimmed = formData.name.trim();
        const emailTrimmed = formData.email.trim();
        const messageTrimmed = formData.message.trim();

        if (!nameTrimmed) {
            toast.error("Please enter your name");
            return;
        }
        if (!emailTrimmed) {
            toast.error("Please enter your email address");
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
            toast.error("Please enter a valid email address");
            return;
        }
        if (!messageTrimmed) {
            toast.error("Please enter your message");
            return;
        }

        const mobileTrimmed = formData.mobile.trim();
        if (!mobileTrimmed) {
            toast.error("Please add your mobile number");
            return;
        }
        const digitsOnly = mobileTrimmed.replace(/\D/g, "");
        if (digitsOnly.length < 7 || digitsOnly.length > 15) {
            toast.error("Please add a valid mobile number");
            return;
        }
        if (countryCode === "in") {
            const withoutCountryCode = digitsOnly.startsWith("91") ? digitsOnly.slice(2) : digitsOnly;
            if (withoutCountryCode.length !== 10) {
                toast.error("For India, please enter exactly 10 digits.");
                return;
            }
        }

        api.contactUsWeb({
            ...formData,
            name: nameTrimmed,
            email: emailTrimmed,
            message: messageTrimmed,
            mobile: mobileTrimmed,
            system_info: getSystemInfo(),
        })
            .then((data): void => {
                if (data.success) {
                    setFormData({ name: "", email: "", message: "", mobile: "" });
                    toast.success(data.msg);
                } else {
                    toast.error(data.msg);
                }
            })
            .catch((error): void => {
                toast.error("Something went wrong");
            });
    };

    return (
        <>
            <CustomHead
                image={{ link: `${getPublicDomain()}/images/contactus.png`, width: 473, height: 330 }}
                title={"Contact Us | Myvideoinvites"}
                description="Need Help? Contact Us Instantly! Your Solution Awaits. Expert Assistance 24/7. Don't Miss Out – Act Now!"
                canonical={`${getPublicDomain()}/contact-us`}
                url={`${getPublicDomain()}/contact-us`}
            />
            <Box className="flex items-center flex-col py-2 "
            >
                <Box className="relative text-center overflow-hidden">
                    <Box className="absolute inset-0 -z-10">
                        <Box className="absolute top-0 left-1/2 -translate-x-1/2 w-125 h-125 bg-linear-to-r from-rose-200 via-pink-200 to-rose-100 opacity-40 blur-3xl rounded-full">
                        </Box>
                    </Box>

                    <Typography
                        variant="h1"
                        textSize="max-sm:text-[32px] md:text-[56px]"
                        className="font-bold text-[#1A1A1A]"
                    >
                        Contact
                        <Span className="bg-linear-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent ml-2">
                            Us
                        </Span>
                    </Typography>
                    <Typography
                        variant="p"
                        textSize="text-[16px]"
                        className="mt-2 max-w-225 mx-auto text-gray-600 max-sm:px-2.5"
                    >
                        Thanks for interest in Myvideoinvites—reach out below for questions, support, or collaborations!
                    </Typography>
                </Box>
                <Box className="w-full max-w-7xl mx-auto px-3 sm:px-4 md:px-0 flex flex-col gap-6 rounded-3xl py-2 sm:py-4 md:flex-row md:gap-10 md:py-5">
                    <form
                        noValidate
                        className="w-full flex-1 rounded-3xl border border-rose-100 bg-white p-4 shadow-xl sm:p-8"
                        onSubmit={(e: React.FormEvent) => {
                            e.preventDefault();
                            contactUsWeb();
                        }}
                    >
                        <Box className="mb-5 flex items-center gap-3 sm:mb-6 sm:gap-4">
                            <Box className="bg_linear p-3 rounded-xl text-white">
                                <Send />
                            </Box>
                            <Box>
                                <Typography className="text-xl font-semibold sm:text-2xl">
                                    Send a Message
                                </Typography>
                                <Typography textSize="text-sm" className="text-gray-500 mt-1">
                                    We'll get back to you within 1–2 business days.
                                </Typography>
                            </Box>
                        </Box>
                        <Box className="mb-5 grid gap-5 md:grid-cols-2 md:gap-6 md:mb-6">
                            <Box>
                                <Label className="text-xs tracking-widest text-orange-500 uppercase mb-2 block"
                                    style={{ color: 'black' }}>
                                    Your Name
                                </Label>
                                <Input
                                    name="name"
                                    type="text"
                                    placeholder="Enter your name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="border border-gray-200 rounded-xl text-sm px-4 py-3 w-full focus:ring-2 focus:ring-pink-300"
                                />
                            </Box>
                            <Box>
                                <Label className="text-xs tracking-widest text-orange-500 uppercase mb-2 block"
                                    style={{ color: 'black' }}>
                                    Email Address
                                </Label>
                                <Input
                                    name="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="border border-gray-200 rounded-xl text-sm px-4 py-3 w-full focus:ring-2 focus:ring-pink-300"
                                />
                            </Box>
                        </Box>
                        <Box>
                            <Label className="text-xs tracking-widest text-orange-500 uppercase mb-2 block"
                                style={{ color: 'black' }}>
                                Mobile :
                            </Label>
                            <PhoneInputField
                                value={formData.mobile}
                                defaultCountry={countryCode}
                                onChange={(phone) => {
                                    setFormData((prev) => ({ ...prev, mobile: phone }));
                                    const parsedCountry = parsePhoneNumber(phone)?.country;
                                    if (parsedCountry) setCountryCode(parsedCountry.toLowerCase());
                                }}
                                placeholder="Enter your mobile number"
                            />
                        </Box>
                        <Box className="mb-5 mt-5 sm:mb-6 sm:mt-6">
                            <Label className="text-xs tracking-widest text-orange-500 uppercase mb-2 block"
                                style={{ color: 'black' }}>
                                Message
                            </Label>
                            <Textarea
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className="border border-gray-200 rounded-xl px-4 py-3 w-full h-37.5 focus:ring-2 focus:ring-pink-300"
                                placeholder="Tell us what's on your mind..."
                            />
                        </Box>
                        <Button
                            type="submit"
                            className="bg_linear text-white px-8 py-3 rounded-xl flex items-center gap-2 hover:opacity-90 transition"
                        >
                            <Send />
                            Send Message
                        </Button>
                    </form>
                    <Box className="w-full flex flex-col flex-1 gap-6">
                        <Box className="bg-white rounded-3xl p-6 md:p-8 border border-rose-100 shadow-sm">
                            <Box className="flex items-center gap-3 mb-6">
                                <Sparkles className="text-rose-400 w-5 h-5" />
                                <Typography textSize="text-lg md:text-xl" className="font-semibold text-[#2B2B2B]">
                                    Contact Info
                                </Typography>
                            </Box>
                            <Box className="flex gap-4 mb-5 items-start">
                                <Box className="min-w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                                    <Mail className="w-5 h-5 text-rose-400" />
                                </Box>
                                <Box className="wrap-break-word">
                                    <Typography textSize="text-sm" className="text-gray-500">Email</Typography>
                                    <ALink
                                        href={handleEmailClick()}
                                        enableRipple={false}
                                        className="break-all text-[#2B2B2B] font-medium underline-offset-2 hover:underline inline-block"
                                        target='_blank'
                                    >
                                        support@myvideoinvites.com
                                    </ALink>
                                </Box>
                            </Box>
                            <Box className="flex gap-4 mb-5 items-start">
                                <Box className="min-w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                                    <Phone className="w-5 h-5 text-rose-400" />
                                </Box>

                                <Box className="flex flex-col gap-3">
                                    <Box>
                                        <Typography textSize="text-sm" className="text-gray-500">
                                            For Support
                                        </Typography>
                                        <ALink
                                            href={handleSupportWhatsapp()}
                                            enableRipple={false}
                                            className="leading-relaxed text-[#2B2B2B] font-medium underline-offset-2 hover:underline inline-block"
                                            target="_blank"
                                        >
                                            +91 81609 48207
                                        </ALink>
                                    </Box>

                                    <Box>
                                        <Typography textSize="text-sm" className="text-gray-500">
                                            For Custom Order
                                        </Typography>
                                        <ALink
                                            href={handleCustomOrderWhatsapp()}
                                            enableRipple={false}
                                            className="leading-relaxed text-[#2B2B2B] font-medium underline-offset-2 hover:underline inline-block"
                                            target="_blank"
                                        >
                                            +91 92745 78205
                                        </ALink>
                                    </Box>
                                </Box>
                            </Box>
                            <Box className="flex gap-4 mb-5 items-start">
                                <Box className="min-w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                                    <MapPin className="w-5 h-5 text-rose-400" />
                                </Box>
                                <Box className="wrap-break-word">
                                    <Typography textSize="text-sm" className="text-gray-500">Address</Typography>
                                    <Typography className=" leading-relaxed"
                                        textSize=' text-sm'>
                                        B-815, IT Park, Opposite AR Mall, Uttran, Surat - 394105
                                    </Typography>
                                </Box>
                            </Box>
                            <Box className="flex gap-4 mb-5 items-start">
                                <Box className="min-w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                                    <Clock className="w-5 h-5 text-rose-400" />
                                </Box>
                                <Box>
                                    <Typography textSize="text-sm" className="text-gray-500">Business Hours</Typography>
                                    <Typography className="">
                                        9 AM to 6 PM
                                    </Typography>
                                </Box>
                            </Box>
                            <Box className="flex gap-4 items-start">
                                <Box className="min-w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center">
                                    <UserRound className="w-5 h-5 text-rose-400" />
                                </Box>
                                <Box>
                                    <Typography textSize="text-sm" className="text-gray-500">Legal Name</Typography>
                                    <Typography className="">
                                        NITYA Technologies (ANKITA CHIRAG MENDAPARA)
                                    </Typography>
                                </Box>
                            </Box>
                        </Box>
                        <Box className="bg_linear rounded-3xl p-6 md:p-8 border border-rose-200 shadow-sm">
                            <Box className="flex items-center gap-3 mb-2">
                                <Heart className="w-5 h-5 text-white" />
                                <Typography textSize="text-lg md:text-xl" className="font-semibold text-white">
                                    Follow Us
                                </Typography>
                            </Box>
                            <Typography className="mb-6"
                                textSize='text-sm text-white'>
                                Stay connected for updates & inspiration
                            </Typography>
                            <Box className="flex flex-wrap gap-4">
                                {[
                                    { href: "https://www.instagram.com/myvideoinvites/", icon: <Instagram size={20} /> },
                                    { href: "https://www.youtube.com/@myvideoinvites_7", icon: <Youtube size={20} /> },
                                    { href: "https://in.pinterest.com/myvideoinvites_7/", icon: <FaPinterest size={20} /> },
                                    { href: "https://x.com/myvideoinvites_", icon: <FaXTwitter size={20} /> },
                                ].map((item, index) => (
                                    <ALink
                                        key={index}
                                        href={item.href}
                                        target="_blank"
                                        rel="noopener noreferrer nofollow"
                                        className="w-11 h-11 md:w-12 md:h-12 bg-white rounded-xl flex items-center justify-center shadow-sm hover:shadow-lg text-rose-400 transition duration-300"
                                    >
                                        {item.icon}
                                    </ALink>
                                ))}
                            </Box>
                        </Box>
                    </Box>
                </Box>
            </Box>
            {!addHideFooter && <Footer />}
        </>

    )
}