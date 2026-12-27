import { useRouter } from 'expo-router';
import AuthForm, { useAuthForm } from '../../components/AuthForm';
import { getUser, signIn } from '../../utils/storage';
import { validateSignIn } from '../../utils/validation';

const SignIn = () => {
  const { email, update, error, setError, isSubmitting, setIsSubmitting } = useAuthForm();
  const router = useRouter();

  // The keyboard's Go key is never disabled, so a second press is ignored here.
  const submit = async () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      const validationError = validateSignIn(email, await getUser());
      if (validationError) {
        setError(validationError);
      } else {
        await signIn();
        // The welcome screen stays under the menu otherwise, and going back would show it.
        router.dismissTo('/');
        router.replace('/home');
      }
    } catch (err) {
      console.error(err);
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // A link can open this screen first. Then there is nothing to go back to,
  // so the arrow opens the first screen instead.
  const goBack = () => {
    if (router.canDismiss()) {
      router.dismissAll();
    } else {
      router.replace('/');
    }
  };

  return (
    <AuthForm
      action="Sign in"
      buttonTitle="Sign in"
      email={email}
      onChangeEmail={update}
      error={error}
      isSubmitting={isSubmitting}
      onSubmit={submit}
      footerText="Don't have an account?"
      footerLink={{ href: '/sign-up', title: 'Sign up' }}
      onBack={goBack}
    />
  );
};

export default SignIn;
