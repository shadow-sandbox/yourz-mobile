import AsyncStorage from '@react-native-async-storage/async-storage';
import Parse from 'parse/react-native';

const PARSE_ID = process.env.EXPO_PUBLIC_PARSE_ID!;
const PARSE_SERVER_URL = process.env.EXPO_PUBLIC_PARSE_SERVER_URL!;

Parse.setAsyncStorage(AsyncStorage);
Parse.initialize(PARSE_ID);
Parse.serverURL = PARSE_SERVER_URL;

export default Parse;
