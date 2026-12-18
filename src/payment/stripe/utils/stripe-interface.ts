export interface PmProps {
    id: string
    object: string
    billing_details: BillingDetails
    card: Card
    created: number
    customer: string
    type: string
}

export interface BillingDetails {
    address: Address
    email: string
    name: string
    phone: string
}

export interface Address {
    city: string
    country: string
    line1: string
    line2: any
    postal_code: string
    state: string
}

export interface Card {
    brand: string
    country: string
    exp_month: number
    exp_year: number
    funding: string
    last4: string
}

export type IPmProps = PmProps;
