"use client"
import Footer from '@/components/footer/Footer'
import CustomHead from '@/components/seo-meta/CustomHead'
import { Box, Typography, Span, Ul, Li, ALink } from '@/components/ui-elements'
import { getPublicDomain, handleEmailClick } from '@/utils/utils'


export default function RefundPolicy({ addHideFooter }: { addHideFooter: boolean }) {
    return (
        <>

            <CustomHead title={"Refund Policy - Myvideoinvites"}
                image={{ link: `${getPublicDomain()}/images/refund.png`, width: 473, height: 330 }}
                description="Get peace of mind with our straightforward Refund Policy! Quick, easy returns to ensure your satisfaction. Click to find out how we make refunds simple!"
                canonical={`${getPublicDomain()}/refund-policy`}
                url={`${getPublicDomain()}/refund-policy`}
                robots={'noindex'}
            />
            <Box className="py-12.5 max-sm:py-5 px-3.75">
                <Box className="flex items-center flex-col">
                    <Typography variant='h1' className="text_linear font-bold text-center mx-auto sm:mb-5 max-sm:text-[clamp(1.125rem,5.8vw,1.55rem)] max-sm:leading-tight">
                        Refund & Cancellation Policy
                    </Typography>
                    <Box className="w-[80%] max-sm:w-full mx-auto">
                        <Typography className="mt-3 mb-2 text-justify text-[13px] leading-5 sm:text-base sm:leading-normal">
                            At Myvideoinvites, we provide customized digital invitation video services. This policy is designed in accordance with applicable Indian consumer protection and digital service regulations.
                        </Typography>

                        <Typography variant="h2"
                            textSize={'text-[20px]'}
                            className="mt-5 mb-3 font-bold">
                            Cancellation Policy
                        </Typography>

                        <Typography className='mb-2'>
                            Orders can be cancelled only before the video production or customization process has started. Once the production work has begun, cancellations will not be accepted, as the service involves personalized digital content created specifically for the customer.
                        </Typography>
                        <Typography className='mb-2'>
                            To request a cancellation, please contact us at <ALink href={handleEmailClick()} target="_blank" enableRipple={false} rel="nofollow" className="text_linear cursor-pointer">support@myvideoinvites.com</ALink>  with your order details.
                        </Typography>

                        <Typography
                            variant="h2"
                            textSize={'text-[20px]'}
                            className="mt-5 mb-3 font-bold">
                            Refund Policy
                        </Typography>

                        <Typography className='mb-2'>
                            Due to the digital and customized nature of our services, refunds are generally not applicable once production has started or the video has been delivered.
                        </Typography>

                        <Typography className='mb-2'>Refunds may be considered only in the following cases: </Typography>

                        <Ul className="mb-2">
                            <Li>If cancellation is requested before production begins</Li>
                            <Li>If Myvideoinvites is unable to deliver the service</Li>
                            <Li>If there is a verified technical error from our side that cannot be corrected</Li>
                        </Ul>

                        <Typography className='mb-2'>
                            Refund requests must be made within 7 days of purchase
                        </Typography>

                        <Typography
                            variant="h2"
                            textSize={'text-[20px]'}
                            className="mt-5 mb-3 font-bold">
                            Refund Processing
                        </Typography>

                        <Typography className='mb-2'>
                            If approved, refunds will be processed to the original payment method within 5 to 7 working days. Processing time may vary depending on your bank or payment provider.
                        </Typography>

                        <Typography
                            variant="h2"
                            textSize={'text-[20px]'}
                            className="mt-5 mb-3 font-bold">
                            Non-Refundable Cases
                        </Typography>

                        <Typography className='mb-2'>
                            Refunds will not be provided if:
                        </Typography>

                        <Ul className="mb-2">
                            <Li>The video has already been delivered as per the submitted details</Li>
                            <Li>Incorrect or incomplete information was provided by the customer</Li>
                            <Li>Dissatisfaction is based on personal preference after delivery</Li>
                        </Ul>

                        <Typography
                            variant="h2"
                            textSize={'text-[20px]'}
                            className="mt-5 mb-3 font-bold">
                            Compliance with Indian Law
                        </Typography>

                        <Typography className='mb-2'>
                            This policy is governed by the Consumer Protection Act, 2019 and applicable Indian laws related to digital services.
                        </Typography>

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
                            <Li>For any refund or cancellation requests, please contact:</Li>
                            <Li className="pl-8 font-bold list-none">Email: <ALink
                                href={handleEmailClick()}
                                target="_blank"
                                enableRipple={false}
                                rel="nofollow"
                                className="text_linear cursor-pointer">
                                {" "}
                                support@myvideoinvites.com
                            </ALink></Li>
                            <Li className="pl-8 font-bold list-none">Address: NITYA Technologies, Surat, Gujarat, India</Li>
                        </Ul>
                    </Box>
                </Box>
            </Box>
            {!addHideFooter && <Footer />}
        </>
    )
}
