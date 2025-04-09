import React from "react";
import {within, render, screen} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import HistoryTable from "./HistoryTable";

const mockRows = [
    {
        start_date_time: "2025/02/23 10:59:40",
        end_date_time: "2025/02/23 11:59:50",
        dbms: "PostgreSQL",
        bugCount: 5,
        filePath: "/data/logFiles/postgres/db1.json",
        version: "v1.1.3",
        isCorrectFormat: true
    },
    {
        start_date_time: "2025/02/24 10:59:40",
        end_date_time: "2025/02/24 11:59:50",
        dbms: "MySQL",
        bugCount: 3,
        filePath: "/data/logFiles/mysql/db2.json",
        version: "v1.1.2",
        isCorrectFormat: true
    },
    {
        start_date_time: "2025/02/24 10:50:40",
        end_date_time: "2025/02/25 11:50:50",
        dbms: "DuckDB",
        bugCount: 2,
        filePath: "/data/logFiles/duckdb/db3.json",
        version: "v1.1.1",
        isCorrectFormat: false
    },
];

describe("HistoryTable Component", () => {
    test("renders table with correct headers", () => {
        render(<HistoryTable rows={mockRows} />);
        const table = screen.getByRole('table'); 
        const rows = within(table).getAllByRole('row');

        expect(within(rows[0]).getByPlaceholderText("Date Time")).toBeInTheDocument();
        expect(within(rows[0]).getByPlaceholderText("DBMS")).toBeInTheDocument();
        expect(within(rows[0]).getByPlaceholderText("Version")).toBeInTheDocument();
        expect(within(rows[0]).getByPlaceholderText("Bugs found")).toBeInTheDocument();
        expect(within(rows[0]).getByPlaceholderText("File Path")).toBeInTheDocument();
    });

    test("displays correct data in table", () => {
        render(<HistoryTable rows={mockRows} />);
        const table = screen.getByRole('table'); 
        const rows = within(table).getAllByRole('row');
       
        expect(rows.length).toBe(mockRows.length + 1); // +1 for header row
       
        expect(within(rows[1]).getByText("2025/02/23 10:59:40")).toBeInTheDocument();
        expect(within(rows[2]).getByText("2025/02/24 10:59:40")).toBeInTheDocument();
        expect(within(rows[3]).getByText("2025/02/24 10:50:40")).toBeInTheDocument();

        expect(within(rows[1]).getByText("PostgreSQL")).toBeInTheDocument();
        expect(within(rows[2]).getByText("MySQL")).toBeInTheDocument();
        expect(within(rows[3]).getByText("DuckDB")).toBeInTheDocument();

        expect(within(rows[1]).getByText("v1.1.3")).toBeInTheDocument();
        expect(within(rows[2]).getByText("v1.1.2")).toBeInTheDocument();
        expect(within(rows[3]).getByText("v1.1.1")).toBeInTheDocument();

        expect(within(rows[1]).getByText("5")).toBeInTheDocument();
        expect(within(rows[2]).getByText("3")).toBeInTheDocument();
        expect(within(rows[3]).getByText("2")).toBeInTheDocument();

        expect(within(rows[1]).getByText("/data/logFiles/postgres/db1.json")).toBeInTheDocument();
        expect(within(rows[2]).getByText("/data/logFiles/mysql/db2.json")).toBeInTheDocument();
        expect(within(rows[3]).getByText("/data/logFiles/duckdb/db3.json")).toBeInTheDocument();
    });

    test("renders 'View Bug Report' link and invalid button 'Invalid File Format' correctly", () => {
        render(<HistoryTable rows={mockRows} />);

        const links = screen.getAllByRole("link", { name: "View Session Report" });
        expect(links.length).toBe(2);
        expect(links[0]).toHaveAttribute("href", "/pages/ViewReport?filePath=%2Fdata%2FlogFiles%2Fpostgres%2Fdb1.json");
        expect(links[1]).toHaveAttribute("href", "/pages/ViewReport?filePath=%2Fdata%2FlogFiles%2Fmysql%2Fdb2.json");

        const invalidButton = screen.getByText("Invalid File Format");
        expect(invalidButton).toBeInTheDocument();
        expect(invalidButton.closest("button")).toBeDisabled();
    });

    it("filters rows based on dbms input", async () => {
        render(<HistoryTable rows={mockRows} />);
        const user = userEvent.setup();

        const input = screen.getByPlaceholderText("DBMS");
        await user.type(input, "PostgreSQL");

        expect(screen.getAllByText("PostgreSQL").length).toBe(2);
        expect(screen.queryByText("MySQL")).not.toBeInTheDocument();
        expect(screen.queryByText("DuckDB")).not.toBeInTheDocument();
    });

    it("filters rows based on date time input", async () => {
        render(<HistoryTable rows={mockRows} />);
        const user = userEvent.setup();

        const input = screen.getByPlaceholderText("Date Time");
        await user.type(input, "2025/02/24 10:50:40");

        expect(screen.getAllByText("2025/02/24 10:50:40").length).toBe(2);
        expect(screen.queryByText("2025/02/23 10:59:40")).not.toBeInTheDocument();
    });

    it("filters rows based on version input", async () => {
        render(<HistoryTable rows={mockRows} />);
        const user = userEvent.setup();

        const input = screen.getByPlaceholderText("Version");
        await user.type(input, "v1.1.1");

        expect(screen.getAllByText("v1.1.1").length).toBe(2);
        expect(screen.queryByText("v1.1.2")).not.toBeInTheDocument();
        expect(screen.queryByText("v1.1.3")).not.toBeInTheDocument();
    });

    it("filters rows based on bugs found", async () => {
        render(<HistoryTable rows={mockRows} />);
        const user = userEvent.setup();

        const input = screen.getByPlaceholderText("Bugs found");
        await user.type(input, "5");

        expect(screen.getAllByText("5").length).toBe(2);
        expect(screen.queryByText("3")).not.toBeInTheDocument();
        expect(screen.queryByText("2")).not.toBeInTheDocument();
    });

    it("filters rows based on file path", async () => {
        render(<HistoryTable rows={mockRows} />);
        const user = userEvent.setup();

        const input = screen.getByPlaceholderText("File Path");
        await user.type(input, "/data/logFiles/postgres/db1.json");

        expect(screen.getAllByText("/data/logFiles/postgres/db1.json").length).toBe(2);
        expect(screen.queryByText("/data/logFiles/mysql/db2.json")).not.toBeInTheDocument();
        expect(screen.queryByText("/data/logFiles/duckdb/db3.json")).not.toBeInTheDocument();
    });

    it("filters rows based on multiple search inputs", async () => {
        render(<HistoryTable rows={mockRows} />);
        const user = userEvent.setup();

        const input = screen.getByPlaceholderText("File Path");
        const input2 = screen.getByPlaceholderText("DBMS");
        await user.type(input, "/data/logFiles/postgres/db1.json");
        expect(screen.getAllByText("/data/logFiles/postgres/db1.json").length).toBe(2);
        await user.type(input2, "PostgreSQL");
        expect(screen.getAllByText("PostgreSQL").length).toBe(2);
    });
});
