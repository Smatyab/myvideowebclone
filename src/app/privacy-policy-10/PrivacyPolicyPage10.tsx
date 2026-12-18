"use client"
import CustomHead from "@/components/seo-meta/CustomHead";
import { ALink, Box, Span, Typography, Li, Ul } from "@/components/ui-elements";
import { getPublicDomain, handleEmailClick } from "@/utils/utils";

export default function PrivacyPolicyPage10() {
    return (
        <>
            <CustomHead
                image={{ link: `${getPublicDomain()}/images/privacy.png`, width: 473, height: 330 }}
                title={"Privacy Policy - Engagement Invitation Video Maker"}
                description="Where creativity meets confidentiality! Explore our guidelines for secure artistic expression. Privacy and art, perfectly blended."
                canonical={`${getPublicDomain()}/privacy-policy-10`}
                url={`${getPublicDomain()}/privacy-policy-10`}
                robots={'noindex'}
            />

            <Box className="flex items-center flex-col ">
                <Box className="max-w-10xl text-center flex flex-col items-center py-15 bg-[hsl(0,0%,100%)] rounded-lg w-full">
                    <Typography
                        className="text-5xl md:text-6xl font-extrabold tracking-tight"
                        variant="h1"
                    >
                        <Span className="text-[#2B2B2B]">Privacy Policy </Span>

                    </Typography>
                </Box>

                <Box className="w-[80%] max-sm:w-[90%] mx-auto pb-10">
                    <Typography>
                        Welcome to Engagement Invitation Video Maker, your platform for creating and downloading professional invitation videos. All services on Engagement Invitation Video Maker are paid, and we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, store, and share your information when you use our app and related services, ensuring transparency and trust.
                    </Typography>

                    <Typography
                        variant="h2"
                        className="mt-5 mb-2 font-semibold text-[24px] max-xs:[20px]"
                    >
                        Our Privacy Commitment
                    </Typography>
                    <Typography>
                        We collect only what we need to provide our invitation video services, keep the app secure, improve performance,
                        and support your account. We do not sell your personal information to third parties for their own marketing purposes.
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
                        <Li><Span className="font-semibold">Personal Information: </Span>We may collect information such as your name, email address, phone number, and information required to manage your account, process orders, provide customer support, and deliver our services.
                            <br />
                            If you make a purchase, we collect payment details (such as credit/debit card information) through secure third-party payment processors. We do not store your full payment card details on our servers.
                        </Li>
                        <Li><Span className="font-semibold">User-Generated Content: </Span> We collect the information you provide when creating an invitation video, such as names, event date and time, venue details, invitation messages, and any photos, logos, videos, or other media that you upload. </Li>
                        <Li><Span className="font-semibold">Device and Usage Information:</Span>We may automatically collect technical and usage information when you use the app, such as IP address, device information, operating system, browser or app information, pages or screens viewed, and usage activity.
                            <br />
                            Depending on the permissions and technologies implemented in the app, certain device information may also be processed to provide app functionality, maintain security, and improve app performance.
                        </Li>
                        <Li><Span className="font-semibold">Cookies and Similar Technologies: </Span>Cookies are primarily relevant to our website and web-based services. Where applicable, we may use cookies or similar technologies to maintain functionality, remember preferences, analyze usage, and improve our services.</Li>
                    </Ul>


                    <Typography
                        variant="h3"
                        className="mt-5 mb-2 font-semibold">
                        How We Share Your Information
                    </Typography>
                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Span className="font-semibold text-gray-800">
                            We may use the information we collect for the following purposes:
                        </Span>

                        <Li>
                            To create, generate, process, and deliver invitation videos requested by you.
                        </Li>

                        <Li>
                            To create and manage your account, where account functionality is available.
                        </Li>

                        <Li>
                            To process orders and payments through applicable payment service providers.
                        </Li>

                        <Li>
                            To provide customer support and respond to your questions or requests.
                        </Li>

                        <Li>
                            To send important transactional communications, such as order confirmations,
                            service updates, account notifications, and other necessary communications.
                        </Li>

                        <Li>
                            To maintain, operate, secure, and improve the app and its features.
                        </Li>

                        <Li>
                            To detect, prevent, and investigate fraud, misuse, unauthorized access, and
                            security issues.
                        </Li>

                        <Li>
                            To understand app usage and performance and improve the user experience,
                            where analytics technologies are implemented.
                        </Li>

                        <Li>
                            To send promotional or marketing communications where permitted and
                            applicable. You may opt out of promotional communications where an opt-out
                            option is provided.
                        </Li>

                        <Li>
                            To comply with applicable laws, legal obligations, and lawful requests from
                            authorities.
                        </Li>
                    </Ul>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        How We Share Your Information
                    </Typography>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Service Providers
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>
                            We may share information with trusted third-party service providers
                            that help us operate Engagement Invitation Video Maker.
                        </Li>

                        <Li>
                            Depending on the services actually used by the app, these providers
                            may include payment processors, hosting providers, cloud storage
                            providers, video processing or rendering services, email providers,
                            analytics providers, and customer support services.
                        </Li>

                        <Li>
                            These service providers are permitted to process information only as
                            necessary to provide services to us and are expected to maintain
                            appropriate security and confidentiality.
                        </Li>
                    </Ul>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Legal Requirements
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>
                            We may disclose information if required to comply with applicable
                            laws or legal processes, or if needed to protect our rights, enforce
                            our terms, investigate fraud, or protect users and the public.
                        </Li>
                    </Ul>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Business Transfers
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>
                            If Engagement Invitation Video Maker is involved in a merger,
                            acquisition, restructuring, or sale of assets, your information may
                            be transferred as part of that transaction, subject to applicable
                            privacy protections.
                        </Li>
                    </Ul>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        No Sale of Personal Data
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>
                            We do not sell your personal information to third parties for their
                            own marketing purposes.
                        </Li>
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
                        <Li>We use reasonable security safeguards, including HTTPS encryption where applicable, secure servers, access controls, and other security measures implemented within our systems, to help protect your information from unauthorized access, loss, misuse, or alteration.</Li>
                        <Li>Your user-generated content, including invitation details and uploaded photos, logos, videos, or other media, is stored securely for as long as necessary to provide the requested service and according to our applicable data retention practices.</Li>
                        <Li>Although we take reasonable steps to protect your data, no online service or mobile application is completely secure, and we cannot guarantee absolute security.</Li>
                    </Ul>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        Data Retention
                    </Typography>

                    <Typography className="mb-3">
                        We retain personal information and user-generated content only for as long
                        as reasonably necessary to provide our services, maintain your account or
                        projects, complete transactions, provide customer support, comply with
                        legal or regulatory obligations, resolve disputes, enforce agreements,
                        and protect our legitimate business interests.
                    </Typography>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Depending on the information involved, this may include:
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>
                            <Span>Account information</Span>
                        </Li>

                        <Li>
                            <Span>
                                User-uploaded photos, videos, logos, and other media
                            </Span>
                        </Li>

                        <Li>
                            <Span>
                                Event and invitation information
                            </Span>
                        </Li>

                        <Li>
                            <Span>
                                Generated invitation videos
                            </Span>
                        </Li>

                        <Li>
                            <Span>
                                Transaction and payment-related records
                            </Span>
                        </Li>

                        <Li>
                            <Span>
                                Customer support communications
                            </Span>
                        </Li>
                    </Ul>

                    <Typography className="mt-3">
                        We do not specify a fixed retention period unless it has been verified
                        against our actual backend, storage systems, business requirements, and
                        applicable legal obligations. When information is no longer required, we
                        may delete, anonymize, or securely dispose of it, subject to applicable
                        legal and operational requirements.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        User-Generated Content and Video Processing
                    </Typography>

                    <Typography className="mb-3">
                        When you provide information or upload photos, logos, videos, or other
                        media to create an invitation video, that information may be processed by
                        the systems required to provide the video creation service.
                    </Typography>

                    <Typography className="mb-3">
                        Depending on the technical implementation of the app, uploaded content may
                        be stored on hosting or cloud storage infrastructure and may be transferred
                        to a video processing or rendering service when required to generate your
                        invitation video.
                    </Typography>

                    <Typography className="mb-3">
                        Generated invitation videos may also be stored so that you can access,
                        download, or share them through the available features of the app.
                    </Typography>

                    <Typography className="mb-3">
                        When you delete applicable content or request account/data deletion,
                        content may be deleted according to the deletion functionality and
                        retention practices applicable to the service, subject to legal, security,
                        transaction, and operational requirements.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        Share Links and Public Videos
                    </Typography>

                    <Typography className="mb-3">
                        If the app provides sharing features, you may be able to share your
                        invitation video through a share link or other sharing method.
                    </Typography>

                    <Typography className="mb-3">
                        Depending on the sharing settings implemented in the app, anyone who has
                        access to a share link may be able to view the associated invitation video.
                    </Typography>

                    <Typography className="mb-3">
                        Users should avoid including information in an invitation that they do not
                        want other people with access to the shared link or video to see.
                    </Typography>

                    <Typography className="mb-3">
                        Where the app provides an option to disable, delete, or modify a shared
                        video or project, users may use the available controls.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        Your Rights and Choices
                    </Typography>

                    <Typography className="mb-3">
                        <Span className="font-semibold">
                            Depending on applicable law and the features available in the app,
                            you may have the following rights and choices regarding your personal
                            information:
                        </Span>
                    </Typography>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Access and Update
                    </Typography>

                    <Typography className="mb-3">
                        You may access or update your personal information through your account
                        settings, where available, or by contacting us.
                    </Typography>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Correction
                    </Typography>

                    <Typography className="mb-3">
                        You may request correction or updating of inaccurate or incomplete personal
                        information.
                    </Typography>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Deletion
                    </Typography>

                    <Typography className="mb-3">
                        If your account supports account creation, you may request deletion of your
                        account and associated data through the deletion method provided in the app
                        or through the contact details provided below.
                    </Typography>

                    <Typography className="mb-3">
                        Certain information may need to be retained where required by law, for
                        legitimate security purposes, to complete transactions, resolve disputes,
                        or comply with applicable legal obligations.
                    </Typography>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Withdrawal of Consent
                    </Typography>

                    <Typography className="mb-3">
                        Where processing is based on consent, you may withdraw your consent,
                        subject to applicable legal or contractual requirements and the
                        functionality of the service.
                    </Typography>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Marketing Opt-Out
                    </Typography>

                    <Typography className="mb-3">
                        You may opt out of promotional emails by using the unsubscribe option
                        provided in those communications or by contacting us. Essential
                        account-related and transactional communications may still be sent.
                    </Typography>

                    <Typography
                        variant="h4"
                        className="mt-5 mb-2 font-semibold"
                    >
                        Privacy Requests
                    </Typography>

                    <Typography className="mb-3">
                        You may contact us regarding questions, concerns, correction requests,
                        deletion requests, or other privacy-related matters using the contact
                        information provided below.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        Cookies and Tracking Technologies
                    </Typography>

                    <Typography className="mb-3">
                        We use cookies and similar technologies to remember preferences, maintain
                        website functionality, and analyze usage where applicable.
                    </Typography>

                    <Typography className="mb-3">
                        The app itself may also use technologies such as analytics or similar tools
                        where these are implemented to understand app performance, usage, crashes,
                        and user experience.
                    </Typography>

                    <Typography className="mb-3">
                        We will only identify specific analytics, advertising, or tracking services
                        in this Privacy Policy when those services are actually implemented in the
                        app.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        Third-Party Services
                    </Typography>

                    <Typography className="mb-3">
                        Engagement Invitation Video Maker may use third-party services to provide,
                        maintain, secure, analyze, or improve the app and its services.
                    </Typography>

                    <Typography className="mb-2">
                        <Span className="font-semibold">
                            Depending on the actual implementation, these services may include:
                        </Span>
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "unset",
                        }}
                    >
                        <Li>Payment processing services</Li>

                        <Li>Cloud hosting and storage services</Li>

                        <Li>Video rendering or processing services</Li>

                        <Li>Email and notification services</Li>

                        <Li>Analytics and performance monitoring services</Li>

                        <Li>Customer support services</Li>

                        <Li>Advertising or marketing services, where applicable</Li>
                    </Ul>

                    <Typography className="mt-3 mb-3">
                        The third-party services actually used by the app may process information
                        according to their own privacy policies and applicable terms.
                    </Typography>

                    <Typography className="mb-3">
                        We encourage you to review the privacy policies of third-party services
                        that you access or use through Engagement Invitation Video Maker.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        Children's Privacy
                    </Typography>

                    <Typography className="mb-3">
                        Engagement Invitation Video Maker is not intended to knowingly collect
                        personal data directly from children without the consent or authorization
                        required under applicable law.
                    </Typography>

                    <Typography className="mb-3">
                        Where applicable, we will comply with requirements relating to children's
                        personal data and applicable age-based privacy requirements.
                    </Typography>

                    <Typography className="mb-3">
                        If we learn that personal data has been collected in a manner that does not
                        comply with applicable requirements, we will take reasonable steps to
                        address the situation, including deletion where appropriate and legally
                        permitted.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        International Data Transfers
                    </Typography>

                    <Typography className="mb-3">
                        Your information may be stored or processed on servers or systems located
                        outside India if the third-party providers used by Engagement Invitation Video
                        Maker operate infrastructure in other countries.
                    </Typography>

                    <Typography className="mb-3">
                        This may include hosting, cloud storage, payment processing, analytics,
                        email, or video processing providers, where applicable.
                    </Typography>

                    <Typography className="mb-3">
                        Where required by applicable law, we will take reasonable steps and use
                        appropriate safeguards for international transfers and processing of
                        personal information.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        Account and Data Deletion
                    </Typography>

                    <Typography className="mb-3">
                        If Engagement Invitation Video Maker provides account creation, users can
                        request deletion of their account and associated personal data through the
                        account deletion functionality provided in the app or through our privacy
                        contact details.
                    </Typography>

                    <Typography className="mb-3">
                        Upon receiving a valid deletion request, we will process the request in
                        accordance with applicable law and our data retention requirements. Certain
                        information may be retained where required by law or reasonably necessary
                        for security, fraud prevention, financial records, dispute resolution, or
                        other legitimate purposes.
                    </Typography>

                    <Typography className="mb-3">
                        For Google Play compliance, the account deletion process should be
                        accessible to users and the deletion request should cover the applicable
                        account and associated data.
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        Updates to This Policy
                    </Typography>

                    <Typography className="mb-3">
                        We may update this Privacy Policy to reflect changes in our services,
                        technology, or legal requirements.
                    </Typography>

                    <Typography className="mb-3">
                        Updates will be posted on this page, and where appropriate, material
                        changes may be communicated through the app, email, or a notice on our
                        website.
                    </Typography>

                    <Typography className="mb-3">
                        <Span className="font-semibold">
                            Last Updated:
                        </Span>{" "}
                        February 2, 2026
                    </Typography>

                    <Typography
                        variant="h3"
                        className="mt-8 mb-2 font-semibold"
                    >
                        Contact Us
                    </Typography>

                    <Ul
                        style={{
                            listStyleType: "circle",
                        }}
                    >
                        <Li>
                            For questions, requests, or concerns about your privacy, please
                            contact us at:
                        </Li>

                        <Li>
                            <Span className="font-semibold">Email: </Span>
                            <ALink
                                href={handleEmailClick()}
                                target="_blank"
                                enableRipple={false}
                                rel="nofollow"
                                className="text_linear cursor-pointer">

                                support@myvideoinvites.com
                            </ALink>
                        </Li>

                        <Li>
                            <Span className="font-semibold">Address: </Span>
                            Infiapp Solution, Surat, Gujarat, India
                        </Li>

                        <Li>
                            For privacy, account deletion, or data-related requests, please
                            contact us using the email address above.
                        </Li>

                        <Li>
                            We will respond to your inquiries within 30 days.
                        </Li>
                    </Ul>
                </Box>
            </Box>
        </>
    );
}
