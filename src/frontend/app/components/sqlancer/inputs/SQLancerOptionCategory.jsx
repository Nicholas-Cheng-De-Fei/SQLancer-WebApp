import InputItem from "components/sqlancer/inputs/InputItem";
import {Accordion, AccordionDetails, AccordionSummary, Stack} from "@mui/joy";
import ListIcon from '@mui/icons-material/List';

const SQLancerOptionCategory = ({category, options, changeOptions}) => {
    const enumeratedOptions = Object.entries(options)
    return (
        <Accordion
            sx={{
                backgroundColor: "background.surface",
                borderRadius: 'lg',
                overflow: "scroll",
            }}
        >
            <AccordionSummary sx={{padding:"2px"}}>
                <ListIcon/> {category}
            </AccordionSummary>
            <AccordionDetails>
                <Stack
                    direction="row"
                    sx={{
                        justifyContent: "flex-start",
                        alignItems: "flex-start",
                        width: "65vw",
                        flexWrap: "wrap"
                    }}
                    useFlexGap
                >
                    {enumeratedOptions.map((item) => (
                        <InputItem
                            key={item[0]}
                            type={typeof item[1].default}
                            option={item[0]}
                            defaultValue={item[1].default}
                            message={item[1].message}
                            changeOptions={changeOptions}
                        />
                    ))
                    }
                </Stack>
            </AccordionDetails>
        </Accordion>
    )
}

export default SQLancerOptionCategory;