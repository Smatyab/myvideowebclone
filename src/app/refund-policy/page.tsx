import { cookies } from "next/headers";
import RefundPolicy from "./RefundPolicy";

export default async function page() {

    const cookieStore = await cookies();
    const addHideFooter = cookieStore.get("app_hide_footer")?.value;

    return (
        <RefundPolicy addHideFooter={addHideFooter === "true"} />
    );
}
