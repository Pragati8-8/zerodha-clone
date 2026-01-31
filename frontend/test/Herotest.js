import react from "react";
import { render, screen } from "@testing-library/react";
import '@testing-library/jest-dom/extend-expect';
import Hero from "../landing_page/home/Hero";
describe("Hero component", () => {
    test("renders Hero component", () => {
        render(<Hero />);
        const linkElement = screen.getByText(/Invest in stocks, ETFs, mutual funds, and more./i);
        expect(linkElement).toBeInTheDocument();
    });
});