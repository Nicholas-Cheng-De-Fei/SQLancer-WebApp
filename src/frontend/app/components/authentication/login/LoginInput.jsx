import { useState } from "react";
import Link from "next/link";
import {Alert, Button, Box, Input, Stack, Typography} from "@mui/joy";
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
        switch (error) {
            case "auth/user-not-found":
                setErrorMessage("User not found");
                break;
            case "auth/invalid-credential":
                setErrorMessage("Invalid email or password");
                break;
            case "auth/user-disabled":
                setErrorMessage("User account has been disabled");
                break;
            case "auth/too-many-requests":
                setErrorMessage("Too many requests, please try again later");
                break;
            case "auth/invalid-email":
                setErrorMessage("Invalid email");
                break;
            case "missing inputs":
                setErrorMessage("Please enter an email and a password");
                break;
            default:
                setErrorMessage("An error occurred, please try again later");
        }        
    }

    const onSubmit = async () => {
        // Carry out input validation before signing in
        if (email == "" || password == "") {
            handleLoginError("missing inputs");
        } else {
            try {
                // Sign in with the email and password
                await executeSignInWithEmailAndPassword(email, password);
                setErrorMessage(null);
                setSignInSuccess(true);
                // Upon successful login navigate back to the dashboard
                window.location.href = '/pages/dashboard';
            } catch (loginError) { // Catch for login errors thrown by firebase auth
                handleLoginError(loginError.code);
            }  
        }
       
    }

    return (
        <Box>
            <Stack
                direction={"column"}
                spacing={3}
                sx={{
                    justifyContent: "center",
                    alignItems: "flexStart",
                    display: "flex",
                    width: "30vw"
                }}
            >
                <Box 
                    sx={{
                        minHeight: 45
                    }}
                >
                    {/* Display feedback to the users */}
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
                    size={"lg"}
                    sx={{
                        '--Input-focusedThickness': '0',
                    }}
                />
                
                <Input
                    onChange={(input) => setPassword(input.target.value)}
                    color="neutral"
                    type="password"
                    placeholder={"Password"}
                    variant="plain"
                    size={"lg"}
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
                         href={'./register'}>
                        <Typography
                            color={"primary"}
                        >
                            Sign up
                        </Typography>
                        </Link>}
                    sx={{ fontSize: 'sm', alignSelf: 'center' }}
                >
                    Don&apos;t have an account?
                </Typography>
            </Stack>
        </Box>
    );
};

export default LoginInput;