import {
  GoogleSignin,
  statusCodes,
} from "@react-native-google-signin/google-signin";

GoogleSignin.configure({
  webClientId:
    "271729797315-pfeshibpiqo4stkh8n6fpjls1k4rb9ro.apps.googleusercontent.com",
  offlineAccess: true,
});

export { GoogleSignin, statusCodes };