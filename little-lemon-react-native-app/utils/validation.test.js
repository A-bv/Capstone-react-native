import { validateSignUp, validateSignIn } from './validation';

describe('validateSignUp', () => {
  const validForm = {
    username: 'jane',
    email: 'jane@example.com',
  };

  it('returns no errors for a valid form', () => {
    expect(validateSignUp(validForm)).toEqual({});
  });

  it('requires a username', () => {
    const errors = validateSignUp({ ...validForm, username: '' });
    expect(errors.username).toBe('Username is required');
  });

  it('treats a whitespace-only username as missing', () => {
    const errors = validateSignUp({ ...validForm, username: '   ' });
    expect(errors.username).toBe('Username is required');
  });

  it('treats a whitespace-only email as missing', () => {
    const errors = validateSignUp({ ...validForm, email: '   ' });
    expect(errors.email).toBe('Email is required');
  });

  it('requires an email', () => {
    const errors = validateSignUp({ ...validForm, email: '' });
    expect(errors.email).toBe('Email is required');
  });

  it('rejects an invalid email', () => {
    const errors = validateSignUp({ ...validForm, email: 'not-an-email' });
    expect(errors.email).toBe('Email address is invalid');
  });
});

describe('validateSignIn', () => {
  const user = { username: 'jane', email: 'jane@example.com' };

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
