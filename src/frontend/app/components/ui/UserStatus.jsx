'use client'

import { useState } from 'react';
import {Avatar, Button, Box, Menu, MenuButton, MenuItem, Dropdown, IconButton, Typography, Stack} from "@mui/joy";
import { UserAuthContext } from "@/app/contexts/userContext/UserContext";
import { executeSignOut } from '@/app/firebase/firebaseauth';


const UserStatus = () => {

    const { userName, isLoggedIn } = UserAuthContext();

    return (
        <Box
        >
            {isLoggedIn == false ? 
                <Button
                    component="a"
                    href="./login"
                > Login/Register
                </Button>
            :
                <Dropdown>
                    <MenuButton
                        variant="outlined"
                    >
                        <Stack
                            direction={"row"}
                            spacing={2}
                            sx={{
                                alignItems: "center",
                            }}
                        >
                            <Avatar variant="soft" size={"sm"}/>
                            <Typography
                                level={"title-md"}
                            >
                                {userName}
                            </Typography>
                        </Stack>

                    </MenuButton>
                    <Menu
                        variant="soft"
                        onClick={executeSignOut}
                        color={"danger"}
                    >
                        <MenuItem>
                            Sign out
                        </MenuItem>
                    </Menu>
                </Dropdown>
            }
        </Box>
    );
}

export default UserStatus;