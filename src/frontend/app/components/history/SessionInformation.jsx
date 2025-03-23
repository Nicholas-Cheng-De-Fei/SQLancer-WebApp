import {Stack, Typography} from "@mui/joy";
import {FIRESTORE_NOT_FOUND_MSG} from "@/app/pages/ViewReport/page";

const SessionInformation = ({data, filePath, firestorePath}) => {
    return (
        <Stack
            sx={{
                display: "flex"
            }}
            spacing={2}
        >
            <Stack
                direction={"row"}
                sx={{
                    justifyContent: "space-between",
                    alignItems: "flex-end",
                }}
            >
                <Stack>
                    <Typography>
                        <b>Local Location:</b> {filePath}
                    </Typography>
                    {(() => {
                        if (firestorePath === FIRESTORE_NOT_FOUND_MSG) {
                            return (
                                <Typography>
                                    <b>Firestore Location:</b> <span style={{color: 'red'}}>{firestorePath}</span>
                                </Typography>
                            )
                        } else if (firestorePath !== "") {
                            return (
                                <Typography>
                                    <b>Firestore Location:</b> <span style={{color: 'green'}}>{firestorePath}</span>
                                </Typography>
                            )
                        }
                    })()}
                    <Typography level={"h1"}>
                        {data.dbms}
                    </Typography>
                    <Typography>
                        {data.version}
                    </Typography>
                </Stack>

                <Stack>
                    <Typography>
                        {data.start_date_time}
                    </Typography>
                    <Typography>
                        {data.end_date_time}
                    </Typography>
                </Stack>
            </Stack>
        </Stack>
    )
}

export default SessionInformation