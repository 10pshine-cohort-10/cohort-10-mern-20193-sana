import { render, screen } from "@testing-library/react";
import App from "../src/App";

test("renders the Notes App shell", (): void => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "Notes App" })).toBeInTheDocument();
});
