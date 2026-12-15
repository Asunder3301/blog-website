import { jest } from "@jest/globals";
import userEvent from "@testing-library/user-event";
import { render, screen } from "@testing-library/react";

// Polyfil <dialog> methods for JSDOM
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = jest.fn(function () {
    this.open = true;
  });

  HTMLDialogElement.prototype.close = jest.fn(function () {
    this.open = false;
  });
});

// Mock Param and Context values 
jest.unstable_mockModule("react-router", async () => {
  return {
    useParams: () => ({ id: "123" }),
    useOutletContext: () => ["111", jest.fn()],
  };
});

// Dynamically import Modal
const { Modal } = await import("./Modal.jsx");

describe("Modal Component", () => {
  test("Render dialog on button click", async () => {
    const user = userEvent.setup();

    render(<Modal label="Sign Up" type="signup" action="signup" />);

    // Verify that the open dialog button was rendered
    const openBtn = screen.getByRole("button", { name: "Sign Up" });
    expect(openBtn).toBeInTheDocument();

    // Click the open dialog button
    await user.click(openBtn);

    // Verify that the dialog was rendered
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });
});
