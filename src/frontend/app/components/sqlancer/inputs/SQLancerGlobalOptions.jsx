import options from "data/options/globalOptions.json"
import {Accordion, AccordionDetails, AccordionSummary, Stack} from "@mui/joy";
import SQLancerOptionCategory from "components/sqlancer/inputs/SQLancerOptionCategory";
import PublicIcon from '@mui/icons-material/Public';

const SQLancerGlobalOptions = ({changeOptions}) => {
    const categories = Object.entries(options);
    return (
        <Accordion
            size={"lg"}
            variant={"soft"}
            sx={{
                borderRadius: 'lg',
                overflow: "scroll",
                padding: "1vh 0 1vh 0"
            }}>
            <AccordionSummary
                sx={{
                    padding:"2px",
                }}
            >
                <PublicIcon/> Global Options
            </AccordionSummary>
            <AccordionDetails>
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                        justifyContent: "flex-start",
                        alignItems: "flex-start",
                        width: "70vw",
                        flexWrap: "wrap",
                        padding: "2vw"
                    }}
                    useFlexGap
                >
                    {
                        categories.map((category) =>
                            <SQLancerOptionCategory changeOptions={changeOptions}
                                key={category[0]}
                                category={category[0]}
                                options={category[1]}
                            />
                        )
                    }
                </Stack>
            </AccordionDetails>
        </Accordion>

    )
}

export default SQLancerGlobalOptions;