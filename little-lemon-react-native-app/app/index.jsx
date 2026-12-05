import React, { useEffect, useState } from 'react';
import { Redirect } from 'expo-router';
import Welcome from './welcome';
import { getUser } from '../utils/storage';

// The startup gate: opens the menu when an account is saved on this device,
// and the welcome screen when there is none.
export default function StartupGate() {
  const [isUserLoaded, setIsUserLoaded] = useState(false);
  const [userExists, setUserExists] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      try {
        const user = await getUser();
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
