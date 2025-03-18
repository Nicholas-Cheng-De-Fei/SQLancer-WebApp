"use client";

import {Box} from "@mui/joy";
import RegisterContainer from "@/app/components/authentication/register/RegisterContainer";

export default function Home() {
    return (
        <Box
            sx={{
                justifyContent: "center",
                alignItems: "flexStart",
                display: "flex",
            }}
        >
            <RegisterContainer/>
        </Box>
    );
}