import { render, screen, fireEvent } from "@testing-library/react";
import { existsSync } from "fs";
import { join } from "path";
import { mockAllIsIntersecting } from "react-intersection-observer/test-utils";
import Results from "./Results";

const setup = () => {
  render(<Results />);
  mockAllIsIntersecting(true);
};

const reportPath = () =>
  decodeURIComponent(screen.getByRole("link").getAttribute("href"));

test("shows the first client's report by default", () => {
  setup();
  expect(screen.getByText("See the results")).toBeInTheDocument();
  expect(screen.getByRole("tab", { name: /Lucent/ })).toHaveAttribute("aria-selected", "true");
});

test("every tab links to a report file that exists", () => {
  setup();
  const paths = screen.getAllByRole("tab").map((tab) => {
    fireEvent.click(tab);
    expect(tab).toHaveAttribute("aria-selected", "true");
    return reportPath();
  });
  expect(new Set(paths).size).toBe(4);
  paths.forEach((p) => expect(existsSync(join(process.cwd(), "public", p))).toBe(true));
});

test("arrow keys move between clients and wrap around", () => {
  setup();
  fireEvent.keyDown(screen.getByRole("tab", { name: /Lucent/ }), { key: "ArrowLeft" });
  expect(screen.getByRole("tab", { name: /Miegos/ })).toHaveFocus();
  expect(reportPath()).toMatch(/ميجوس/);
});
