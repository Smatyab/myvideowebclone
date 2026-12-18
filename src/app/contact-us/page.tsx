import ContactUs from '@/app/contact-us/ContactUs';
import { cookies } from 'next/headers';

export default async function page() {

    const cookieStore = await cookies();
    const addHideFooter = cookieStore.get("app_hide_footer")?.value;

    return <ContactUs addHideFooter={addHideFooter === "true"} />
}
