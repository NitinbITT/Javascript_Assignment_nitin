import { render, screen } from "@testing-library/react";
import Form from "./form";
import "@testing-library/react";
const mockuid = "abc0912";
const mockpassword = "user@0912";

test("Testing whether the form fills and prints the data", () => {
  render(<Form uid={mockuid} password={mockpassword} />);

  expect(screen.getByTestId("uid")).toHaveTextContent(mockuid);
  expect(screen.getByTestId("password")).toHaveTextContent(mockpassword);
});
