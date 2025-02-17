import {Card, CardOverflow, Chip, Stack, Typography, Textarea} from "@mui/joy";
import DatasetIcon from '@mui/icons-material/Dataset';

const RenderOptions = ({entry}) => {
    console.log(entry)
    return (
        <Stack direction="row"
               spacing={0.5}
        sx={{
            justifyContent: "center",
            alignItems:"flex-start"
        }}>
            <Chip size={"sm"}> {entry[0]} </Chip>
            <Typography level={"body-sm"}>
                {entry[1].toString()}
            </Typography>
        </Stack>
    )
}


const SQLancerSelectedCommand = ({commandOptions}) => {
    return (
        <Card
            color="neutral"
            orientation="horizontal"
            size="lg"
            sx={{
                width:"70vw"
            }}
            invertedColors
        >
            <CardOverflow
                variant="soft"
                color="neutral"
                sx={{
                    flex: '0 0 150px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    px: 'var(--Card-padding)',
                }}
            >
                <Typography level={"body-sm"}>
                    Database
                </Typography>
                <Typography level={"title-lg"}>
                    {commandOptions.dbms}
                </Typography>
            </CardOverflow>
            <Stack
                direction="row"
                spacing={2}
                useFlexGap
            sx={{
                width: "50vw",
                flexWrap: "wrap"
            }}>
                {Object.entries(commandOptions.globalOptions)
                    .concat(Object.entries(commandOptions.dbmsOptions))
                    .map((item) => <RenderOptions key={item[0]} entry={item}/>)}
            </Stack>
        </Card>
    )
}

export default SQLancerSelectedCommand