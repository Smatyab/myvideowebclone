import VideoPage from "@/components/reactNativeApp/video-page/VideoPage";
import { IProductPage } from "@/interface/iIVideoTemplate";

interface Props {
    params: Promise<{ slug: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

async function getData(slug: string) {
    try {
        return undefined;
    } catch (e) {
        return undefined;
    }
}

export default async function page(props: Props) {

    const resolvedParams = await props.params;
    const slug = resolvedParams.slug;


    let data: IProductPage | undefined = undefined;



    return <VideoPage templatePage={data!} slug={slug} />
}


