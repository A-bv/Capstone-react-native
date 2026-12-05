// Returns one error message per invalid field, or an empty object.
export const validateSignUp = (form) => {
  const errors = {};
  // Trimmed, so that spaces alone count as empty.
  const username = form.username?.trim();
  const email = form.email?.trim();

  if (!username) {
    errors.username = 'Username is required';
  }

  if (!email) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    errors.email = 'Email address is invalid';
  }

  return errors;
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
