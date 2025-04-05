import React from "react";
import { within, render, screen, fireEvent } from "@testing-library/react";
import BugReport from "./BugReport";
import { vi } from "vitest";

const mockBugs = [
    {
        version: "1.0.0",
        severity: 2,
        title: "Crash on load",
        text: "App crashes when opening.",
        sql_statements: [
            "\\c test;",
            "DROP DATABASE IF EXISTS database9;",
            "CREATE DATABASE database9 WITH ENCODING 'utf8'  TEMPLATE template0;",
            "\\c database9;",
            "CREATE TABLE IF NOT EXISTS t0(c0 DECIMAL ) WITH (autovacuum_freeze_min_age=763383577, autovacuum_vacuum_cost_delay=60, autovacuum_vacuum_threshold=810881616, autovacuum_enabled=0, autovacuum_freeze_max_age=1081137812, autovacuum_analyze_scale_factor=0.5, autovacuum_freeze_table_age=801542578, autovacuum_analyze_threshold=2009062975, autovacuum_vacuum_cost_limit=8112);",
            "CREATE TEMPORARY TABLE t1(LIKE t0);",
            "CREATE TEMP TABLE t2(LIKE t0);",
            "CREATE TABLE IF NOT EXISTS t3(LIKE t1);",
            "CREATE TABLE t4(LIKE t2);"
        ]
    },
    {
        version: "1.2.0",
        severity: 1,
        title: "UI glitch",
        text: "Minor alignment issues.",
        sql_statements: [
            "CREATE TABLE t0(c0 TIMESTAMP DEFAULT(DATE '1970-01-25'), PRIMARY KEY(c0));",
            "CREATE TABLE t1(c0 BOOLEAN DEFAULT(TIMESTAMP '1970-01-15 04:59:58'));",
            "INSERT INTO t0(c0) VALUES (TIMESTAMP '1970-01-25 02:15:03'), ('9ymi'), (TIMESTAMP '1970-01-15 04:59:58');",
        ]
    },
];
// Mock the clipboard API
const mockClipboard = {
    writeText: vi.fn(), // Mock Function
};
global.navigator.clipboard = mockClipboard;

vi.mock("next/navigation", () => ({
    useRouter: () => ({
        push: vi.fn(),
        replace: vi.fn(),
        prefetch: vi.fn(),
        pathname: "/",
        query: {},
        asPath: "/",
    }),
}));

vi.mock("@/app/contexts/testOptionsContext", () => ({
    useTestOptions: () => ({
        commandOptions: {
            dbms: "mysql",
            dbmsOptions: { port: "3306", host: "localhost" },
        },
        setCommandOptions: vi.fn(),
    }),
}));


describe("BugReport Component", () => {
    test("renders table with correct headers", () => {
        render(
                <BugReport rows={mockBugs} />
        );
        const table = screen.getByRole('table');
        const rows = within(table).getAllByRole('row');

        expect(within(rows[0]).getByText("Severity")).toBeInTheDocument();
        expect(within(rows[0]).getByText("Title")).toBeInTheDocument();
        expect(within(rows[0]).getByText("Actions")).toBeInTheDocument();
    });
    it("displays correct data in table", () => {
        render(<BugReport rows={mockBugs} />);
        const table = screen.getByRole('table');
        const rows = within(table).getAllByRole('row');

        expect(rows.length).toBe(mockBugs.length + 1); // +1 for header row

        expect(within(rows[1]).getByText("2")).toBeInTheDocument();
        expect(within(rows[2]).getByText("1")).toBeInTheDocument();

        // Title
        expect(within(rows[1]).getByText("Crash on load")).toBeInTheDocument();
        expect(within(rows[2]).getByText("UI glitch")).toBeInTheDocument();

        const buttons = screen.getAllByRole('button');
        expect(buttons.length).toBe(6);
        expect(buttons[0]).toHaveTextContent("View Error");
        expect(buttons[1]).toHaveTextContent("View SQL Statements");
        expect(buttons[2]).toHaveTextContent("AI Analysis");
        expect(buttons[3]).toHaveTextContent("View Error");
        expect(buttons[4]).toHaveTextContent("View SQL Statements");
        expect(buttons[5]).toHaveTextContent("AI Analysis");
    });

    it("opens modal and displays bug details when clicking 'View Error'", () => {
        render(<BugReport rows={mockBugs} />);

        const viewErrorButton = screen.getAllByText("View Error")[0];
        fireEvent.click(viewErrorButton);

        expect(screen.getByText("UI glitch")).toBeInTheDocument();
        expect(screen.getAllByText("Crash on load")[1]).toBeInTheDocument();
        expect(screen.getByText("App crashes when opening."))
            .toBeInTheDocument();
    });

    it("closes view error modal when clicking close button", () => {
        render(<BugReport rows={mockBugs} />);

        fireEvent.click(screen.getAllByText("View Error")[0]);
        expect(screen.getAllByText("Crash on load")[1]).toBeInTheDocument();

        fireEvent.click(screen.getByRole("button"));
        expect(screen.queryByText("App crashes when opening.")).not.toBeInTheDocument();
    });

    it("opens modal and displays bug details when clicking 'View SQL Statement'", () => {
        render(<BugReport rows={mockBugs} />);

        const viewErrorButton = screen.getAllByText("View SQL Statements")[0];
        fireEvent.click(viewErrorButton);

        expect(screen.getByText("DROP DATABASE IF EXISTS database9;")).toBeInTheDocument();
    });

    it("closes SQL Statements model when clicking close button", () => {
        render(<BugReport rows={mockBugs} />);

        const viewSQLStatementsButton = screen.getAllByText("View SQL Statements")[0];
        fireEvent.click(viewSQLStatementsButton);

        expect(screen.getByText("DROP DATABASE IF EXISTS database9;")).toBeInTheDocument();
        expect(screen.getByText("Copy to Clipboard")).toBeInTheDocument();
        fireEvent.click(screen.getAllByRole("button")[0]);  //index 0 for close, index 1 for Copy to Clipboard
        expect(screen.queryByText("DROP DATABASE IF EXISTS database9;")).not.toBeInTheDocument();
    });

    it('calls the onClick handler and writes to clipboard when clicked', () => {
        render(<BugReport rows={mockBugs} />);
        const viewSQLStatementsButton = screen.getAllByText("View SQL Statements")[0];
        fireEvent.click(viewSQLStatementsButton);
        fireEvent.click(screen.getByText('Copy to Clipboard'));

        expect(navigator.clipboard.writeText).toHaveBeenCalledWith(
            mockBugs[0].sql_statements.join("\n")
        );
    });
});
