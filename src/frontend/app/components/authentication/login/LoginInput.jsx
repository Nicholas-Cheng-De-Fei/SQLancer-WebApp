import { useState } from "react";
import {Button, Input, Stack} from "@mui/joy";
import { executeSignInWithEmailAndPassword, executeSignOut } from "@/app/firebase/firebaseauth";

const LoginInput = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSigningIn, setIsSigningIn] = useState(false);

    const onSubmit = async () => {
        if (!isSigningIn) {
            setIsSigningIn(true);
            try {
                await executeSignInWithEmailAndPassword(email, password);
                // Navigate back to the dashboard
                window.location.href = '/pages/dashboard';  
            } catch (loginError) { // Catch for login errors thrown by firebase
                console.log(loginError);
                setIsSigningIn(false);
            }         
        }
    }

    return (
        <Stack
            direction={"column"}
            spacing={3}
            sx={{
                justifyContent: "center",
                alignItems: "flexStart",
                display: "flex"
            }}
        >
            <Input
                onChange={(input) => setEmail(input.target.value)}
                color="neutral"
                type="text"
                placeholder={"email"}
                variant="plain"
                sx={{
                    '--Input-focusedThickness': '0',
                }}
            />
            
            <Input
                onChange={(input) => setPassword(input.target.value)}
                color="neutral"
                type="text"
                placeholder={"Password"}
                variant="plain"
                sx={{
                    '--Input-focusedThickness': '0',
                }}
            />
            <Button
                type={"button"}
                variant={"solid"}
                color={"primary"}
                size={"lg"}
                onClick={onSubmit}
            >
                {"Login"}
            </Button>
        </Stack>
    );
};

export default LoginInput;