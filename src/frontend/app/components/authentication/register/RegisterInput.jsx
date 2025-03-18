import { useState } from "react";
import {Alert, Button, Box, Input, Stack, Typography, Link, Option, Select} from "@mui/joy";
import Check from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { execureRegisterWithEmailAndPassword } from "@/app/firebase/firebaseauth";

const RegisterInput = () => {

    const [userName, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [role, setRole] = useState(null);
    const [registerSuccess, setRegisterSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    // Function to handle the error and display the appropriate error message
    const handleRegistrationError = (error) => {

        switch (error) {
            case "auth/email-already-in-use":
                setErrorMessage("Email is already in use");
                break;
            case "auth/weak-password":
                setErrorMessage("Password is too weak, it must be at least 6 characters long");
                break;
            case "auth/invalid-email":
                setErrorMessage("Invalid email");
                break;
            case "missmatch passwords":
                setErrorMessage("Passwords do not match");
                break;
            case "missing inputs":
                setErrorMessage("Please do not leave any fields empty");
                break;
            default:
                setErrorMessage("An error occurred, please try again later");
        }
    }

    const onSubmit = async () => {
        // Carry out input validation before registering
        if (password != confirmPassword) {
            handleRegistrationError("missmatch passwords");
        } else if (userName == "" || email == "" || password == "" || !role) {
            handleRegistrationError("missing inputs")
        } else {
            try {
                // Add the user ao firebase auth
                await execureRegisterWithEmailAndPassword(userName, email, password, role);
                setErrorMessage(null);
                setRegisterSuccess(true);
                // Navigate back to the login page
                window.location.href = './login';  
            } catch (registerError) { // Catch for login errors thrown by firebase auth
                handleRegistrationError(registerError.code);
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
                type="password"
                placeholder={"Password"}
                variant="plain"
                sx={{
                    '--Input-focusedThickness': '0',
                }}
            />

            <Input
                onChange={(input) => setConfirmPassword(input.target.value)}
                color="neutral"
                type="password"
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