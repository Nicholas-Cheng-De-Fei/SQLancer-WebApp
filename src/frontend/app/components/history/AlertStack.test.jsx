'use Client'
import React, {useState} from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import AlertStack from "./AlertStack";
import { expect, describe, it } from "vitest";

describe("AlertStack Component", () => {
    it("renders alerts correctly", () => {
        const alerts = new Set(["Error 1", "Error 2"]);
        const setAlerts = vi.fn(); // Mock function

        render(<AlertStack alerts={[...alerts]} setAlerts={setAlerts} />);

        expect(screen.getByText("Error 1")).toBeInTheDocument();
        expect(screen.getByText("Error 2")).toBeInTheDocument();
    });

    it("removes an alert when close button is clicked", () => {
        const alerts = new Set(["Error 1", "Error 2"]);
        const setAlerts = vi.fn(); // Mock function

        render(<AlertStack alerts={[...alerts]} setAlerts={setAlerts} />);

        const closeButtons = screen.getAllByRole("button");

        // Click the close button for the first alert
        fireEvent.click(closeButtons[0]);

        expect(setAlerts).toHaveBeenCalledWith(new Set(["Error 2"]));

        // Click the close button for the second alert
        fireEvent.click(closeButtons[1]);

        expect(setAlerts).toHaveBeenCalledWith(new Set(["Error 1"]));
    });
});
