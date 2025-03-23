import React from 'react';
import { render, screen } from "@testing-library/react";
import TestStatistics from "./TestStatisticsFromLog";
import { useTheme } from "@mui/joy/styles";
import { CssVarsProvider } from "@mui/joy";

describe("Log check", () => {
    describe("when log is invalid", () => {
        it("renders default values for empty log", () => {
            render(<TestStatistics log={""} />);

            expect(screen.getByText("- total queries")).toBeInTheDocument();
            expect(screen.getByText("- queries/second")).toBeInTheDocument();
            expect(screen.getByText("-% successful statements")).toBeInTheDocument();
            expect(screen.getByText("-/s dbs")).toBeInTheDocument();
            expect(screen.getByText("- shut down")).toBeInTheDocument();
        });

        it("renders default values for invalid log", () => {
            render(<TestStatistics log={"no"} />);

            expect(screen.getByText("- total queries")).toBeInTheDocument();
            expect(screen.getByText("- queries/second")).toBeInTheDocument();
            expect(screen.getByText("-% successful statements")).toBeInTheDocument();
            expect(screen.getByText("-/s dbs")).toBeInTheDocument();
            expect(screen.getByText("- shut down")).toBeInTheDocument();
        });
    });
    describe("when log is valid", () => {
        it("renders correct values", () => {
            render(<TestStatistics
                log={"[2025/02/12 00:22:10] Executed 172067 queries (34379 queries/s; 0.80/s dbs, " +
                    "successful statements: 98%). Threads shut down: 0.\n"} />);

            expect(screen.getByText("172067 total queries")).toBeInTheDocument();
            expect(screen.getByText("34379 queries/second")).toBeInTheDocument();
            expect(screen.getByText("98% successful statements")).toBeInTheDocument();
            expect(screen.getByText("0.8/s dbs")).toBeInTheDocument();
            expect(screen.getByText("0 shut down")).toBeInTheDocument();
        });
    });
    describe("when transitioning logs", () => {
        it("removes statistics if next log is invalid", () => {

            const { rerender } = render(
                <TestStatistics
                    log={"[2025/02/12 00:22:10] Executed 172067 queries (34379 queries/s; 0.80/s dbs, " +
                        "successful statements: 98%). Threads shut down: 0.\n"} />
            );

            rerender(<TestStatistics log={""} />)

            expect(screen.queryByText("172067 total queries")).not.toBeInTheDocument();
            expect(screen.queryByText("34379 queries/second")).not.toBeInTheDocument();
            expect(screen.queryByText("98% successful statements")).not.toBeInTheDocument();
            expect(screen.queryByText("0.8/s dbs")).not.toBeInTheDocument();
            expect(screen.queryByText("0 shut down")).not.toBeInTheDocument();
        });
        it("changes statistics if next log is valid", () => {

            const { rerender } = render(
                <TestStatistics
                    log={"[2025/02/12 00:22:10] Executed 172067 queries (34379 queries/s; 0.80/s dbs, " +
                        "successful statements: 98%). Threads shut down: 0."} />
            );

            rerender(
                <TestStatistics log={"[2025/02/12 00:22:15] Executed 280000 queries (34379 queries/s; 0.80/s dbs, " +
                    "successful statements: 98%). Threads shut down: 0."} />
            )

            expect(screen.getByText("280000 total queries")).toBeInTheDocument();
            expect(screen.getByText("34379 queries/second")).toBeInTheDocument();
            expect(screen.getByText("98% successful statements")).toBeInTheDocument();
            expect(screen.getByText("0.8/s dbs")).toBeInTheDocument();
            expect(screen.getByText("0 shut down")).toBeInTheDocument();
        });
    });
})


describe("Colour check", () => {
    const ThemeWrapper = ({ children }) => {
        const theme = useTheme(); // Retrieve the theme inside a valid React component
        return children(theme);
    }

    describe("when rendering different values", () => {
        it("renders success correctly", async () => {
            const { rerender } = render(
                <CssVarsProvider>
                    <ThemeWrapper>
                        {(theme) => (
                            <TestStatistics
                                log={"[2025/02/12 00:22:10] Executed 172067 queries (34379 queries/s; 0.80/s dbs, " +
                                    "successful statements: 98%). Threads shut down: 0.\n"}
                            />
                        )}
                    </ThemeWrapper>
                </CssVarsProvider>
            );

            // Check Throughout Color
            let element = screen.getByText(/queries\/second/i).closest('div');
            expect(element).toHaveStyle(`background-color: var(--joy-palette-success-500)`);

            // Check Statement Color
            let element_statement = screen.getByText(/\% successful statements/).closest('div');
            expect(element_statement).toHaveStyle(`background-color: var(--joy-palette-success-500)`);
        });
        it("renders warning correctly", async () => {
            const { rerender } = render(
                <CssVarsProvider>
                    <ThemeWrapper>
                        {(theme) => (
                            <TestStatistics
                                log={"[2025/02/12 00:22:10] Executed 172067 queries (500 queries/s; 0.80/s dbs, " +
                                    "successful statements: 70%). Threads shut down: 0.\n"}
                            />
                        )}
                    </ThemeWrapper>
                </CssVarsProvider>
            );

            // Check Throughput Color
            let element = screen.getByText(/queries\/second/i).closest('div');
            expect(element).toHaveStyle(`background-color: var(--joy-palette-warning-500)`);

            // Check Statement Color
            let element_statement = screen.getByText(/\% successful statements/).closest('div');
            expect(element_statement).toHaveStyle(`background-color: var(--joy-palette-warning-500)`);
        });
        it("renders danger correctly", async () => {
            const { rerender } = render(
                <CssVarsProvider>
                    <ThemeWrapper>
                        {(theme) => (
                            <TestStatistics
                                log={"[2025/02/12 00:22:10] Executed 172067 queries (2800 queries/s; 0.80/s dbs, " +
                                    "successful statements: 98%). Threads shut down: 0.\n"}
                            />
                        )}
                    </ThemeWrapper>
                </CssVarsProvider>
            );

            // Check Throughput Color
            let element = screen.getByText(/queries\/second/i).closest('div');
            expect(element).toHaveStyle(`background-color: var(--joy-palette-danger-500)`);

            // Check Statement Color
            let element_statement = screen.getByText(/\% successful statements/).closest('div');
            expect(element_statement).toHaveStyle(`background-color: var(--joy-palette-danger-500)`);
        });
    })

    describe("when rendering colour change", () => {
        it("renders change out from default correctly", async () => {
            const { rerender } = render(
                <CssVarsProvider>
                    <ThemeWrapper>
                        {(theme) => (
                            <TestStatistics
                                log={""}
                            />
                        )}
                    </ThemeWrapper>
                </CssVarsProvider>
            );

            rerender(
                <CssVarsProvider>
                    <ThemeWrapper>
                        {(theme) => (
                            <TestStatistics
                                log={"[2025/02/12 00:22:10] Executed 172067 queries (34379 queries/s; 0.80/s dbs, " +
                                    "successful statements: 98%). Threads shut down: 0.\n"}
                            />
                        )}
                    </ThemeWrapper>
                </CssVarsProvider>
            );

            // Get the initial element and compute its style
            let element = screen.getByText(/queries\/second/i).closest('div');

            expect(element).toHaveStyle(`background-color: var(--joy-palette-success-500)`);
        });
        it("renders change out from non-default correctly", async () => {
            const { rerender } = render(
                <CssVarsProvider>
                    <ThemeWrapper>
                        {(theme) => (
                            <TestStatistics
                                log={"[2025/02/12 00:22:10] Executed 172067 queries (500 queries/s; 0.80/s dbs, " +
                                    "successful statements: 98%). Threads shut down: 0.\n"}
                            />
                        )}
                    </ThemeWrapper>
                </CssVarsProvider>
            );

            let element = screen.getByText(/queries\/second/i).closest('div');
            expect(element).toHaveStyle(`background-color: var(--joy-palette-warning-500)`);

            rerender(
                <CssVarsProvider>
                    <ThemeWrapper>
                        {(theme) => (
                            <TestStatistics
                                log={"[2025/02/12 00:22:10] Executed 172067 queries (34379 queries/s; 0.80/s dbs, " +
                                    "successful statements: 98%). Threads shut down: 0.\n"}
                            />
                        )}
                    </ThemeWrapper>
                </CssVarsProvider>
            );

            // Get the initial element and compute its style
            element = screen.getByText(/queries\/second/i).closest('div');
            expect(element).toHaveStyle(`background-color: var(--joy-palette-success-500)`);
        });
    })
});