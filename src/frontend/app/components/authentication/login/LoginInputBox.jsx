import {Box, Typography} from '@mui/joy';

const LoginInputBox = () => {
    return (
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
    );
};

export default LoginInputBox;