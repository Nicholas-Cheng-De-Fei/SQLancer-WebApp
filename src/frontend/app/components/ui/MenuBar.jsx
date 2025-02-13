'use client'
import * as React from 'react';
import {Tabs, TabList, Tab, Grid, Typography, tabClasses} from '@mui/joy';
import Link from 'next/link';
import ModeSwitcher from "components/ui/ModeSwitcher";
import SQLancerLogo from "components/ui/SQLancerLogo";

const MenuBar = () => {
    return (
        <Grid
            container
            spacing={4}
            sx = {{
                justifyContent: "center",
                alignItems: "center"
            }}
        >
            <Grid size={3}>
                <SQLancerLogo />
            </Grid>
            <Grid size={8}>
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
                            <Typography
                                level={"title-lg"}
                                >
                                Run Tests
                            </Typography>
                        </Tab>
                        <Tab
                            variant={"soft"}
                            disableIndicator
                            component={Link}
                            href={"./ViewHistory"}
                        >
                            <Typography
                                level={"title-lg"}
                            >
                                View History
                            </Typography>
                        </Tab>
                    </TabList>
                </Tabs>
            </Grid>
            <Grid size={1}>
                <ModeSwitcher/>
            </Grid>
        </Grid>

    )
}

export default MenuBar;