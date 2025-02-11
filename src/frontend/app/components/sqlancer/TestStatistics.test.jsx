import React from 'react';
import {render, screen} from "@testing-library/react";
import TestStatistics from "./TestStatistics";

describe("TestStatistics", () => {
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
                log={"[2025/02/12 00:22:10] Executed 172067 queries (34379 queries/s; 0.80/s dbs, successful statements: 98%). Threads shut down: 0.\n"}/>);

            expect(screen.getByText("172067 total queries")).toBeInTheDocument();
            expect(screen.getByText("34379 queries/second")).toBeInTheDocument();
            expect(screen.getByText("98% successful statements")).toBeInTheDocument();
            expect(screen.getByText("0.80/s dbs")).toBeInTheDocument();
            expect(screen.getByText("0 shut down")).toBeInTheDocument();
        });
    });
})

