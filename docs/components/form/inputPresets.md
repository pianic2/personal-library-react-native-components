# Input presets

**Stability:** experimental and source-only. The export can be used in the repository now; it is not a public package import until a wiring ticket adds it.

## Import

For repo-local examples under `examples/`:

```tsx
import { Input } from "../src/components/Input/index.js";
import { inputPresets } from "../src/forms/inputPresets/index.js";
```

## Props

| Preset | Intent |
| --- | --- |
| `email` | Email keyboard and autofill; no capitalization or correction. |
| `password`, `newPassword` | Masked entry with distinct existing and new password hints. |
| `phone` | Phone keypad and telephone-number autofill. |
| `otp` | Numeric SMS-code entry, without masking. |
| `url` | URL keyboard and web-address autofill hint. |
| `givenName`, `familyName` | Name-part autofill; capitalize words. |
| `postalCode` | Postal-code autofill with a keyboard that supports letters. |
| `search` | Search return key; no autofill hint. |

## Usage

```tsx
<Input {...inputPresets.email} label="Email" />
<Input {...inputPresets.newPassword} label="Create password" />
<Input {...inputPresets.otp} label="Verification code" maxLength={6} />
```

Spread app-specific props last. These presets suggest keyboards and autofill; they do not
validate, normalize, or store values. Keep a visible label. OTP length is app-specific.
On iOS the explicit `textContentType` takes precedence over `autoComplete`; Android uses
the `autoComplete` hint. Autofill depends on platform and system settings.
See [React Native TextInput](https://reactnative.dev/docs/textinput#textcontenttype).

## Catalog story

Proposed catalog entry: **Forms → Input presets**. The future story uses the three
fields above in both light and dark mode. On device, check that the email keyboard
opens, the password is masked, and the OTP uses a numeric keyboard without masking.
These are expected behaviors, not completed device checks. Catalog wiring is not
part of this source-only change.
