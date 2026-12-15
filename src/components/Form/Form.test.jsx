import { screen, render, fireEvent } from "@testing-library/react";
import { Form } from "./Form";
import userEvent from "@testing-library/user-event";

// Silence JSDOM's "Not implemented: HTMLFormElement.prototype.requestSubmit" error
beforeEach(() => {
  jest.spyOn(console, "error").mockImplementation((...args) => {
    if (args[0]?.toString().includes("requestSubmit")) return;
    console.warn(...args);
  });
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("Form Component | Post Form", () => {
  test("Render appropriate form", () => {
    const mockRef = { current: null };

    render(
      <Form
        type="post_comment"
        submit={jest.fn()}
        close={jest.fn()}
        ref={mockRef}
      />
    );

    expect(screen.getByText("Enter Comment")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  test("Call event handlers when clicked", async () => {
    const mockRef = { current: null };
    const submit = jest.fn((e) => e.preventDefault());
    const cancel = jest.fn();
    const user = userEvent.setup();

    render(
      <Form
        type="post_comment"
        submit={submit}
        close={cancel}
        ref={mockRef}
      />
    );

    const submitBtn = screen.getByRole("button", { name: "Submit" });
    const cancelBtn = screen.getByRole("button", { name: "Cancel" });

    await user.click(submitBtn);
    await user.click(cancelBtn);

    expect(submit).toHaveBeenCalledTimes(1);
    expect(cancel).toHaveBeenCalledTimes(1);
  });
});

describe("Form Component | Update Form", () => {
  test("Render appropriate form", () => {
    const mockRef = { current: null };

    render(
      <Form
        type="update_comment"
        submit={jest.fn()}
        close={jest.fn()}
        ref={mockRef}
      />
    );

    expect(screen.getByText("Update Comment")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  test("Call event handlers when clicked", async () => {
    const mockRef = { current: null };
    const submit = jest.fn((e) => e.preventDefault());
    const cancel = jest.fn();
    const user = userEvent.setup();

    render(
      <Form
        type="update_comment"
        submit={submit}
        close={cancel}
        ref={mockRef}
      />
    );

    const submitBtn = screen.getByRole("button", { name: "Submit" });
    const cancelBtn = screen.getByRole("button", { name: "Cancel" });

    await user.click(submitBtn);
    await user.click(cancelBtn);

    expect(submit).toHaveBeenCalledTimes(1);
    expect(cancel).toHaveBeenCalledTimes(1);
  });
});

describe("Form Component | Signup Form", () => {
  test("Render appropriate form", () => {
    const mockRef = { current: null };

    render(
      <Form
        type="signup"
        submit={jest.fn()}
        close={jest.fn()}
        ref={mockRef}
      />
    );

    expect(screen.getByText("Enter Information Below")).toBeInTheDocument();
    expect(screen.getByLabelText("Username:")).toBeInTheDocument();
    expect(screen.getByLabelText("Password:")).toBeInTheDocument();
    expect(screen.getByLabelText("Confirm Password:")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  test("Call event handlers when clicked", async () => {
    const mockRef = { current: null };
    const submit = jest.fn((e) => e.preventDefault());
    const cancel = jest.fn();
    const user = userEvent.setup();

    render(
      <Form
        type="signup"
        submit={submit}
        close={cancel}
        ref={mockRef}
      />
    );

    const submitBtn = screen.getByRole("button", { name: "Submit" });
    const cancelBtn = screen.getByRole("button", { name: "Cancel" });

    await user.click(submitBtn);
    await user.click(cancelBtn);

    expect(submit).toHaveBeenCalledTimes(1);
    expect(cancel).toHaveBeenCalledTimes(1);
  });
});

describe("Form Component | Login Form", () => {
  test("Render appropriate form", () => {
    const mockRef = { current: null };

    render(
      <Form
        type="login"
        submit={jest.fn()}
        close={jest.fn()}
        ref={mockRef}
      />
    );

    expect(screen.getByText("Enter Information Below")).toBeInTheDocument();
    expect(screen.getByLabelText("Username:")).toBeInTheDocument();
    expect(screen.getByLabelText("Password:")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Cancel" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Submit" })).toBeInTheDocument();
  });

  test("Call event handlers when clicked", async () => {
    const mockRef = { current: null };
    const submit = jest.fn((e) => e.preventDefault());
    const cancel = jest.fn();
    const user = userEvent.setup();

    render(
      <Form
        type="login"
        submit={submit}
        close={cancel}
        ref={mockRef}
      />
    );

    const submitBtn = screen.getByRole("button", { name: "Submit" });
    const cancelBtn = screen.getByRole("button", { name: "Cancel" });

    await user.click(submitBtn);
    await user.click(cancelBtn);

    expect(submit).toHaveBeenCalledTimes(1);
    expect(cancel).toHaveBeenCalledTimes(1);
  });
});
