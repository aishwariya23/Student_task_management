import { render, screen } from "@testing-library/react";
import Home from "./Home";

test("renders app title", () => {
  render(<Home />);

  const title = screen.getByText("Student Task Manager");

  expect(title).toBeInTheDocument();
});