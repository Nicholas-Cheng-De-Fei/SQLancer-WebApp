'use client'
import * as React from 'react';
import {Tabs, TabList, Tab, tabClasses, Grid, Typography} from '@mui/joy';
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
                <Tabs
                    variant={"plain"}
                >
                    <TabList
                        disableUnderline
                    >
                        <Tab
                            variant={"soft"}
                            disableIndicator
                            component={"a"}
                            href={"./dashboard"}>
                            <Typography
                                level={"title-lg"}
                                >
                                Run Tests
                            </Typography>
                        </Tab>
                        <Tab
                            variant={"soft"}
                            disableIndicator
                            component={"a"}
                            href={"./log"}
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