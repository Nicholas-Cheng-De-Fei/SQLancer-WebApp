import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {Box, CssBaseline, CssVarsProvider} from "@mui/joy";
import Head from "next/head"
import theme from "components/ui/Theme";
import MenuBar from "components/ui/MenuBar";
import {UserAuthContextProvider} from "@/app/contexts/userContext";

export const metadata = {
  title: "SQLancer",
  description: "DBMS testing system",
};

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
