# beehiiv onboarding capture: desktop, "No experience" path
Account: evgeny.shigol+1@gmail.com. Started 2026-11-24 15:20 Tbilisi. Built-in browser on Eugene's Mac, viewport 884x587.

| # | Screen | What it shows | Clicks | Notes |
|---|---|---|---|---|
| 1 | app.beehiiv.com/signup | "Get started with beehiiv". "Continue as <Google account>" (Google one-tap, prefilled with the Chrome profile) or "Continue with email". Footer: agreeing to the Terms of Use and Privacy Policy | 1 | Google SSO offered first |
| 2 | Signup form (step 1 of 4, a 4-segment progress bar) | First name, last name, email, password, Terms checkbox, "Get started" | fill 4 fields + checkbox + 1 | The progress bar sets expectations: 4 steps |
| 3 | Verify your email (step 2 of 4) | "We sent an email to <email>. Enter the code below to get started." 6-digit code boxes, "Resend email" | switch to inbox + 6 digits | First forced context switch: user must leave the app for their inbox. On mobile, that means switching apps |
| 4 | /signup/phone_collection (step 3 of 4) | "Help keep your account safe. We need to verify your phone number for security. No marketing texts. Ever." Country picker (defaults to US +1), "Text me a code", "Message and data rates may apply." | phone number + SMS code | **No skip was visible in this session.** Leaving and opening app.beehiiv.com returned to Login. This does not establish whether a backend account or partial session already existed. A third channel (web, then email, then SMS) before any product value. Possible drop-off point for "just exploring" and privacy-minded users. Real-user finding: Eugene had no phone number to hand and was stuck here |

## Bottom line

This signup route showed a four-step indicator and reached web, email and phone verification before the walkthrough stopped on 2026-11-24. No skip was visible at the phone step. We did not complete step four, establish whether an account already existed, or test other signup routes. The case does not identify where this event sits in its funnel; potential drop-off needs measurement.
