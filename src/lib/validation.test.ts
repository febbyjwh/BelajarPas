import { describe, expect, it } from "vitest";
import { isIdentityValid, validateIdentity } from "./validation";

describe("identity validation", () => {
  it("requires a non-whitespace name and a valid email address", () => {
    expect(validateIdentity({ name: "   ", email: "not-an-email" })).toEqual({
      name: "Nama perlu diisi terlebih dahulu.",
      email: "Periksa kembali format emailmu.",
    });
  });

  it("accepts a trimmed name with a valid email", () => {
    expect(isIdentityValid({ name: " Naya Putri ", email: "naya@example.com" })).toBe(true);
  });
});
