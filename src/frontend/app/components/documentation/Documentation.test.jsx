import React from "react";
import { within, render, screen, fireEvent } from "@testing-library/react";
import Documentation from "./Documentation";
import {expect, vi} from "vitest";

describe("Documentation component", () => {
    it("renders H1 elements properly", () => {
        render(
            <Documentation markdown={"# H1 element"}/>
        );

        expect(screen.getByText("H1 element")).toBeInTheDocument();
        expect(screen.getByText("H1 element").tagName).toBe('H1');
    })

    it("renders H2 elements properly", () => {
        render(
            <Documentation markdown={"## H2 element"}/>
        );

        expect(screen.getByText("H2 element")).toBeInTheDocument();
        expect(screen.getByText("H2 element").tagName).toBe('H2');
    })

    it("renders H3 elements properly", () => {
        render(
            <Documentation markdown={"### H3 element"}/>
        );

        expect(screen.getByText("H3 element")).toBeInTheDocument();
        expect(screen.getByText("H3 element").tagName).toBe('H3');
    })

    it("renders combination of elements properly", () => {
        render(
            <Documentation markdown={"# Test\n ## element"}/>
        );

        expect(screen.getByText("Test")).toBeInTheDocument();
        expect(screen.getByText("Test").tagName).toBe('H1');
        expect(screen.getByText("element")).toBeInTheDocument();
        expect(screen.getByText("element").tagName).toBe('H2');
    })

    it("renders unordered list properly with *", () => {
        render(
            <Documentation markdown={"* Test\n"}/>
        );

        expect(screen.getByText("Test")).toBeInTheDocument();
        expect(screen.getByText("Test").tagName).toBe('LI');
        expect(screen.getByText("Test").parentElement.tagName).toBe('UL');
    })

    it("renders unordered list properly with -", () => {
        render(
            <Documentation markdown={"- Test\n"}/>
        );

        expect(screen.getByText("Test")).toBeInTheDocument();
        expect(screen.getByText("Test").tagName).toBe('LI');
        expect(screen.getByText("Test").parentElement.tagName).toBe('UL');
    })

    it("renders ordered list properly", () => {
        render(
            <Documentation markdown={"1. Test\n"}/>
        );

        expect(screen.getByText("Test")).toBeInTheDocument();
        expect(screen.getByText("Test").tagName).toBe('LI');
        expect(screen.getByText("Test").parentElement.tagName).toBe('OL');
    })

    it("renders code properly", () => {
        render(
            <Documentation markdown={"```\n Test \n```"}/>
        );

        expect(screen.getByText("Test")).toBeInTheDocument();
        expect(screen.getByText("Test").tagName).toBe('CODE');
    })
})
