import DraftList from "@/app/drafts/draft";
import { getUserId } from "@/services/domain-checker-server";
import { redirect } from "next/navigation";

export default async function DraftsPage() {
    const userId: string | undefined = await getUserId();

    if (!userId) {
        redirect("/login");
    }
    return <DraftList />;
}

