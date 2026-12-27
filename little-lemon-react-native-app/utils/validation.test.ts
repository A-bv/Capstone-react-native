import { isSameEmail, validateSignUp, validateSignIn } from './validation';

describe('validateSignUp', () => {
  it('returns null for a valid email', () => {
    expect(validateSignUp('jane@example.com')).toBeNull();
  });

  it('requires an email', () => {
    expect(validateSignUp('')).toBe('Email is required');
  });

  it('treats a whitespace-only email as missing', () => {
    expect(validateSignUp('   ')).toBe('Email is required');
  });

  it('rejects an invalid email', () => {
    expect(validateSignUp('not-an-email')).toBe('Enter an email like name@example.com');
  });

  it('rejects an email with a space inside', () => {
    expect(validateSignUp('jane doe@example.com')).toBe('Enter an email like name@example.com');
    expect(validateSignUp('jane@example.com doe')).toBe('Enter an email like name@example.com');
  });
});

describe('isSameEmail', () => {
  it('ignores case and the spaces around', () => {
    expect(isSameEmail(' Jane@Example.com ', 'jane@example.com')).toBe(true);
  });

  it('tells two emails apart', () => {
    expect(isSameEmail('jane@example.com', 'john@example.com')).toBe(false);
  });
});

describe('validateSignIn', () => {
  const user = { email: 'jane@example.com' };

  it('returns null when the email matches, ignoring case and spaces', () => {
    expect(validateSignIn(' Jane@Example.com ', user)).toBeNull();
  });

  it('requires an email', () => {
    expect(validateSignIn('   ', user)).toBe('Please enter your email.');
  });

  it('asks to sign up when no account is saved', () => {
    expect(validateSignIn(user.email, null)).toMatch(/No account found/);
  });

  it('rejects another email', () => {
    expect(validateSignIn('john@example.com', user)).toMatch(/does not match/);
  });
});
