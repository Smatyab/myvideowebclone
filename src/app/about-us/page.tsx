import AboutUs from "@/app/about-us/About-Us";
import {getUserId} from "@/services/domain-checker-server";

export default async function page() {
    const userId = await getUserId();
    return <AboutUs />
}