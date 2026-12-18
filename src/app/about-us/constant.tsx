import { Box,BR,Li,Typography,Ul } from "@/components/ui-elements";
import { getPublicDomain } from "@/utils/utils";
import {
Baby,
Bell,
Cake,
CircleDot,
Gem,
Gift,
Heart,
Megaphone,
PartyPopper,
Ribbon,
Scissors,
Shirt,
Sparkles
} from "lucide-react";

import { GiEarrings } from "react-icons/gi";

const domain: string = getPublicDomain();

const headFaqs = [
    {
        question: "1. What is the pricing model for Myvideoinvites?",
        answer: "Myvideoinvites Pro offers various pricing plans, including free trials, subscriptions, and single template purchases. With the free trial, users can access a limited set of resources or templates. However, by opting for a subscription plan, customers gain full access to customization features, a broader range of templates, and additional resources. Alternatively, users can choose to purchase a single template, allowing them to acquire a specific template or resource of their choice.",
    },
    {
        question: "2. What is the difference between the Subscription Plan and the Single Template Purchase?",
        answer: "Subscription Plan: This plan provides access to all premium features, customization options, regular updates, and exclusive tools like the background remover and many more. It is billed on a monthly, quarterly, or yearly basis, depending on your preference. Single Template Purchase: With this plan, you can buy a specific template for a one-time payment. This option grants you lifetime access to the chosen template.",
    },
    {
        question: "3. How to Contact Myvideoinvites for any Subscription Related Query or Problems?",
        answer: "To contact Myvideoinvites regarding any subscription-related queries or other issues, you can reach out to them at support@myvideoinvites.com.",
    },
    {
        question: "4. How do I purchase a single template from Myvideoinvites?",
        answer: "Choose the premium template you wish to purchase. Once you've selected the template, click on the 'Customize This Template' button. After clicking the button, a pop-up will appear with two options: the first is to buy a subscription, and the second is to buy a single template. Choose the 'Buy Single Template' option. Selecting 'Buy Single Template' will allow you to proceed with the purchase of the individual template. After the purchase, customize the template according to your needs.",
    },
    {
        question: "5. How do I purchase a subscription of Myvideoinvites?",
        answer: "There are two convenient ways to purchase a subscription from Myvideoinvites: 1. Navigate to the 'Pricing' section in the header. Here, you'll find three subscription plans - monthly, quarterly, and yearly. Choose the plan that suits your needs and proceed to purchase the subscription. 2. Alternatively, select a premium template and click on the 'Customize This Template' button. A pop-up will appear presenting two options: the first is to buy a subscription, and the second is to buy a single template. Opt for the 'Buy a Subscription' option. After completing the subscription purchase, you will gain access to the full range of Myvideoinvites offerings.",
    },
    {
        question: "6. Is there a limit to how many templates I can purchase with the Single Template option?",
        answer: "No, there is no limit. You can purchase as many templates as you like, and each template comes with lifetime access.",
    },
    {
        question: "7. How does the billing work for the Subscription Plan?",
        answer: "The Subscription Plan is billed based on the selected frequency (monthly, quarterly, or yearly). Users enjoy uninterrupted access to premium features as long as their subscription is active.",
    },
];

const dEverything = [
    {
        icons: Heart,
        name: "Wedding Invitation Video",
        path: "/wedding-invitation-video",
    },
    {
        icons: Gem,
        name: "Engagement Invitation Video",
        path: "/engagement-invitation-video",
    },
    {
        icons: Cake,
        name: "Birthday Invitation Video",
        path: "/birthday-invitation-video",
    },
    {
        icons: Baby,
        name: "Baby Shower Invitation Video",
        path: "/baby-shower-invitation-video",
    },
];

const dEverything2 = [
    {
        icons: Sparkles,
        name: "Naming Invitation Video",
        path: "/naming-ceremony-invitation-video",
    },
    {
        icons: Gift,
        name: "Anniversary Invitation Video",
        path: "/anniversary-invitation-video",
    },
    {
        icons: PartyPopper,
        name: "Festival Invitation Video",
        path: "/festival-invitation-video",
    }


];

const dEverything3 = [
    {
        icons: Shirt,
        name: "Half Sarees Invitation Video",
        path: "/half-saree-function-invitation-video",
    },
    {
        icons: Ribbon,
        name: "Inauguration Invitation Video",
        path: "/inauguration-invitation-video",
    },
    {
        icons: Bell,
        name: "Puja Invitation Video",
        path: "/pooja-invitation-video",
    },
    {
        icons: GiEarrings,
        name: "Ear Piercing Invitation Video",
        path: "/ear-piercing-ceremony-invitation-video",

    },
];

const dEverything4 = [
    {
        icons: Scissors,
        name: "Mundan Invitation Video",
        path: "/mundan-ceremony-invitation-video",
    },
    {
        icons: Megaphone,
        name: "Announcement Video Maker",
        path: "/announcement-video-maker",
    }
];

const dEverything5 = [
    {
        icons: CircleDot,
        name: "Thread Invitation Video",
        path: "/thread-ceremony-invitation-video",
    },
];


const WeWork: { icons?: string; heading: string; text: string }[] = [];

const pageFaqs = [
    {
        question: "1. What is the pricing model for MyVideo?",
        answer: <Typography>MyVideo Pro offers various pricing plans, including free trials, subscriptions, and
            purchase single templates. With the free trial, users can access a limited set of resources or templates.
            However, by opting for a subscription plan, customers gain full access to customization features, a broader
            range of templates, and additional resources. Alternatively, users can choose to purchase a single template,
            allowing them to acquire a specific template or resource of their choice.</Typography>,
    },
    {
        question:
            "2. What is the difference between the Subscription Plan and the Single Template Purchase?",
        answer: <>
            <Typography>
                Subscription Plan: This plan provides access to all premium
                features, customization options, regular updates, and exclusive
                tools like the background remover and many more.. It is billed
                on a monthly, quarterly, or yearly basis, depending on your
                preference.
            </Typography>
            <BR />
            <Typography>
                Single Template Purchase: With this plan, you can buy a specific
                template for a one-time payment. This option grants you lifetime
                access to the chosen template.
            </Typography>
        </>,
    },
    {
        question: "3. How to Contact MyVideo for any Subscription Related Query or Problems?",
        answer: <Typography>
            To contact MyVideo regarding any subscription-related queries
            or other issues, you can reach out to them at
        </Typography>,
    },
    {
        question: "4. How do I purchase a single template from MyVideo?",
        answer: <>
            <Box textSize={"max-sm:text-[15px] max-2sm:text-[13px]"}>
                <Ul>
                    <Li className="text-black mb-2">
                        Choose the premium template you wish to purchase.
                    </Li>
                    <Ul className="text-black mb-2">
                        Once you've selected the template, click on the "Customize This
                        Template" button.
                    </Ul>
                    <Li className="text-black mb-2">
                        After clicking the button, a pop-up will appear with two
                        options: the first is to buy a subscription, and the second is
                        to buy a single template. Choose the "Buy Single Template"
                        option.
                    </Li>
                    <Li className="text-black mb-2">
                        Selecting "Buy Single Template" will allow you to proceed with
                        the purchase of the individual template.
                    </Li>
                    <Li className="text-black mb-2">
                        After the purchase, customize the template according to your
                        needs.
                    </Li>
                </Ul>
            </Box>
        </>,
    },
    {
        question: "5. How do I purchase a subscription of MyVideo?",
        answer: <>
            <Typography>
                There are two convenient ways to purchase a subscription from
                MyVideo:
            </Typography>
            <BR />
            <Typography>
                1. Navigate to the "Pricing" section in the header. Here, you'll
                find three subscription plans - monthly, quarterly, and yearly.
                Choose the plan that suits your needs and proceed to purchase
                the subscription.
            </Typography>
            <BR />
            <Typography>
                2. Alternatively, select a premium template and click on the
                "Customize This Template" button. A pop-up will appear
                presenting two options: the first is to buy a subscription, and
                the second is to buy a single template. Opt for the "Buy a
                Subscription" option. After completing the subscription
                purchase, you will gain access to the full range of MyVideo
                offerings.
            </Typography>
        </>,
    },
    {
        question: "6. Is there a limit to how many templates I can purchase with the Single Template option?",
        answer: <Typography>
            No, there is no limit. You can purchase as many templates as you like, and each template comes with lifetime access.
        </Typography>,
    },
    {
        question: "7. How does the billing work for the Subscription Plan?",
        answer: <Typography>
            The Subscription Plan is billed based on the selected frequency (monthly, quarterly, or yearly). Users enjoy uninterrupted access to premium features as long as their subscription is active.
        </Typography>,
    },
];
const sections = [
    dEverything,
    dEverything2,
    dEverything3,
    dEverything4,
    dEverything5,
];
const statsData = [
    { value: "200K+", label: "Designer’s time saving" },
    { value: "1M+", label: "Monthly Designs Created" },
    { value: "500K+", label: "Users" },
    { value: "200K+", label: "Invitation created every month" },
];


export const aboutConstant = {
    headFaqs,
    dEverything,
    dEverything2,
    dEverything3,
    dEverything4,
    dEverything5,
    WeWork,
    pageFaqs,
    statsData,
    sections
};