"use client"

import "./globals.css";
import {CssBaseline, CssVarsProvider} from "@mui/joy";
import theme from "components/ui/Theme";
import {UserAuthContextProvider} from "@/app/contexts/userContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
        <head>
            <title>SQLancer</title>
        </head>
        <body>
        <UserAuthContextProvider>
            <CssVarsProvider theme={theme}>
                <CssBaseline />
                {children}
            </CssVarsProvider>
        </UserAuthContextProvider>
        </body>
    </html>
  );
}
