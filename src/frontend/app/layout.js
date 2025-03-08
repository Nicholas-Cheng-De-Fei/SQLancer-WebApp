import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {Box, CssBaseline, CssVarsProvider} from "@mui/joy";
import Head from "next/head"
import theme from "./components/ui/Theme";
import MenuBar from "./components/ui/MenuBar";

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
            <CssVarsProvider theme={theme}>
                <CssBaseline />
                <Box sx={{
                    width:"70vw",
                    margin: "0 auto"}}>
                    <Box sx={{marginBottom: "5vh"}}>
                        <MenuBar/>
                    </Box>
                    <Box sx={{marginBottom: "5vh"}}>
                        {children}
                    </Box>
                </Box>
            </CssVarsProvider>
        </body>
    </html>
  );
}
