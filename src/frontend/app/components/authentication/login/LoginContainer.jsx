import {Box, Stack, Typography} from '@mui/joy';
import LoginInput from './LoginInput';

const LoginContainer = () => {
    return (
        <Stack>
            <Box>
                <Typography
                    level={"bigHeading"}
                    sx={{
                        justifyContent: "center",
                        display: "flex"
                    }}
                >
                    {"Login"}
                </Typography>
            </Box>
            <LoginInput/>
        </Stack>
    );
};

export default LoginContainer;