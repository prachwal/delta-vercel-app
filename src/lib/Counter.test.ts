import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/svelte";
import Counter from "./Counter.svelte";

describe("Counter Component", () => {
  it("should render with initial count 0", async () => {
    render(Counter);
    const countButton = screen.getByText(/count is 0/i);
    expect(countButton).toBeTruthy();
  });

  it("should increment count when increment button is clicked", async () => {
    render(Counter);
    const incrementButton = screen.getByText(/count is 0/i);

    await fireEvent.click(incrementButton);
    expect(screen.getByText(/count is 1/i)).toBeTruthy();

    await fireEvent.click(incrementButton);
    expect(screen.getByText(/count is 2/i)).toBeTruthy();
  });

  it("should decrement count when decrement button is clicked", async () => {
    render(Counter);
    const incrementButton = screen.getByText(/count is 0/i);
    const decrementButton = screen.getByText("-");

    // First increment to have a positive value
    await fireEvent.click(incrementButton);
    expect(screen.getByText(/count is 1/i)).toBeTruthy();

    // Then decrement
    await fireEvent.click(decrementButton);
    expect(screen.getByText(/count is 0/i)).toBeTruthy();
  });

  it("should reset count when reset button is clicked", async () => {
    render(Counter);
    const incrementButton = screen.getByText(/count is 0/i);
    const resetButton = screen.getByText("Reset");

    // Increment a few times
    await fireEvent.click(incrementButton);
    await fireEvent.click(incrementButton);
    await fireEvent.click(incrementButton);
    expect(screen.getByText(/count is 3/i)).toBeTruthy();

    // Reset
    await fireEvent.click(resetButton);
    expect(screen.getByText(/count is 0/i)).toBeTruthy();
  });

  it("should allow negative values", async () => {
    render(Counter);
    const decrementButton = screen.getByText("-");

    await fireEvent.click(decrementButton);
    expect(screen.getByText(/count is -1/i)).toBeTruthy();

    await fireEvent.click(decrementButton);
    expect(screen.getByText(/count is -2/i)).toBeTruthy();
  });

  it("should have all three buttons", () => {
    render(Counter);

    expect(screen.getByText("-")).toBeTruthy();
    expect(screen.getByText(/count is 0/i)).toBeTruthy();
    expect(screen.getByText("Reset")).toBeTruthy();
  });
});
