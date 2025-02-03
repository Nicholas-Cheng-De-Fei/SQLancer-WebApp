'use client'
import { extendTheme } from '@mui/joy/styles';
import "@fontsource/inter"
import "@fontsource/roboto-mono"

const theme = extendTheme({
    "colorSchemes": {
        "light": {
            "palette": {
                "primary": {
                    "50": "#fff3e0",
                    "100": "#ffe0b2",
                    "200": "#ffcc80",
                    "300": "#ffb74d",
                    "400": "#ffa726",
                    "500": "#ff9800",
                    "600": "#fb8c00",
                    "700": "#f57c00",
                    "800": "#ef6c00",
                    "900": "#e65100"
                },
                "common": {
                    "black": "#111",
                    "white": "#EEE"
                }
            },
        },
        "dark": {
            "palette": {
                "primary": {
                    "50": "#fffbeb",
                    "100": "#fef3c7",
                    "200": "#fde68a",
                    "300": "#fcd34d",
                    "400": "#fbbf24",
                    "500": "#f59e0b",
                    "600": "#d97706",
                    "700": "#b45309",
                    "800": "#92400e",
                    "900": "#78350f"
                },
                "common": {
                    "black": "#111",
                    "white": "#EEE"
                }
            }
        },
    },
    fontFamily: {
        monospace: "Roboto Mono, monospace"
    },
})

export default theme;