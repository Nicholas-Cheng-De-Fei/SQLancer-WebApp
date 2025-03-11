import React from "react";
import { render, screen } from "@testing-library/react";
import HistoryTable from "./HistoryTable";
import "@testing-library/jest-dom";

const mockRows = [
    { start_date_time: "2025/02/23 10:59:40", end_date_time: "2025/02/23 11:59:40", dbms: "PostgreSQL", bugCount: 5, filePath: "/data/logFiles/postgres/db1.json" },
    { start_date_time: "2025/02/24 10:59:40", end_date_time: "2025/02/24 11:59:40", dbms: "MySQL", bugCount: 3, filePath: "/data/logFiles/mysql/db2.json" },
];

describe("HistoryTable Component", () => {
    test("renders table with correct headers", () => {
        render(<HistoryTable rows={mockRows} />);

        expect(screen.getByText("Date Time")).toBeInTheDocument();
        expect(screen.getByText("DBMS")).toBeInTheDocument();
        expect(screen.getByText("Bugs found")).toBeInTheDocument();
        expect(screen.getByText("File Path")).toBeInTheDocument();
    });

    test("displays correct data in table", () => {
        render(<HistoryTable rows={mockRows} />);

        expect(screen.getByText("2025/02/23 10:59:40")).toBeInTheDocument();
        expect(screen.getByText("2025/02/24 10:59:40")).toBeInTheDocument();

        expect(screen.getByText("PostgreSQL")).toBeInTheDocument();
        expect(screen.getByText("MySQL")).toBeInTheDocument();

        expect(screen.getByText("5")).toBeInTheDocument();
        expect(screen.getByText("3")).toBeInTheDocument();

        expect(screen.getByText("/data/logFiles/postgres/db1.json")).toBeInTheDocument();
        expect(screen.getByText("/data/logFiles/mysql/db2.json")).toBeInTheDocument();
    });

    test("renders 'View Bug Report' link correctly", () => {
        render(<HistoryTable rows={mockRows} />);

        const links = screen.getAllByRole("link", { name: "View Bug Report" });
        expect(links.length).toBe(2);
        expect(links[0]).toHaveAttribute("href", "/pages/ViewReport?filePath=%2Fdata%2FlogFiles%2Fpostgres%2Fdb1.json");
        expect(links[1]).toHaveAttribute("href", "/pages/ViewReport?filePath=%2Fdata%2FlogFiles%2Fmysql%2Fdb2.json");
    });
});
