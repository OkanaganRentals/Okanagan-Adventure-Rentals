import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders brand name", () => {
  render(<App />);
  const brand = screen.getByRole("heading", {
    name: /okanagan adventure rentals/i,
  });
  expect(brand).toBeInTheDocument();
});
