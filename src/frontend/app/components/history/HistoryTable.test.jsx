import React from "react";
import { render, screen } from "@testing-library/react";
import HistoryTable from "./HistoryTable";
import "@testing-library/jest-dom";

const mockRows = [
    { start_date_time: "2025/02/23 10:59:40", end_date_time: "2025/02/23 11:59:50", dbms: "PostgreSQL", bugCount: 5, filePath: "/data/logFiles/postgres/db1.json", version:"v1.1.3", isCorrectFormat:true},
    { start_date_time: "2025/02/24 10:59:40", end_date_time: "2025/02/24 11:59:50", dbms: "MySQL", bugCount: 3, filePath: "/data/logFiles/mysql/db2.json", version:"v1.1.2", isCorrectFormat:true },
    { start_date_time: "2025/02/24 10:50:40", end_date_time: "2025/02/25 11:50:50", dbms: "DuckDB", bugCount: 2, filePath: "/data/logFiles/mysql/db3.json", version:"v1.1.1", isCorrectFormat:false },
];

describe("HistoryTable Component", () => {
    test("renders table with correct headers", () => {
        render(<HistoryTable rows={mockRows} />);

        // expect(screen.getByText("Date Time")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Date Time")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("DBMS")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Version")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("Bugs found")).toBeInTheDocument();
        expect(screen.getByPlaceholderText("File Path")).toBeInTheDocument();
    });

    test("displays correct data in table", () => {
        render(<HistoryTable rows={mockRows} />);

        expect(screen.getByText("2025/02/23 10:59:40")).toBeInTheDocument();
        expect(screen.getByText("2025/02/24 10:59:40")).toBeInTheDocument();
        expect(screen.getByText("2025/02/24 10:50:40")).toBeInTheDocument();

        expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
        expect(screen.getByText("MySQL")).toBeInTheDocument();

        expect(screen.getByText("v1.1.3")).toBeInTheDocument();
        expect(screen.getByText("v1.1.2")).toBeInTheDocument();

        expect(screen.getByText("5")).toBeInTheDocument();
        expect(screen.getByText("3")).toBeInTheDocument();

        expect(screen.getByText("/data/logFiles/postgres/db1.json")).toBeInTheDocument();
        expect(screen.getByText("/data/logFiles/mysql/db2.json")).toBeInTheDocument();
    });

    test("renders 'View Bug Report' link correctly", () => {
        render(<HistoryTable rows={mockRows} />);

        const links = screen.getAllByRole("link", { name: "View Session Report" });
        expect(links.length).toBe(2);
        expect(links[0]).toHaveAttribute("href", "/pages/ViewReport?filePath=%2Fdata%2FlogFiles%2Fpostgres%2Fdb1.json");
        expect(links[1]).toHaveAttribute("href", "/pages/ViewReport?filePath=%2Fdata%2FlogFiles%2Fmysql%2Fdb2.json");

        const invalidButton = screen.getByText("Invalid File Format");
        expect(invalidButton).toBeInTheDocument();
        expect(invalidButton.closest("button")).toBeDisabled();
    });
});
