import type { User } from '../types/user';

// Returns an error message, or null when the email can be used for a new account.
export const validateSignUp = (email?: string | null): string | null => {
  // Trimmed, so that spaces alone count as empty.
  const typed = email?.trim();

  if (!typed) {
    return 'Email is required';
  }
  if (!/^\S+@\S+\.\S+$/.test(typed)) {
    return 'Enter an email like name@example.com';
  }
  return null;
};

// Emails match whatever their case and the spaces around them.
export const isSameEmail = (a?: string | null, b?: string | null): boolean =>
  a?.trim().toLowerCase() === b?.trim().toLowerCase();

// There is no server, so signing in means typing the email of the account
// saved on this device. Returns an error message, or null when it matches.
export const validateSignIn = (
  email: string | null | undefined,
  user: User | null,
): string | null => {
  if (!email?.trim()) {
    return 'Please enter your email.';
  }
  if (!user) {
    return 'No account found on this device. Please sign up first.';
  }
  if (!isSameEmail(user.email, email)) {
    return 'That email does not match the account on this device.';
  }
  return null;
};
