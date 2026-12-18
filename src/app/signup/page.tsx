import { getUserId } from "@/services/domain-checker-server";
import { redirect } from "next/navigation";
import SignUpPage from "@/app/signup/SignUpPage";

export default async function index() {
    const userId: string | undefined = await getUserId();
    if (userId) {
        redirect("/");
    }

    return <SignUpPage />
}
