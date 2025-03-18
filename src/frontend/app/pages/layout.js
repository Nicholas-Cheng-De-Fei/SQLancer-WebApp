import { Box } from "@mui/joy";
import MenuBar from "components/ui/MenuBar";

export default function Layout({ children }) {
    return (
        <Box sx={{
            width:"70vw",
            margin: "0 auto"}}
        >
            <Box sx={{marginBottom: "5vh"}}>
                <MenuBar/>
            </Box>
            <Box sx={{marginBottom: "5vh"}}>
                { children }
            </Box>
        </Box>
    );
}