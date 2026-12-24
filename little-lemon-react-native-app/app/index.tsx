import { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import Welcome from '../components/Welcome';
import { getSignedInUser } from '../utils/storage';

// The startup gate: opens the menu when a user is signed in on this device,
// and the welcome screen when nobody is.
export default function StartupGate() {
  const [isUserLoaded, setIsUserLoaded] = useState(false);
  const [userExists, setUserExists] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await getSignedInUser();
        setUserExists(!!user);
      } catch (error) {
        console.error('Failed to check user:', error);
      } finally {
        setIsUserLoaded(true);
      }
    };

    checkUser();
  }, []);

  if (!isUserLoaded) {
    return null;
  }

  return userExists ? <Redirect href="/home" /> : <Welcome />;
}
