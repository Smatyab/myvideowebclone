"use client";

import { Box, NonDraggableImage, Typography } from "@/components/ui-elements";
import CustomHead from "@/components/seo-meta/CustomHead";
import { getPublicDomain } from "@/utils/utils";

export default function NotFoundPage() {

    const domain = getPublicDomain();

    return (
        <>
            <CustomHead title={"Error 404"} />
            <Box className="fixed top-0 left-0 right-0 bottom-0 bg-white flex items-center justify-center z-1001">
                <Box className="text-center">
                    <NonDraggableImage
                        src=" /logo.svg"
                        alt="logo"
                        className="w-[150px] mx-auto cursor-pointer"
                        onClick={() => {
                            window.location.href = `${domain}`;
                        }} />

                    <Typography variant={"h2"} style={{ fontWeight: "600", marginTop: "30px" }}>
                        Not found (404)
                    </Typography>

                    <Typography style={{ marginTop: "10px" }}>
                        Sorry, the page you are looking for does not exist.
                    </Typography>

                    <Typography
                        style={{
                            textDecoration: "underline",
                            color: "blue",
                            cursor: "pointer",
                        }}
                        onClick={(): void => {
                            window.location.href = `${domain}`;
                        }}>
                        Go back to home
                    </Typography>
                </Box>
            </Box>

        </>
    );
}
