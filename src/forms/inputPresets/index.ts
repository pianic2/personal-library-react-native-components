import type { TextInputProps } from "react-native";

const uncorrected = { autoCapitalize: "none", autoCorrect: false } as const;
const personName = { keyboardType: "default", autoCapitalize: "words", autoCorrect: false } as const;
const hidden = { ...uncorrected, keyboardType: "default", secureTextEntry: true } as const;

/** Source-only defaults for Texo Input and React Native TextInput. */
export const inputPresets = {
  email: {
    ...uncorrected,
    keyboardType: "email-address",
    autoComplete: "email",
    textContentType: "emailAddress",
  },
  password: {
    ...hidden,
    autoComplete: "current-password",
    textContentType: "password",
  },
  newPassword: {
    ...hidden,
    autoComplete: "new-password",
    textContentType: "newPassword",
  },
  phone: {
    ...uncorrected,
    keyboardType: "phone-pad",
    autoComplete: "tel",
    textContentType: "telephoneNumber",
  },
  otp: {
    ...uncorrected,
    keyboardType: "number-pad",
    autoComplete: "sms-otp",
    textContentType: "oneTimeCode",
  },
  url: {
    ...uncorrected,
    keyboardType: "url",
    autoComplete: "url",
    textContentType: "URL",
  },
  givenName: {
    ...personName,
    autoComplete: "given-name",
    textContentType: "givenName",
  },
  familyName: {
    ...personName,
    autoComplete: "family-name",
    textContentType: "familyName",
  },
  postalCode: {
    ...uncorrected,
    keyboardType: "default",
    autoComplete: "postal-code",
    textContentType: "postalCode",
  },
  search: {
    keyboardType: "default",
    autoCapitalize: "none",
    autoCorrect: true,
    autoComplete: "off",
    textContentType: "none",
    returnKeyType: "search",
  },
} as const satisfies Record<string, Partial<TextInputProps>>;
