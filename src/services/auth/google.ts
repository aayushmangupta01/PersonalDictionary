import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";
import Constants from "expo-constants";

const { googleWebClientId } = Constants.expoConfig?.extra ?? {};

GoogleSignin.configure({
  webClientId: googleWebClientId,
  offlineAccess: true,
});

export { GoogleSignin, statusCodes };
