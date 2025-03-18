'use client'

import { useState } from 'react';
import {Avatar, Button, Box, Menu, MenuButton, MenuItem, Dropdown, IconButton, Typography} from "@mui/joy";
import { UserAuthContext } from "@/app/contexts/userContext";
import { executeSignOut } from '@/app/firebase/firebaseauth';


const UserStatus = () => {

    const { userName, isLoggedIn } = UserAuthContext();
    const statusBarWidth = "8vw";

    return (
        <Box
            sx={{
                width: statusBarWidth,
            }}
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
                        variant="soft"
                        sx={{
                            width: statusBarWidth,
                        }}
                    >
                        <Avatar variant="soft" />
                        <Typography
                            level={"title-lg"}
                        >
                            {userName}
                        </Typography>
                    </MenuButton>
                    <Menu
                        variant="soft"
                        onClick={executeSignOut}
                    >
                        <MenuItem
                            sx = {{
                                color: "red",
                                width: statusBarWidth,
                            }}
                        >
                            Sign out
                        </MenuItem>
                    </Menu>
                </Dropdown>
            }
        </Box>
    );
}

export default UserStatus;