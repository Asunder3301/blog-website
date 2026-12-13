import "@testing-library/jest-dom";
import { jest } from "@jest/globals";
import { TextEncoder, TextDecoder } from "node:util";

globalThis.jest = jest;
globalThis.TextEncoder = TextEncoder;
globalThis.TextDecoder = TextDecoder;
