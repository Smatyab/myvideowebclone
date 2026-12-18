"use client";
import Footer from "@/components/footer/Footer";
import CustomHead from "@/components/seo-meta/CustomHead";
import { ALink, Box, Span, Typography } from "@/components/ui-elements";
import { Li } from "@/components/ui-elements/Li";
import { Ul } from "@/components/ui-elements/Ul";
import { getPublicDomain, handleEmailClick } from "@/utils/utils";
import { getFontSizeCss } from "@/styles/font-size";

const domain: string = getPublicDomain();
export default function TermConditionPage({ addHideFooter }: { addHideFooter: boolean }) {
    return (
        <>
            <CustomHead
                image={{ link: `${getPublicDomain()}/images/terms.png`, width: 473, height: 330 }}
                title={"Terms & Conditions - Myvideoinvites"}
                description="Explore our comprehensive Terms & Conditions for a transparent and secure experience. Understand the rules governing our services."
                canonical={`${getPublicDomain()}/terms-conditions`}
                url={`${getPublicDomain()}/terms-conditions`}
                robots={'noindex'}
            />

            <Box className="flex items-center flex-col pt-4 pb-10 max-sm:pt-2.5">
                <Typography
                    className="text_linear text-center mx-auto sm:mb-4 font-[800]"
                    variant="h1"
                >
                    Terms & Conditions
                </Typography>

                <Box className="w-[80%] max-sm:w-[90%] mx-auto">
                    <Typography className="mb-2">
                        Welcome to Myvideoinvites. These Terms & Conditions govern your access to and use of the Myvideoinvites website and services.
                        By accessing or using our website, you agree to be legally bound by these Terms.
                        If you do not agree with any part of these Terms, you must not use our services.
                    </Typography>

                    <Typography>
                        Myvideoinvites is an online platform that provides professionally designed invitation videos for personal and event use.
                        Our services are accessible through our website and any related web-based services provided by Myvideoinvites.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Overview
                    </Typography>

                    <Typography className="mb-2">
                        Myvideoinvites provides invitation video templates and custom invitation video services
                        for events such as weddings, birthdays, engagements, baby showers, corporate events, and other occasions.
                        Users may browse templates, purchase invitation videos, customize content, and download or share the final video.
                    </Typography>

                    <Typography className="mb-2">
                        All services are provided exclusively through the Myvideoinvites website.
                        Myvideoinvites does not provide any mobile or desktop applications.
                    </Typography>
                    <Typography className="mb-2">
                        By using Myvideoinvites, you confirm that:
                    </Typography>

                    <Box className="mb-2">
                        <Ul>
                            <Li>You are legally capable of entering into a binding agreement</Li>
                            <Li>You are at least 13 years old or using the service under the supervision of a parent or legal guardian</Li>
                            <Li>You have the authority to provide content and information for invitation videos</Li>
                        </Ul>
                    </Box>
                    <Typography className="mb-2">
                        If you use Myvideoinvites on behalf of an organization or another person, you confirm that you have permission to act on their behalf
                    </Typography>

                    <Typography variant="h3" className="mt-5 mb-2 font-semibold">
                        Use of the Service
                    </Typography>

                    <Typography className="mb-2">
                        You may use Myvideoinvites as a guest or by creating an account. You are responsible for maintaining the
                        confidentiality of your account information and for all activities under your account.
                    </Typography>

                    <Typography className="mb-2">
                        Myvideoinvites grants you a limited, non-exclusive, non-transferable right to use the service for personal or
                        business purposes related to invitation video creation.
                    </Typography>

                    <Typography>
                        Myvideoinvites reserves the right to restrict, suspend, or terminate access if misuse is detected.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Acceptable Use
                    </Typography>

                    <Typography className="mb-2">
                        You agree not to use Myvideoinvites:
                    </Typography>

                    <Box className="mb-2">
                        <Ul>
                            <Li>For unlawful, fraudulent, or harmful purposes</Li>
                            <Li>To upload content that violates intellectual property rights</Li>
                            <Li>To upload offensive, abusive, hateful, or illegal content</Li>
                            <Li>To impersonate another person or entity</Li>
                            <Li>To attempt to damage, disrupt, or interfere with the website</Li>
                        </Ul>
                    </Box>

                    <Typography className="mb-2">
                        Myvideoinvites reserves the right to remove content that violates these Terms.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        User Content
                    </Typography>

                    <Typography className="mb-2">
                        You may provide text, names, dates, images, audio, or other content for use in invitation videos.
                    </Typography>

                    <Typography className="mb-2">
                        You confirm that:
                    </Typography>

                    <Box>
                        <Ul>
                            <Li> You own or have permission to use all provided content</Li>
                            <Li>Your content does not violate any laws or third-party rights</Li>
                        </Ul>
                    </Box>

                    <Typography className="mb-2">
                        You retain ownership of your content. However, you grant Myvideoinvites permission to use your content solely to create and deliver your invitation video.
                    </Typography>

                    <Typography className="mb-2">
                        Myvideoinvites does not claim ownership of your personal content.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Invitation Video Templates and Services
                    </Typography>

                    <Typography className="mb-2">
                        Myvideoinvites provides:
                    </Typography>

                    <Box>
                        <Ul>
                            <Li>Pre-designed invitation video templates</Li>
                            <Li>Customized invitation video creation services</Li>
                            <Li>Digital delivery of completed invitation videos</Li>
                        </Ul>
                    </Box>

                    <Typography className="mb-2">
                        All purchases grant you the right to use the invitation video for personal or event purposes.
                    </Typography>

                    <Typography className="mb-2">
                        You may share the invitation video with your guests via messaging platforms, email, or social media.
                    </Typography>

                    <Typography className="mb-2">
                        You may not resell, redistribute, or commercially license Myvideoinvites templates or videos without written permission.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Orders, Pricing, and Payments
                    </Typography>

                    <Typography className="mb-2">
                        All prices are listed on the Myvideoinvites website.
                    </Typography>

                    <Typography className="mb-2">
                        Payment must be made in full before delivery of the final invitation video unless otherwise stated.
                    </Typography>

                    <Typography className="mb-2">
                        Once an order is placed:
                    </Typography>

                    <Box>
                        <Ul>
                            <Li>Processing begins based on the selected template or service</Li>
                            <Li>Delivery timelines may vary depending on customization</Li>
                        </Ul>
                    </Box>

                    <Typography>
                        Myvideoinvites reserves the right to change pricing at any time.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Delivery of Invitation Videos
                    </Typography>

                    <Typography className="mb-2">
                        Invitation videos are delivered digitally via:
                    </Typography>

                    <Box className="mb-2">
                        <Ul>
                            <Li>Website download link</Li>
                            <Li>Email delivery</Li>
                            <Li>User account download section</Li>
                        </Ul>
                    </Box>

                    <Typography>
                        Delivery timelines provided are estimates and may vary depending on workload, customization complexity, and user response time.
                    </Typography>

                    <Typography>
                        Myvideoinvites is not responsible for delays caused by incomplete or incorrect information provided by the user.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Refund and Cancellation Policy
                    </Typography>

                    <Typography className="mb-2">
                        Due to the digital and customized nature of invitation videos:
                    </Typography>

                    <Box className="mb-2">
                        <Ul>
                            <Li>Orders cannot be refunded once video creation has begun</Li>
                            <Li>Refunds are not available after delivery of the video</Li>
                            <Li>Minor revisions may be offered based on the service purchased</Li>
                        </Ul>
                    </Box>

                    <Typography className="mb-2">
                        If an order has not yet been processed, cancellation may be requested.
                    </Typography>

                    <Typography className="mb-2">
                        Refund decisions are at Myvideoinvites’s sole discretion.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Intellectual Property
                    </Typography>

                    <Typography className="mb-2">
                        All templates, designs, animations, graphics, branding, and website content belong exclusively to Myvideoinvites.
                    </Typography>

                    <Typography className="mb-2">
                        You are granted a limited license to use the invitation video for personal purposes.
                    </Typography>

                    <Typography className="mb-2">
                        You may not:
                    </Typography>

                    <Box className="mb-2">
                        <Ul>
                            <Li>Copy or reuse Myvideoinvites templates</Li>
                            <Li>Sell or redistribute Myvideoinvites designs</Li>
                            <Li>Claim Myvideoinvites designs as your own</Li>
                        </Ul>
                    </Box>

                    <Typography className="mb-2">
                        All Myvideoinvites intellectual property remains protected.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Privacy and Data Protection
                    </Typography>

                    <Typography className="mb-2">
                        Myvideoinvites respects your privacy. Personal information is collected only to provide services and improve user experience.
                    </Typography>

                    <Typography className="mb-2">
                        Information may include:
                    </Typography>

                    <Box className="mb-2">
                        <Ul>
                            <Li>Name</Li>
                            <Li>Email address</Li>
                            <Li>Event details</Li>
                            <Li>Uploaded content</Li>
                        </Ul>
                    </Box>

                    <Typography className="mb-2">
                        Myvideoinvites does not sell personal data to third parties.
                    </Typography>

                    <Typography className="mb-2">
                        For more details, refer to the Myvideoinvites (<ALink className="text_linear font-semibold" href={`${getPublicDomain()}/privacy-policy`}>www.myvideoinvites.com /privacy-policy</ALink>) .
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Service Availability
                    </Typography>

                    <Typography className="mb-2">
                        Myvideoinvites provides services on an "as-is" and "as-available" basis.
                    </Typography>

                    <Typography className="mb-2">
                        We do not guarantee that:
                    </Typography>

                    <Box>
                        <Ul>
                            <Li>The website will always be available without interruption</Li>
                            <Li>The service will be error-free</Li>
                        </Ul>
                    </Box>

                    <Typography className="mb-2">
                        We may update, modify, or discontinue services at any time
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Limitation of Liability
                    </Typography>

                    <Typography className="mb-2">
                        Myvideoinvites shall not be liable for:
                    </Typography>

                    <Box className="mb-2">
                        <Ul>
                            <Li>Any indirect or incidental damages</Li>
                            <Li>Loss of data or content</Li>
                            <Li>Loss caused by incorrect information provided by users</Li>
                        </Ul>
                    </Box>

                    <Typography className="mb-2">
                        Our total liability shall not exceed the amount paid by you for the service.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold">
                        Termination
                    </Typography>

                    <Typography className="mb-2">
                        Myvideoinvites may suspend or terminate access if:
                    </Typography>

                    <Box>
                        <Ul>
                            <Li>Terms are violated</Li>
                            <Li>Illegal or harmful use is detected</Li>
                        </Ul>
                    </Box>

                    <Typography className="mb-2">
                        Users may stop using the service at any time.
                    </Typography>

                    <Typography className="mb-2">
                        Termination does not affect completed purchases.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold" >
                        Governing Law
                    </Typography>

                    <Typography className="mb-2">
                        These Terms shall be governed by and interpreted according to the laws of India.
                    </Typography>

                    <Typography className="mb-2">
                        Any disputes shall be handled exclusively in the courts of India.
                    </Typography>

                    <Typography variant="h2" textSize={getFontSizeCss('h3_size')} className="mt-5 mb-2 font-semibold" >
                        Changes to Terms
                    </Typography>

                    <Typography className="mb-2">
                        Myvideoinvites may update these Terms at any time.
                    </Typography>

                    <Typography className="mb-2">
                        Updated Terms will be posted on the website.
                    </Typography>

                    <Typography className="mb-2">
                        Continued use of the service indicates acceptance of updated Terms.
                    </Typography>

                    <Typography
                        variant="h2"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Contact Information
                    </Typography>
                    <Ul
                        style={{
                            listStyleType: "circle",
                        }}
                    >
                        <Li>For questions, support, or legal inquiries, contact:</Li>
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
                        <Li className="font-bold">
                            Address: NITYA Technologies, Surat, Gujarat, India
                        </Li>
                        <Li>We will respond to your inquiries within 30 days.</Li>
                    </Ul>
                </Box>
            </Box>
            {!addHideFooter && <Footer />}
        </>
    );
}
