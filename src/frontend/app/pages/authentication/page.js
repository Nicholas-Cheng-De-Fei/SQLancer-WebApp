"use client";
import { CssVarsProvider, CssBaseline, Box } from "@mui/joy";
import Theme from "components/ui/Theme";
import LoginInputBox from "@/app/components/authentication/login/LoginInputBox";

export default function Home() {
    return (
        <CssVarsProvider theme={Theme}>
            <CssBaseline/>
            <Box>
                <LoginInputBox/>
            </Box>
        </CssVarsProvider>
    );
}