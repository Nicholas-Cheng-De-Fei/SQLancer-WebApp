import {useState} from "react";
import Link from "next/link";
import {Alert, Box, Button, Input, Option, Select, Stack, Typography} from "@mui/joy";
import Check from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import {execureRegisterWithEmailAndPassword} from "@/app/firebase/firebaseauth";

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
                alignItems: "center",
                display: "flex",
                width: "50vw"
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

            <Stack direction={"row"} spacing={1} sx={{width: "30vw"}}>
                <Input
                    onChange={(input) => setUserName(input.target.value)}
                    color="neutral"
                    type="text"
                    placeholder={"Username"}
                    variant="plain"
                    size={"lg"}
                    sx={{
                        '--Input-focusedThickness': '0',
                    }}
                />

                <Select
                    placeholder="Role"
                    size={"lg"}
                    variant="outlined"
                    sx={{width: "15vw"}}
                    value={role}
                    onChange={(event, newValue) => setRole(newValue)}
                >
                    <Option value={"Developer"} key={"Developer"}>Developer</Option>
                    <Option value={"Tester"} key={"Tester"}>Tester</Option>
                </Select>
            </Stack>

            <Stack>
                <Input
                    onChange={(input) => setEmail(input.target.value)}
                    color="neutral"
                    type="text"
                    size={"lg"}
                    placeholder={"Email"}
                    variant="plain"
                    sx={{
                        '--Input-focusedThickness': '0',
                        width: "30vw"
                    }}
                />
            </Stack>


            <Input
                onChange={(input) => setPassword(input.target.value)}
                color="neutral"
                type="password"
                size={"lg"}
                placeholder={"Password"}
                variant="plain"
                sx={{
                    '--Input-focusedThickness': '0',
                    width: "30vw"
                }}
            />

            <Input
                onChange={(input) => setConfirmPassword(input.target.value)}
                color="neutral"
                type="password"
                size={"lg"}
                placeholder={"Confirm Password"}
                variant="plain"
                sx={{
                    '--Input-focusedThickness': '0',
                    width: "30vw"
                }}
            />

            <Button
                type={"button"}
                variant={"solid"}
                color={"primary"}
                size={"lg"}
                onClick={onSubmit}
                sx={{width: "30vw"}}
            >
                {"Register"}
            </Button>
            <Typography
                endDecorator={<Link
                    href={"./login"}
                >
                    <Typography
                        color={"primary"}
                    >
                        Login
                    </Typography>
                </Link>}
                sx={{fontSize: 'sm', alignSelf: 'center'}}
            >
                Already have an account?
            </Typography>
        </Stack>
    );
};

export default RegisterInput;