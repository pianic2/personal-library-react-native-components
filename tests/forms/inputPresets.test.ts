import assert from "node:assert/strict";
import { describe, it } from "node:test";

import { inputPresets } from "../../src/forms/inputPresets/index.js";

describe("PLRNUI-425 input presets", () => {
  it("uses the documented email keyboard and autofill contract", () => {
    assert.deepEqual(inputPresets.email, {
      keyboardType: "email-address",
      autoCapitalize: "none",
      autoComplete: "email",
      textContentType: "emailAddress",
      autoCorrect: false,
    });
  });

  it("provides semantically distinct autofill defaults for every field", () => {
    const expected = {
      email: ["email", "emailAddress"],
      password: ["current-password", "password"],
      newPassword: ["new-password", "newPassword"],
      phone: ["tel", "telephoneNumber"],
      otp: ["sms-otp", "oneTimeCode"],
      url: ["url", "URL"],
      givenName: ["given-name", "givenName"],
      familyName: ["family-name", "familyName"],
      postalCode: ["postal-code", "postalCode"],
      search: ["off", "none"],
    } as const;
    assert.deepEqual(Object.keys(inputPresets).sort(), Object.keys(expected).sort());
    for (const key of Object.keys(expected) as (keyof typeof expected)[]) {
      const preset = inputPresets[key];
      assert.deepEqual([preset.autoComplete, preset.textContentType], expected[key], key);
      for (const prop of ["keyboardType", "autoCapitalize", "autoCorrect"]) {
        assert.ok(Object.hasOwn(preset, prop), `${key} missing ${prop}`);
      }
    }
  });

  it("masks passwords without overloading their keyboard type or masking OTP", () => {
    assert.equal(inputPresets.password.secureTextEntry, true);
    assert.equal(inputPresets.newPassword.secureTextEntry, true);
    assert.equal(inputPresets.password.keyboardType, "default");
    assert.equal(inputPresets.newPassword.keyboardType, "default");
    assert.equal(inputPresets.otp.keyboardType, "number-pad");
    assert.equal("secureTextEntry" in inputPresets.otp, false);
    assert.equal(inputPresets.search.returnKeyType, "search");
  });
});
