"use client"

import "./globals.css";
import {CssBaseline, CssVarsProvider} from "@mui/joy";
import theme from "components/ui/Theme";
import {UserAuthContextProvider} from "@/app/contexts/userContext/UserContext";
import {TestOptionsProvider} from "@/app/contexts/testOptionsContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
        <head>
            <title>SQLancer</title>
        </head>
        <body>
        <TestOptionsProvider>
            <UserAuthContextProvider>
                <CssVarsProvider theme={theme}>
                    <CssBaseline />
                    {children}
                </CssVarsProvider>
            </UserAuthContextProvider>
        </TestOptionsProvider>
        </body>
    </html>
  );
}
