import { Alert } from 'react-native';
import { useRouter } from 'expo-router';
import AuthForm, { useAuthForm } from '../../components/AuthForm';
import { isSameEmail, validateSignUp } from '../../utils/validation';
import { getUser, saveUser, signIn } from '../../utils/storage';

const SignUp = () => {
  const { email, update, error, setError, isSubmitting, setIsSubmitting } = useAuthForm();
  const router = useRouter();

  const createAccount = async () => {
    setIsSubmitting(true);
    try {
      await saveUser({ email: email.trim() });
      await signIn();
      // The welcome screen stays under the menu otherwise, and going back would show it.
      router.dismissTo('/');
      router.replace('/home');
    } catch (err) {
      console.error('Failed to save data:', err);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // The keyboard's Go key is never disabled, so a second press is ignored here.
  const submit = async () => {
    if (isSubmitting) return;
    const validationError = validateSignUp(email);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    let saved;
    try {
      saved = await getUser();
    } catch (err) {
      console.error('Failed to read data:', err);
      setError('Something went wrong. Please try again.');
      setIsSubmitting(false);
      return;
    }

    // The phone keeps one account, so a new email would erase the saved one: ask first.
    if (saved && !isSameEmail(saved.email, email)) {
      setIsSubmitting(false);
      Alert.alert(
        'Replace the account?',
        'This phone already has an account. A new one erases it.',
        [
          { text: 'Cancel', style: 'cancel' },
          { text: 'Replace', style: 'destructive', onPress: createAccount },
        ],
      );
    } else {
      await createAccount();
    }
  };

  return (
    <AuthForm
      action="Sign up"
      buttonTitle="Create account"
      email={email}
      onChangeEmail={update}
      error={error}
      isSubmitting={isSubmitting}
      onSubmit={submit}
      footerText="Already have an account?"
      footerLink={{ href: '/sign-in', title: 'Sign in' }}
    />
  );
};

export default SignUp;
