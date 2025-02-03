'use client'
import * as React from 'react';
import {Sheet, Typography} from '@mui/joy';

const SQLancerCLIOutput = () => {

    const [data, setData] = React.useState('');

    return (
        <Typography
            variant={"soft"}
            color={"neutral"}
            sx= {{
                borderRadius: "20px",
                width: "500px",
                height: "300px",
                fontFamily: "monospace",
                padding: "10px",
                paddingLeft: "20px",
                paddingRight: "20px"
            }}
        >
                <Typography
                    level={"body-lg"}
                    color={"success"}
                    sx = {{
                        fontFamily: "monospace"
                    }}
                >
                    // CLI output here: <br /> <br />
                </Typography>

            Test
                { data }


        </Typography>
    )
}

export default SQLancerCLIOutput;