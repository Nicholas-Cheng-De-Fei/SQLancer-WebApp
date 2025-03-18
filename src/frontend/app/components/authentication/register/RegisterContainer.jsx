import {Box, Stack, Typography} from '@mui/joy';
import RegisterInput from './RegisterInput';

const RegisterContainer = () => {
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
                    {"Register"}
                </Typography>
            </Box>
            <RegisterInput/>
        </Stack>
    );
};

export default RegisterContainer;