import options from "data/options/dbmsOptions.json"
import {Accordion, AccordionDetails, AccordionSummary, Stack} from "@mui/joy";
import StorageIcon from '@mui/icons-material/Storage';
import InputItem from "components/sqlancer/inputs/InputItem";

const SQLancerDatabaseOptions = ({dbms, changeOptions}) => {
    if (dbms === "")
        dbms = Object.keys(options)[0]

    const dbmsOptions = Object.entries(options[dbms].options);


    return (
        <Accordion
            size={"lg"}
            variant={"soft"}
            sx={{
                borderRadius: 'lg',
                overflow: "scroll",
                padding: "1vh 0 1vh 0"
            }}>
            <AccordionSummary sx={{padding:"2px"}}>
                <StorageIcon/> {dbms} Options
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
                        padding: "2px"
                    }}
                    useFlexGap
                >
                    {
                        dbmsOptions.map((item) =>
                            <InputItem
                                key={item[0]}
                                type={typeof item[1].default}
                                option={item[0]}
                                defaultValue={item[1].default}
                                message={item[1].message}
                                changeOptions={changeOptions}
                            />
                        )
                    }
                </Stack>
            </AccordionDetails>
        </Accordion>
    )
}

export default SQLancerDatabaseOptions;