"use client";

import "./globals.css";
import {Box, CssBaseline, CssVarsProvider} from "@mui/joy";
import theme from "./components/ui/Theme";
import MenuBar from "./components/ui/MenuBar";
import { UserAuthContextProvider } from "./contexts/userContext";

// export const metadata = {
//   title: "SQLancer",
//   description: "DBMS testing system",
// };

export default function RootLayout({ children }) {
  return (
    <UserAuthContextProvider>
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
    </UserAuthContextProvider>
    
  );
}
