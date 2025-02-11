'use client'
import * as React from 'react';
import {Tabs, TabList, Tab, Grid, Typography, tabClasses, Stack} from '@mui/joy';
import Link from 'next/link';
import ModeSwitcher from "components/ui/ModeSwitcher";
import SQLancerLogo from "components/ui/SQLancerLogo";
import TerminalIcon from "@mui/icons-material/Terminal";
import {HistoryEduRounded} from "@mui/icons-material";

const MenuBar = () => {
    return (
        <Stack
            direction={"row"}
            spacing={12}
            sx = {{
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <SQLancerLogo />
            <Stack size={8}>
                <Tabs aria-label="tabs" defaultValue={0} sx={{ bgcolor: 'transparent' }}>
                    <TabList
                        disableUnderline
                        sx={{
                            p: 0.5,
                            gap: 0.5,
                            borderRadius: 'xl',
                            bgcolor: 'background.level1',
                            [`& .${tabClasses.root}[aria-selected="true"]`]: {
                                bgcolor: 'background.surface',
                            },
                        }}
                    >
                        <Tab
                            variant={"soft"}
                            disableIndicator
                            component={Link}
                            href={"./dashboard"}
                        >
                            <TerminalIcon/>
                            <Typography
                                level={"title-lg"}
                                >
                                Run Test
                            </Typography>
                        </Tab>
                        <Tab
                            variant={"soft"}
                            disableIndicator
                            component={Link}
                            href={"./log"}
                        >
                            <HistoryEduRounded/>
                            <Typography
                                level={"title-lg"}
                            >
                                View History
                            </Typography>
                        </Tab>
                    </TabList>
                </Tabs>
            </Stack>
            <ModeSwitcher/>
        </Stack>

    )
}

export default MenuBar;