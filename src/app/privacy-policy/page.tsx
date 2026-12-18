import { cookies } from "next/headers";
import PrivacyPolicyPage from "./PrivacyPolicyPage";

export default async function page() {

    const cookieStore = await cookies();
    const addHideFooter = cookieStore.get("app_hide_footer")?.value;

    return (
        <PrivacyPolicyPage addHideFooter={addHideFooter === "true"} />
    );
}
