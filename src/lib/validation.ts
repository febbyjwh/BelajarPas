import type { Identity } from "../types/quiz";

export interface IdentityErrors {
  name?: string;
  email?: string;
}

export function validateIdentity(identity: Identity): IdentityErrors {
  const errors: IdentityErrors = {};
  const name = identity.name.trim();
  const email = identity.email.trim();

  if (!name) errors.name = "Nama perlu diisi terlebih dahulu.";
  if (!email) {
    errors.email = "Email perlu diisi terlebih dahulu.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "Periksa kembali format emailmu.";
  }

  return errors;
}

export function isIdentityValid(identity: Identity): boolean {
  return Object.keys(validateIdentity(identity)).length === 0;
}
