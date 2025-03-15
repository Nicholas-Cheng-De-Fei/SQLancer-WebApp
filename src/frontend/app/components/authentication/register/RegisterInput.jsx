import { useState } from "react";
import {Alert, Button, Box, Input, Stack, Typography, Link, Option, Select} from "@mui/joy";
import Check from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { execureRegisterWithEmailAndPassword } from "@/app/firebase/firebaseauth";

const RegisterInput = () => {

    const [userName, setUserName] = useState(null);
    const [email, setEmail] = useState(null);
    const [password, setPassword] = useState(null);
    const [comfirmPassword, setComfirmPassword] = useState(null);
    const [role, setRole] = useState(null);
    const [registerSuccess, setRegisterSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    // Function to handle the error and display the appropriate error message
    const handleRegistrationError = (error) => {
        const errorType = error.type;
        if (errorType == "auth/email-already-in-use") {
            setErrorMessage("Email is already in use");
        } else if (errorType == "auth/weak-password") {
            setErrorMessage("Password is too weak");
        } else if (errorType == "auth/invalid-email") {
            setErrorMessage("Invalid email");
        } else {
            setErrorMessage("An error occured, please try again later");
        }
    }

    const onSubmit = async () => {
        if (password != comfirmPassword) {
            setErrorMessage("Passwords does not match");
        } else {
            try {
                await execureRegisterWithEmailAndPassword(userName, email, password, role);
                setErrorMessage(null);
                setRegisterSuccess(true);
                // Navigate back to the login page
                window.location.href = './login';  
            } catch (registerError) { // Catch for login errors thrown by firebase
                handleRegistrationError(registerError);
            } 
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
                {registerSuccess && (
                    <Alert 
                        variant="soft" 
                        color="success" 
                        startDecorator={<Check/>}
                    >
                        Account created successfully!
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
                onChange={(input) => setUserName(input.target.value)}
                color="neutral"
                type="text"
                placeholder={"Username"}
                variant="plain"
                sx={{
                    '--Input-focusedThickness': '0',
                }}
            />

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

            <Input
                onChange={(input) => setComfirmPassword(input.target.value)}
                color="neutral"
                type="text"
                placeholder={"Comfirm Password"}
                variant="plain"
                sx={{
                    '--Input-focusedThickness': '0',
                }}
            />

            <Select
                placeholder="Role"
                size="lg"
                variant="outlined"
                value={role}
                onChange={(event, newValue) => setRole(newValue)}
            >
                <Option value={"Developer"} key={"Developer"}>Developer</Option>
                <Option value={"Tester"} key={"Tester"}>Tester</Option>   
            </Select>

            <Button
                type={"button"}
                variant={"solid"}
                color={"primary"}
                size={"lg"}
                onClick={onSubmit}
            >
                {"Register"}
            </Button>
            <Typography
                endDecorator={<Link
                        href={"./login"}
                    >
                        Login
                    </Link>}
                sx={{ fontSize: 'sm', alignSelf: 'center' }}
            >
                Already have an account?
            </Typography>
        </Stack>
    );
};

export default RegisterInput;