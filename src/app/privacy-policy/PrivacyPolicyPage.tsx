"use client"
import Footer from "@/components/footer/Footer";
import CustomHead from "@/components/seo-meta/CustomHead";
import { ALink, Box, Span, Typography, Li, Ul } from "@/components/ui-elements";
import { getPublicDomain, handleEmailClick } from "@/utils/utils";

export default function PrivacyPolicyPage({ addHideFooter }: { addHideFooter: boolean }) {
    return (
        <>
            <CustomHead
                image={{ link: `${getPublicDomain()}/images/privacy.png`, width: 473, height: 330 }}
                title={"Privacy Policy - Myvideoinvites"}
                description="Where creativity meets confidentiality! Explore our guidelines for secure artistic expression. Privacy and art, perfectly blended."
                canonical={`${getPublicDomain()}/privacy-policy`}
                url={`${getPublicDomain()}/privacy-policy`}
                robots={'noindex'}
            />

            <Box className="flex items-center flex-col ">
                <Box className="max-w-10xl text-center flex flex-col items-center py-10 max-sm:py-5 bg-[hsl(0,0%,100%)] rounded-lg w-full">
                    <Typography
                        className="text-5xl md:text-6xl font-extrabold tracking-tight"
                        variant="h1"
                    >
                        <Span className="text-[#2B2B2B]">Privacy</Span>
                        <Span className="bg-linear-to-r from-pink-400 via-pink-500 to-rose-600 bg-clip-text text-transparent">
                            Policy
                        </Span>
                    </Typography>
                    {/* <Typography className="mt-8 text-gray-600 text-md max-w-2xl mb-10">
                        We are committed to protecting your privacy. Learn how we collect,
                        use, and safeguard your information.
                    </Typography> */}
                </Box>

                <Box className="w-[80%] max-sm:w-[90%] mx-auto"
                // style={{
                //     background:  "linear-gradient(180deg, hsl(350 100% 98%) 0%, hsl(340 80% 95%) 70%, #ffffff 100%)",
                // }}
                >
                    <Typography>
                        Welcome to Myvideoinvites(<ALink className="text_linear font-semibold" href={getPublicDomain()}>{getPublicDomain()}</ALink>) | Powered by KK Infotech,
                        your website-only platform for creating and downloading professional invitation videos. All services on Myvideoinvites are paid, and we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and share your information when you use our website and services, ensuring transparency and trust.
                    </Typography>

                    <Typography
                        variant="h2"
                        className="mt-5 mb-2 font-semibold text-[24px] max-xs:[20px]"
                    >
                        Our Privacy Commitment
                    </Typography>
                    <Typography>
                        We collect only what we need to provide our invitation video services, keep the website secure, improve performance, and support your account. We do not sell your personal information to third parties for their own marketing.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Information We Collect
                    </Typography>
                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}>
                        <Li><Span className="font-semibold">Personal Information: </Span>Name, email address, phone number  and payment details when you register, place an order, make a payment, or contact us for support.</Li>
                        <Li><Span className="font-semibold">User-Generated Content: </Span> The details you submit to generate your invitation video, such as names, event date/time, venue, messages, and any photos, logos, or media you upload </Li>
                        <Li><Span className="font-semibold">Usage Data: </Span> Technical and usage information collected automatically, such as IP address, browser type, device details, pages visited, and time spent on our website.</Li>
                        <Li><Span className="font-semibold">Cookies and Trackers: </Span>We use cookies and similar technologies to enable core website functionality, remember preferences, analyze traffic, and (if applicable) support marketing/advertising measurement.</Li>
                    </Ul>
                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold">
                        How We Share Your Information
                    </Typography>
                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}>
                        <Li><Span className="font-semibold">Service Delivery: </Span>We share information with trusted third-party vendors who help us operate Myvideoinvites(such as payment processors, cloud hosting/storage providers, video processing/rendering infrastructure, analytics, and customer support tools). These providers are permitted to use your information only to deliver services to us and must follow appropriate security and confidentiality requirements.</Li>
                        <Li><Span className="font-semibold">Legal Requirements: </Span>We may disclose information if required to comply with applicable laws or legal processes, or if needed to protect our rights, enforce our terms, investigate fraud, or protect users and the public.</Li>
                        <Li><Span className="font-semibold">Business Transfers: </Span> If Myvideoinvites is involved in a merger, acquisition, restructuring, or sale of assets, your information may be transferred as part of that transaction, subject to continued privacy protections.</Li>
                        <Li><Span className="font-semibold">No Sale of Personal Data: </Span>We do not sell your personal information to third parties for their own marketing purposes.</Li>
                    </Ul>
                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold">
                        Data Security
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>We use industry-standard safeguards-such as HTTPS encryption, secure servers, and access controls-to help protect your information from unauthorized access, loss, misuse, or alteration.</Li>
                        <Li>Your user-generated content (such as invitation details and any media you upload) is stored securely. If you choose to share your invitation video using a share link or make it publicly accessible (where available), it may be viewable by anyone who has access to that link.</Li>
                        <Li>Although we take reasonable steps to protect your data, no online service is completely secure, and we cannot guarantee absolute security.</Li>
                    </Ul>

                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Your Rights and Choices
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li><Span className="font-semibold">Access and Update:</Span>You can access or update your personal information through your account settings (if available) or by contacting us at <ALink
                            href={handleEmailClick()}
                            target="_blank"
                            enableRipple={false}
                            rel="nofollow"
                            className="text_linear cursor-pointer">
                            {" "}
                            support@myvideoinvites.com.
                        </ALink></Li>
                        <Li><Span className="font-semibold">Opt-Out: </Span>You may opt out of promotional emails at any time by clicking the “unsubscribe” link in our emails or by contacting us. We may still send essential service-related messages (such as payment confirmations or important account notices). <ALink
                            href={`${getPublicDomain()}/refund-policy`}
                            target="_blank"
                            enableRipple={false}
                            rel="nofollow"
                            className="text_linear cursor-pointer">
                            {" "}
                            "unsubscribe"
                        </ALink> link or contacting us. Essential account-related emails will still be sent.</Li>
                        <Li><Span className="font-semibold">Cookies: </Span>You can manage cookie preferences through your browser settings, though disabling cookies may limit site functionality.</Li>
                        <Li><Span className="font-semibold">Data Deletion: </Span>You can request deletion of your account and data, subject to legal retention requirements, by contacting us.</Li>
                    </Ul>

                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Cookies
                    </Typography>
                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>We use cookies and similar technologies to remember your preferences, keep the website functioning properly, and analyze website usage to improve performance and user experience. If we run marketing campaigns, cookies may also be used to measure campaign effectiveness and (where applicable) show relevant ads.</Li>
                        <Li>Third-party providers (such as analytics services like Google Analytics and advertising partners, if used) may also place cookies or use similar tracking technologies, and their use is governed by their own privacy policies. </Li>
                        <Li>If we publish a separate Cookie Policy, you can review additional details there (linked on our website, if applicable).</Li>
                    </Ul>

                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Third-Party Links and Services
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>Our website may contain links to third-party websites or services (for example, payment gateways or social media platforms). We are not responsible for the privacy practices of those third parties. We encourage you to review the privacy policies of any third-party services you access through our Myvideo invites.
                        </Li>
                    </Ul>

                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Children's Privacy
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>Myvideoinvites is not intended for children under 13 years of age, and we do not knowingly collect personal information from children. If we learn that we have collected a child’s data, we will take reasonable steps to delete it promptly.</Li>
                    </Ul>
                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold">
                        International Data Transfers
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>Your information may be stored or processed on servers located outside your country (including the United States or other locations where our service providers operate). Where required, we use appropriate safeguards (such as standard contractual clauses) to protect your data during international transfers.</Li>
                    </Ul>

                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold">
                        Updates to This Policy
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>We may update this Privacy Policy to reflect changes in our services, technology, or legal requirements. Updates will be posted on this pages(<ALink className="text_linear font-semibold" href={getPublicDomain()}>www.myvideoinvites.com</ALink>), and material changes may be communicated via email or a notice on our website.</Li>
                        <Li>Last updated: February 2, 2026
                        </Li>
                    </Ul>

                    <Typography
                        variant="h2"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Contact Us
                    </Typography>
                    <Ul
                        style={{
                            listStyleType: "circle",
                        }}
                    >
                        <Li>For questions, requests, or concerns about your privacy, please contact us at:</Li>
                        <Li className="font-bold">
                            Email: <ALink
                                href={handleEmailClick()}
                                target="_blank"
                                enableRipple={false}
                                rel="nofollow"
                                className="text_linear cursor-pointer">
                                {" "}
                                support@myvideoinvites.com
                            </ALink>
                        </Li>
                        {/* <Li>
                            Address: Infiapp Solution, Surat, Gujarat, India
                        </Li> */}
                        <Li>We will respond to your inquiries within 30 days.</Li>
                        <Li>Powered by KK Infotech</Li>
                    </Ul>
                </Box>
            </Box >
            {!addHideFooter && <Footer />}
        </>
    );
}
