"use client";

import { CssVarsProvider, CssBaseline, Box } from "@mui/joy";
import Theme from "components/ui/Theme";
import RunTest from "components/sqlancer/RunTest";

export default function Home() {
    return (
        <CssVarsProvider theme={Theme}>
            <CssBaseline/>
            <Box
                sx={{
                    padding: "10vh"
                }}
            >
                <RunTest/>
            </Box>
        </CssVarsProvider>
    );
}
