"use client"
import ForgotPass from '@/components/authentication/ForgotPass';
import LoginBox from '@/components/authentication/LoginBox';
import CustomHead from '@/components/seo-meta/CustomHead';
import { Box } from '@/components/ui-elements';
import { getPublicDomain } from '@/utils/utils';
import { useState } from 'react';

export default function LoginPage() {
    const [forgot, setForgot] = useState<boolean>(false);
    return (
        <>
            <CustomHead
                robots={"noindex"}
                title={"Login"}
                url={`${getPublicDomain()}/login`} />
            <Box className="h-[calc(100vh-80px)] w-full flex flex-col items-center justify-center p-4" style={{ background: "linear-gradient(rgba(255, 153, 102, 0.15), rgba(255, 94, 98, 0.15), white)" }}>
                {forgot ? (
                    <ForgotPass setForgot={setForgot} />
                ) : (
                    <LoginBox forgot={forgot} setForgot={setForgot} />
                )}
            </Box>
        </>
    )
}