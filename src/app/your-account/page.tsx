import { getUserId } from "@/services/domain-checker-server";
import { redirect } from "next/navigation";
import MyAccount from "@/components/profile/MyAccount";
import { Suspense } from "react";

export default async function page() {
    const userId: string | undefined = await getUserId();
    if (!userId) {
        redirect("/login");
    }
    return (
        <Suspense fallback={null}>
            <MyAccount />
        </Suspense>
    );
}