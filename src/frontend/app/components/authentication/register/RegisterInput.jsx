import { useState } from "react";
import {Alert, Button, Box, Input, Stack, Typography, Link, Option, Select} from "@mui/joy";
import Check from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { execureRegisterWithEmailAndPassword } from "@/app/firebase/firebaseauth";

const RegisterInput = () => {

    const [userName, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [comfirmPassword, setComfirmPassword] = useState("");
    const [role, setRole] = useState("");
    const [registerSuccess, setRegisterSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState(null);

    const onSubmit = async () => {
        if (password != comfirmPassword) {
            setErrorMessage("Passwords does not match");
        } else {
            try {
                await execureRegisterWithEmailAndPassword(userName, email, password, role);
                setRegisterSuccess(true);
                // Navigate back to the dashboard
                window.location.href = './login';  
            } catch (registerError) { // Catch for login errors thrown by firebase
                console.log(registerError);
                setErrorMessage(registerError.message);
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
                {registerSuccess && (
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