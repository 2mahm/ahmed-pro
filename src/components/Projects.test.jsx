import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { mockAllIsIntersecting } from "react-intersection-observer/test-utils";
import Projects from "./Projects";

const openGallery = (tab = "Social") => {
  render(<Projects />);
  mockAllIsIntersecting(true);
  fireEvent.click(screen.getByRole("button", { name: /see more/i }));
  fireEvent.click(screen.getByRole("tab", { name: tab }));
};

const carouselCounter = () => screen.getByTestId("carousel-counter");
const lightboxCounter = () => screen.getByTestId("lightbox-counter");
const total = () => Number(carouselCounter().textContent.split("/")[1]);

test("filter tabs mark the selected category", () => {
  openGallery();
  expect(screen.getByRole("tab", { name: "Social" })).toHaveAttribute("aria-selected", "true");
  expect(screen.getByRole("tab", { name: "All" })).toHaveAttribute("aria-selected", "false");
});

test("carousel arrows move between projects and wrap around", () => {
  openGallery();
  const n = total();
  expect(n).toBeGreaterThan(1);
  expect(carouselCounter()).toHaveTextContent(`1 / ${n}`);

  fireEvent.click(screen.getByRole("button", { name: "Next project" }));
  expect(carouselCounter()).toHaveTextContent(`2 / ${n}`);

  fireEvent.click(screen.getByRole("button", { name: "Previous project" }));
  fireEvent.click(screen.getByRole("button", { name: "Previous project" }));
  expect(carouselCounter()).toHaveTextContent(`${n} / ${n}`);
});

test("arrow keys on the carousel move it", () => {
  openGallery();
  const n = total();
  fireEvent.keyDown(screen.getByRole("region", { name: /projects carousel/i }), { key: "ArrowRight" });
  expect(carouselCounter()).toHaveTextContent(`2 / ${n}`);
});

test("changing the filter starts the carousel from the first project", () => {
  openGallery();
  fireEvent.click(screen.getByRole("button", { name: "Next project" }));
  fireEvent.click(screen.getByRole("tab", { name: "Motion" }));
  expect(carouselCounter()).toHaveTextContent(/^1 \//);
});

test("clicking the centre image opens the lightbox, which navigates and wraps", () => {
  openGallery();
  const n = total();
  fireEvent.click(screen.getByRole("button", { name: /open image/i }));
  expect(lightboxCounter()).toHaveTextContent(`1 / ${n}`);

  fireEvent.keyDown(window, { key: "ArrowRight" });
  expect(lightboxCounter()).toHaveTextContent(`2 / ${n}`);

  fireEvent.keyDown(window, { key: "ArrowLeft" });
  fireEvent.keyDown(window, { key: "ArrowLeft" });
  expect(lightboxCounter()).toHaveTextContent(`${n} / ${n}`);
});

test("closing the lightbox leaves the carousel on the image last viewed", async () => {
  openGallery();
  const n = total();
  fireEvent.click(screen.getByRole("button", { name: /open image/i }));
  fireEvent.keyDown(window, { key: "ArrowRight" });
  fireEvent.keyDown(window, { key: "ArrowRight" });
  fireEvent.keyDown(window, { key: "Escape" });
  await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
  expect(carouselCounter()).toHaveTextContent(`3 / ${n}`);
});
