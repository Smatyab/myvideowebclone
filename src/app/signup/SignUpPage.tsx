"use client";
import { Box } from "@/components/ui-elements";
import CustomHead from "@/components/seo-meta/CustomHead";
import SignupBox from "@/components/authentication/SignUpBox";

export default function SignUpPage() {
    return (
        <>
            <CustomHead
                robots={"noindex"}
                title={"Signup"} />
            <Box className="h-[calc(100vh-80px)] w-full flex flex-col items-center justify-center p-4" style={{ background: "linear-gradient(rgba(255, 153, 102, 0.15), rgba(255, 94, 98, 0.15), white)" }}>
                <SignupBox />
            </Box>
        </>
    );
}