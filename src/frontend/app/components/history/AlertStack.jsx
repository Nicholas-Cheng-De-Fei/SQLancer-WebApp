import WarningIcon from '@mui/icons-material/Warning';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import * as React from 'react';
import Box from '@mui/joy/Box';
import Alert from '@mui/joy/Alert';
import IconButton from '@mui/joy/IconButton';
import Typography from '@mui/joy/Typography';

export default function AlertStack({ alerts, setAlerts }) {
    // Function to remove an alert when close button is clicked
    const handleClose = (id) => {
        setAlerts(new Set(alerts.filter((_, index) => index !== id)));
    };

    return (
        <Box sx={{ position: "relative", height: "10vh", width: '400px', maxWidth: 400}}>
            {alerts.map((alert, index) => (
                <Alert
                    key={index}
                    sx={{
                        position: 'absolute',
                        top: `${index * 4}px`, // Slight vertical offset
                        left: `${index * 2}px`, // Slight horizontal offset
                        zIndex: alerts.length - index, // Stack order
                        boxShadow: 3, // Depth effect
                        width: '100%',
                        transition: 'opacity 0.3s, transform 0.3s', // Smooth fade-out
                        border: '1px solid'
                    }}
                    startDecorator={<WarningIcon />}
                    variant="soft"
                    color="danger"
                    endDecorator={
                        <IconButton variant="soft" color="danger" onClick={() => handleClose(index)}>
                            <CloseRoundedIcon />
                        </IconButton>
                    }
                >
                    <div>
                        <Typography level="title-sm">Warning</Typography>
                        <Typography level="body-sm" color="danger">
                            {alert}
                        </Typography>
                    </div>
                </Alert>
            ))}
        </Box>
    );
}
