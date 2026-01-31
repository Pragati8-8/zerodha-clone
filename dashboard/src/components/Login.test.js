import React from "react";
import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "../hooks/useAuth";
import Login from "./Login";

const renderWithProviders = (ui) => {
  return render(
    <BrowserRouter>
      <AuthProvider>{ui}</AuthProvider>
    </BrowserRouter>
  );
};

describe("Login", () => {
  test("renders Login heading", () => {
    renderWithProviders(<Login />);
    expect(screen.getByRole("heading", { name: /login/i })).toBeInTheDocument();
  });

  test("renders Sign In button", () => {
    renderWithProviders(<Login />);
    expect(screen.getByRole("button", { name: /sign in/i })).toBeInTheDocument();
  });

  test("renders link to register", () => {
    renderWithProviders(<Login />);
    expect(screen.getByText(/don't have an account\? sign up/i)).toBeInTheDocument();
  });
});
