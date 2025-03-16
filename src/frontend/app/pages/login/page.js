"use client";

import { CssVarsProvider, CssBaseline, Box } from "@mui/joy";
import Theme from "components/ui/Theme";
import LoginContainer from "@/app/components/authentication/login/LoginContainer";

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
                <LoginContainer/>
            </Box>
        </CssVarsProvider>
    );
}