import { Box } from "@mui/joy";

const SQLancerLogo = () => {
    return (
        <Box
            sx={{
                position: "relative",
                width: 200,
                height: 100,
                backgroundColor: "var(--joy-palette-primary-solidBg)",
                borderBottomLeftRadius: "30px",
                borderBottomRightRadius: "30px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: 2,
            }}
        >
            <Box
                component="img"
                src="/sqlancer_logo_logo_monocrom_neg.png" // Replace with actual image path
                alt="SQLancer Logo"
                sx={{
                    position: "absolute",
                    width: 150
                }}
            />
        </Box>
    );
}

export default SQLancerLogo;
