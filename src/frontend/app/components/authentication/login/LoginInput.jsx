import { useState } from "react";
import {Alert, Button, Box, Input, Stack, Typography, Link} from "@mui/joy";
import Check from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { executeSignInWithEmailAndPassword } from "@/app/firebase/firebaseauth";

const LoginInput = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [signInSuccess, setSignInSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    // Function to handle the error and display the appropriate error message
    const handleLoginError = (error) => {
        const errorType = error.type;
        if (errorType == "auth/user-not-found") {
            setErrorMessage("User not found");
        } else if (errorType == "auth/wrong-password" || errorType == "auth/invalid-email") {
            setErrorMessage("Invalid email or password");
        } else if (errorType == "auth/user-disabled") {
            setErrorMessage("User account has been disabled");
        } else if (errorType == "auth/too-many-requests") {
            setErrorMessage("Too many requests, please try again later");
        } else {
            setErrorMessage("An error occured, please try again later");
        }
    }

    const onSubmit = async () => {
        try {
            await executeSignInWithEmailAndPassword(email, password);
            setErrorMessage(null);
            setSignInSuccess(true);
            // Upon successful login navigate back to the dashboard
            window.location.href = '/pages/dashboard';
        } catch (loginError) { // Catch for login errors thrown by firebase
            handleLoginError(loginError);
        }         
    }

    return (
        <Stack
            direction={"column"}
            spacing={3}
            sx={{
                justifyContent: "center",
                alignItems: "center",
                alignItems: "flexStart",
                display: "flex"
            }}
        >
            <Box 
                sx={{
                    minHeight: 72
                }}
            >
                {signInSuccess && (
                    <Alert 
                        variant="soft" 
                        color="success" 
                        startDecorator={<Check/>}
                    >
                        Login successful!
                    </Alert>
                )}
                {errorMessage && (
                    <Alert 
                        variant="soft"
                        color="danger"
                        startDecorator={<CloseIcon/>}
                    >
                        {errorMessage}
                    </Alert>
                )}
            </Box>
            <Input
                onChange={(input) => setEmail(input.target.value)}
                color="neutral"
                type="text"
                placeholder={"Email"}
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
            <Typography
                endDecorator={<Link
                        component="button"
                        onClick={(() => window.location.href = './register')}
                    >
                        Sign up
                    </Link>}
                sx={{ fontSize: 'sm', alignSelf: 'center' }}
            >
                Don&apos;t have an account?
            </Typography>
        </Stack>
    );
};

export default LoginInput;