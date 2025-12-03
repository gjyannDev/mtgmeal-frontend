import { render, screen } from "@testing-library/react";
import Example from "./example";

test("renders in RTL mode when rtl=true", () => {
  render(<Example rtl={true} />);

  const box = screen.getByTestId("box");

  expect(box).toHaveAttribute("dir", "rtl");
  expect(box.style.textAlign).toBe("right");
  expect(box).toHaveTextContent("RTL Text");
});
