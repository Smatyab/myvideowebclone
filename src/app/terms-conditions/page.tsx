import TermConditionPage from "./TermConditionPage";
import { cookies } from 'next/headers';

export default async function page() {
    const cookieStore = await cookies();
    const addHideFooter = cookieStore.get("app_hide_footer")?.value;

    return (
        <TermConditionPage addHideFooter={addHideFooter === "true"} />
    );
}