import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import BugReport from "./BugReport";

const mockBugs = [
    { version: "1.0.0", severity: 2, title: "Crash on load", text: "App crashes when opening." },
    { version: "1.2.0", severity: 1, title: "UI glitch", text: "Minor alignment issues." },
];

describe("BugReport Component", () => {
    it("renders table with bugs", () => {
        render(<BugReport rows={mockBugs} />);

        expect(screen.getByText("Version")).toBeInTheDocument();
        expect(screen.getByText("1.0.0")).toBeInTheDocument();
        expect(screen.getByText("1.2.0")).toBeInTheDocument();

        expect(screen.getByText("Severity")).toBeInTheDocument();
        expect(screen.getByText("2")).toBeInTheDocument();
        expect(screen.getByText("1")).toBeInTheDocument();

        expect(screen.getByText("Title")).toBeInTheDocument();
        expect(screen.getByText("Crash on load")).toBeInTheDocument();
        expect(screen.getByText("UI glitch")).toBeInTheDocument();

        expect(screen.getByText("Actions")).toBeInTheDocument();
        const buttons = screen.getAllByRole('button');
        expect(buttons.length).toBe(2);
        expect(buttons[0]).toHaveTextContent("View Details");
        expect(buttons[1]).toHaveTextContent("View Details");

    });

    it("opens modal and displays bug details when clicking 'View Details'", () => {
        render(<BugReport rows={mockBugs} />);

        const viewDetailsButton = screen.getAllByText("View Details")[0];
        fireEvent.click(viewDetailsButton);

        expect(screen.getByText("UI glitch")).toBeInTheDocument();
        expect(screen.getAllByText("Crash on load")[1]).toBeInTheDocument();
        expect(screen.getByText("App crashes when opening."))
            .toBeInTheDocument();
    });

    it("closes modal when clicking close button", () => {
        render(<BugReport rows={mockBugs} />);

        fireEvent.click(screen.getAllByText("View Details")[0]);
        expect(screen.getAllByText("Crash on load")[1]).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button'));
        expect(screen.queryByText("App crashes when opening.")).not.toBeInTheDocument();
    });
});
