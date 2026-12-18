import React, { useEffect, useState } from 'react';
import { AddressElement } from "@stripe/react-stripe-js";
import { StripeElements } from "@stripe/stripe-js";
import toast from "react-hot-toast";
import api from "@/payment/stripe/utils/stripe-api";
import { Address, PmProps } from "@/payment/stripe/utils/stripe-interface";
import { hideLoader, showLoader } from "@/utils/element-utils";
import { boxStyle, inputStyle } from "@/payment/stripe/utils/stripe-utils";
import { Box, Button, Input, Label } from "@/components/ui-elements";

interface StripeEditProps {
    elements: StripeElements | null
    emailId: string
    editPmObj: PmProps | undefined
    setType: React.Dispatch<React.SetStateAction<string>>
}

export default function StripeEdit(props: StripeEditProps) {
    const [expiration, setExpiration] = useState<string>('');
    const [isValid, setIsValid] = useState<boolean>(true);
    const cvvInput = React.useRef<HTMLInputElement | null>(null);

    useEffect(() => {
        if (props.editPmObj) {
            let expMonth = `${props.editPmObj.card.exp_month}`;
            let expYear = `${props.editPmObj.card.exp_year}`;

            if (expMonth.length === 1) {
                expMonth = `0${expMonth}`;
            }

            if (expYear.length === 4) {
                expYear = expYear.slice(-2);
            }
            setExpiration(`${expMonth}/${expYear}`);
        }
    }, []);

    const handleEdit = async (e: any) => {
        e.preventDefault();

        if (props.elements == null) {
            toast.error("Something went wrong, please try again later");
            return;
        }

        if (!(expiration && isValid)) {
            toast.error("Exp date in not valid");
            return;
        }

        let month = expiration.slice(0, 2);
        let year = expiration.slice(3);

        showLoader();

        const billing_details: {
            name: string,
            email: string,
            address: Address | undefined,
            phone: string | undefined
        } = {
            name: "",
            email: props.emailId,
            address: undefined,
            phone: undefined
        }

        const addressElement = await props.elements.getElement(AddressElement)!.getValue();
        if (addressElement.complete) {
            billing_details.name = addressElement.value.name;
            billing_details.address = addressElement.value.address;
            billing_details.phone = addressElement.value.phone;
        } else {
            toast.error("Please provide details.");
            hideLoader();
            return;
        }

        api.update({
            pm: props.editPmObj!.id,
            billing_details: JSON.stringify(billing_details),
            month: month,
            year: year
        }).then((data) => {
            hideLoader();
            if (!data.success) {
                toast.error("Something went wrong.");
                return;
            }
            if (props.editPmObj) {
                if (month && year) {
                    props.editPmObj.card.exp_month = Number(month);
                    props.editPmObj.card.exp_year = Number(year);
                }
                // @ts-ignore
                props.editPmObj.billing_details = billing_details;
            }
            props.setType("checkout");
        }).catch(() => {
            toast.error("Update failed");
            hideLoader();
        })

    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        let value = e.target.value;
        value = value.replace(/\D/g, '');

        let newVal = value;
        if (value.length <= 2) {
            if (value.length === 1 && Number(value) > 1) {
                newVal = '0' + value;
            }
            setExpiration(newVal);
        } else if (value.length <= 4) {
            newVal = `${value.slice(0, 2)}/${value.slice(2)}`;
            setExpiration(newVal);
        } else {
            setExpiration(expiration);
        }

        let isValid_ = isValidExpiration(newVal);
        cvvInput.current && (cvvInput.current!.style.color = `${!isValid_ && newVal.length === 5 ? "#ff0000" : "#000000"}`);
        setIsValid(isValid_);
    };

    const isValidExpiration = (exp: string): boolean => {
        const [month, year] = exp.split('/').map(Number);
        const currentDate = new Date();
        const currentYear = currentDate.getFullYear() % 100; // Last two digits of the current year
        return (
            /^\d{2}\/\d{2}$/.test(exp) &&
            month >= 1 &&
            month <= 12 &&
            (year > currentYear || (year === currentYear && month >= (currentDate.getMonth() + 1)))
        );
    };

    return (
        <Box style={{ paddingTop: '5px' }}>
            <Box className="mb-[10px]">
                <Label className={"stripe-label"}>Card Number</Label>
                <Box
                    style={{ ...boxStyle, padding: '0' }}>
                    <Input
                        style={{
                            ...inputStyle,
                            width: '100%',
                            height: '100%',
                            paddingLeft: '10px',
                            cursor: 'not-allowed'
                        }}
                        value={`**** **** **** ${props.editPmObj?.card.last4}`}
                        disabled={true}

                    />
                </Box>
            </Box>


            <Box className={"flex gap-5 mb-[10px]"}>
                <Box className="flex-1">
                    <Label className={"stripe-label"}>Expiration Date</Label>
                    <Box
                        style={{ ...boxStyle, padding: '0' }}>

                        <Input
                            ref={cvvInput}
                            style={{
                                ...inputStyle,
                                width: '100%',
                                height: '100%',
                                paddingLeft: '10px',
                                borderRadius: "5px",
                            }}
                            value={expiration}
                            onChange={handleChange}
                            onBlur={() => {
                                cvvInput.current && (cvvInput.current!.style.color = `${!isValid ? "#ff0000" : "#000000"}`);
                            }}
                            maxLength={5}
                            type="tel"
                            placeholder="MM / YY"
                        />
                    </Box>
                </Box>

                <Box className="flex-1">
                    <Label className={"stripe-label"}>CVV</Label>
                    <Box
                        style={{ ...boxStyle, padding: '0' }}>
                        <Input
                            style={{
                                ...inputStyle,
                                width: '100%',
                                height: '100%',
                                paddingLeft: '10px',
                                cursor: 'not-allowed'
                            }}
                            value={`***`}
                            disabled={true}

                        />
                    </Box>
                </Box>
            </Box>

            <Box className="mb-5">
                <AddressElement
                    options=
                    {
                        {
                            mode: "billing",
                            fields: {
                                phone: "always",
                            },
                            validation: {
                                phone: {
                                    required: 'always'
                                },
                            },
                            defaultValues: {
                                name: props.editPmObj?.billing_details.name,
                                address: props.editPmObj?.billing_details.address,
                                phone: props.editPmObj?.billing_details.phone,
                            }
                        }
                    }
                />
            </Box>

            {/*<Button*/}
            {/*    className="bg_linear mb-5 text-white w-full py-[10px] normal-case text-[17px]"*/}
            {/*    onClick={handleEdit}>*/}
            {/*    Update*/}
            {/*</Button>*/}

            <Button onClick={handleEdit} className="payBtnDisabled my-4">
                Update
            </Button>

        </Box>
    )
}
