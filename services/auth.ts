import { MONTAGE_API, SWELL_API, USER_API } from '@/lib/api';
import { SWELL_PUBLIC_KEY, SWELL_STORE_ID } from '@/lib/swell';
import { deleteCookie, System } from '@/utils/utils';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import Parse from 'parse/react-native';
import { Platform } from 'react-native';
import swell from 'swell-js';

export const login = async (values: { email: string; password: string }) => {
  const appId = (await AsyncStorage.getItem('APP_UNIQUE_ID')) || '';
  try {
    const parseUser = await Parse.User.logIn(values.email, values.password);
    const swellParseUser = await loginSwellWithParse(parseUser);
    swellParseUser.save();
    const userMontages = await MONTAGE_API.getMontagesByUser(swellParseUser.id as string, appId);
    const montages = userMontages.map((montage: any) => montage);
    return {
      id: parseUser.id,
      ...parseUser.toJSON(),
      montages,
    };
  } catch (error) {
    console.log('❌ Error login', error);
  }
};

const loginSwellWithParse = async (parseUser: any) => {
  const email = parseUser.get('email');
  const isAccountExist = await Parse.Cloud.run('checkIfAccountExist', { email });
  let swellAccount = null;
  if (isAccountExist) {
    // sign in
    const { password_token } = await Parse.Cloud.run('generateParseSwellToken', { email });

    if (System.isAndroid || System.isIOS) {
      // login to swell on the server side because swell.account.login does not return the session or react-native not using cookies
      swellAccount = swellAccount = await SWELL_API.loginSwellByToken(email, password_token);
      // save the session in the AsyncStorage
      await AsyncStorage.setItem('swell-session', swellAccount.session);
      // reinitialize swell with the session
      await swell.init(SWELL_STORE_ID, SWELL_PUBLIC_KEY, {
        useCamelCase: false,
        session: swellAccount.session ?? undefined,
      });
    }
    if (System.isWeb) {
      await swell.init(SWELL_STORE_ID, SWELL_PUBLIC_KEY);
      // login to swell on the client side
      swellAccount = await swell.account.login(email, { password_token });
    }
    const isLoggedIn = await swell.account.get();
    if (!isLoggedIn) {
      await swell.account.update({
        first_name: parseUser.get('firstName'),
        last_name: parseUser.get('lastName'),
      });
    }
    parseUser.set('swellId', swellAccount?.id);
  } else {
    // sign up
    swellAccount = await swell.account.create({
      email,
      first_name: parseUser.get('firstName'),
      last_name: parseUser.get('lastName'),
      email_optin: true,
      password: parseUser.id,
    });
    if ('id' in swellAccount) {
      parseUser.set('swellId', swellAccount.id);
    }
  }
  if (!swellAccount) throw new Error('Cannot login to Swell');
  return parseUser;
};

export const signUp = async (values: any) => {
  try {
    let user = await Parse.User.signUp(values.email, values.password, {
      email: values.email,
      firstName: values.firstName,
      lastName: values.lastName,
      name: `${values.firstName} ${values.lastName}`,
    });
    user = await loginSwellWithParse(user);
    user.save(null, { sessionToken: user.getSessionToken() });
    return user.toJSON();
  } catch (error) {
    console.error('❌ Error during sign up:', error);
    if ((error as any).code === 202) {
      throw new Error('Cet email est déjà utilisé');
    }
    throw new Error("Erreur lors de l'inscription");
  }
};

export const logout = async () => {
  try {
    await swell.account.logout();
    await Parse.User.logOut();
    await GoogleSignin.signOut();
    if (Platform.OS === 'android' || Platform.OS === 'ios') {
      await AsyncStorage.removeItem('swell-session');
    } else {
      deleteCookie('swell-session');
    }
  } catch (error) {
    console.log('Error: ', error);
  }
};

export const loginWithGoogle = async ({ idToken, user }: any) => {
  const authData = {
    id: user.id,
    id_token: idToken,
  };

  await USER_API.linkWithGoogle(user.email, authData);

  const newUser = await Parse.User.logInWith('google', { authData });
  newUser.set('username', user.email);
  newUser.set('email', user.email);
  newUser.set('firstName', user.givenName);
  newUser.set('lastName', user.familyName);
  newUser.set('name', user.name);

  // login to swell
  await loginSwellWithParse(newUser);

  return await newUser.save();
};
