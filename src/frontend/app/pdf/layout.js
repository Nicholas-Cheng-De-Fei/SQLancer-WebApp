import { Box } from "@mui/joy";
import MenuBar from "components/ui/MenuBar";

export default function Layout({ children }) {
    return (
        <Box sx={{
            margin: "0 auto",
            width: "90vw"
        }}
        >
            {children}
        </Box>
    );
}