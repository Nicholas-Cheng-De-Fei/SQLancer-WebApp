"use client";

import { CssVarsProvider, CssBaseline, Box } from "@mui/joy";
import Theme from "components/ui/Theme";
import RegisterContainer from "@/app/components/authentication/register/RegisterContainer";

export default function Home() {
    return (
        <CssVarsProvider theme={Theme}>
            <CssBaseline/>
            <Box
                sx={{
                    justifyContent: "center",
                    alignItems: "flexStart",
                    display: "flex",
                }}
            >
                <RegisterContainer/>
            </Box>
        </CssVarsProvider>
    );
}