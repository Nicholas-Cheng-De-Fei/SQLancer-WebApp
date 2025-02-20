import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import InputItem from "./InputItem";
import { describe, it, expect, vi } from "vitest";

describe("InputItem Component", () => {
    it("renders the correct label", () => {
        render(<InputItem type="text"
                          option="Test Option"
                          message="Tooltip Message"
                          changeOptions={() => {}}
        />);

        expect(screen.getByText("Test Option")).toBeInTheDocument();
    });

    it("renders a text input and updates value", async () => {
        const changeOptions = vi.fn();
        render(<InputItem type="text" option="test-option" changeOptions={changeOptions} />);

        const input = screen.getAllByRole("textbox").find((el) =>
            el.classList.contains("MuiInput-input")
        );

        await userEvent.type(input, "test value");

        expect(changeOptions).toHaveBeenLastCalledWith("test-option", "test value");
    });

    it("renders a number input and updates value", async () => {
        const changeOptions = vi.fn();
        render(<InputItem type="number" option="Number Option" changeOptions={changeOptions} />);

        const input = screen.getAllByRole("spinbutton").find((el) =>
            el.classList.contains("MuiInput-input")
        );

        await userEvent.type(input, "42");

        expect(changeOptions).toHaveBeenCalledWith("Number Option", "42");
    });

    it("renders a checkbox input and updates value", async () => {
        const changeOptions = vi.fn();
        render(<InputItem type="boolean"
                          option="Boolean Option"
                          defaultValue={false}
                          changeOptions={changeOptions} />);

        const checkbox = screen.getByRole("checkbox");

        // Click to check
        await userEvent.click(checkbox);
        expect(changeOptions).toHaveBeenCalledWith("Boolean Option", true);

        // Click to uncheck
        await userEvent.click(checkbox);
        expect(changeOptions).toHaveBeenCalledWith("Boolean Option", false);
    });


    it("displays a tooltip with the correct message", async () => {
        render(<InputItem type="text"
                          option="test"
                          message="message"
                          changeOptions={() => {}} />);

        const label = screen.getByText("test");

        await userEvent.hover(label);

        expect(await screen.findByText("message")).toBeInTheDocument();
    });
});
