// Returns an error message, or null when the email can be used for a new account.
export const validateSignUp = (email) => {
  // Trimmed, so that spaces alone count as empty.
  const typed = email?.trim();

  if (!typed) {
    return 'Email is required';
  }
  if (!/^\S+@\S+\.\S+$/.test(typed)) {
    return 'Email address is invalid';
  }
  return null;
};

// There is no server, so signing in means typing the email of the account
// saved on this device. Returns an error message, or null when it matches.
export const validateSignIn = (email, user) => {
  const typed = email?.trim().toLowerCase();

  if (!typed) {
    return 'Please enter your email.';
  }
  if (!user) {
    return 'No account found on this device. Please sign up first.';
  }
  if (user.email?.trim().toLowerCase() !== typed) {
    return 'That email does not match the account on this device.';
  }
  return null;
};
