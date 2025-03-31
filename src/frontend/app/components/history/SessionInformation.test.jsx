import React from "react";
import { render, screen } from "@testing-library/react";
import SessionInformation from "./SessionInformation.jsx";


const mockFilePath = "/path/to/session.log";

describe("SessionInformation Component", () => {
    const mockData = {
        dbms: "MySQL",
        version: "8.0",
        start_date_time: "2025-03-20 10:00:00",
        end_date_time: "2025-03-20 12:00:00"
    };

    test("renders session information correctly", () => {
        render(
                <SessionInformation data={mockData} filePath={mockFilePath} />
        );

        expect(screen.getByText(mockFilePath)).toBeInTheDocument();
        expect(screen.getByText(mockData.dbms)).toBeInTheDocument();
        expect(screen.getByText(mockData.version)).toBeInTheDocument();
        expect(screen.getByText(mockData.start_date_time)).toBeInTheDocument();
        expect(screen.getByText(mockData.end_date_time)).toBeInTheDocument();
    });
});
