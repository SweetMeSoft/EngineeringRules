---
trigger: glob
globs: MobileApp/**/*.*
---

# Mobile Store Release Rules

Apply these rules to every project with a `MobileApp/` folder when preparing, uploading, or submitting a build to Google Play or the Apple App Store.

## Release target

- Always release to **production** on both stores unless Erick explicitly says otherwise.
  - **Google Play:** `production` track, full rollout (100%).
  - **App Store:** submit the version for App Review with automatic release after approval. A build that only reaches TestFlight is not a finished release.
- Use internal, closed, or open testing tracks, TestFlight-only builds, staged or phased rollouts, or drafts only when Erick asks for them. The exception covers that release only.
- If the project's configuration points to another track (for example `track.set("internal")` or `track: internal`), report it and change it to `production` as part of the release.
- Release both platforms with the same version unless Erick names only one.
- Release only when Erick asks for a release. Finishing a feature, merging, or committing is not a request to publish. Check whether pushing to a branch such as `Publish` triggers a store workflow before pushing to it.
- A request to release already authorizes production. Do not ask again about the track; stop only for the cases in "When to stop and ask".

## Versioning

- Use the same public version on both platforms: Android `versionName` and iOS `MARKETING_VERSION`. Keep the project's existing format (for example `2.05`).
- Increase the public version on every production release. Never reuse or lower a published one.
- Increase Android `versionCode` by at least 1 over the highest code ever uploaded to any track, not only the one in the repository.
- Increase iOS `CURRENT_PROJECT_VERSION` on every upload. Do not leave it fixed at `1`.
- Check the latest versions in Play Console and App Store Connect before choosing the new numbers.
- Keep every place that holds the version in sync: `build.gradle.kts`, `Config.xcconfig`, the Xcode project, and any version shown in the app or used by the backend to force updates.
- Never change the `applicationId` or bundle ID of a published app. Confirm that they belong to this product and were not copied from another project.

## Before building

- Build from a clean working tree on the project's release branch, updated with its remote.
- Point the release build to production services: API URLs, Firebase project, authentication, payments, analytics, and push notifications. No `localhost`, `dev`, `qa`, or sandbox values may ship.
- Remove debug menus, test accounts, mock data, and verbose logs. Never log personal data or tokens.
- Confirm that production backend and database changes needed by this version are already deployed, and that they still work with the previous app version, because users update gradually.
- Meet the target SDK, Xcode, and iOS SDK versions that each store currently requires. Check the official store documentation; do not rely on memory.
- Run the project's tests and build both platforms in release configuration.
- Test the release build, not only the debug build, on a device or emulator. Cover installation, update over the previous version, login, the main flow, push notifications, purchases, and deep links where they apply. If minification is enabled, this check is mandatory.

## Signing and credentials

- Follow `credentials-rules.md`. Never commit keystores, `.p8`, `.p12`, provisioning profiles, service account files, or signing passwords.
- Sign Android with the app's existing upload key and use Play App Signing. Never generate a new key for a published app; if the key is missing, stop and tell Erick.
- Upload to Play with a service account limited to the required app, preferably through impersonation instead of a downloaded key.
- Upload to App Store Connect with an API key that has the minimum role needed.
- A release must fail when signing credentials are missing. Never fall back to an unsigned or debug-signed build.
- Do not commit `.aab`, `.apk`, `.ipa`, or `.xcarchive` files.

## Store information

Complete every applicable field on both stores. Leave no required field empty, and no placeholder text. Reuse the published information and update only what changed.

### Both stores

- App name, descriptions, category, and keywords or tags.
- Release notes, support contact, support URL, marketing URL, and privacy policy URL. Confirm that the URLs open publicly.
- Icon and screenshots for every required device size. Screenshots must show the current app, without test data or real personal data.
- Age or content rating questionnaire, countries, price, and in-app products or subscriptions.
- Privacy declarations that match what the app and its SDKs really collect. Review them whenever an SDK, permission, or data flow changes.
- An account deletion option inside the app when it allows account creation. Google Play also requires a public web URL to request deletion.
- Reviewer access: a working demo account and the steps needed to reach restricted features. Store its password only in Infisical and the store's reviewer fields.

### Google Play

- Title (30 characters), short description (80), full description (4000), and release notes (500 per language).
- Feature graphic, phone screenshots, and tablet screenshots when tablets are supported.
- App content section: Data safety, ads, target audience, app access, content rating, and any declaration for sensitive permissions, foreground services, or advertising ID.
- Upload an `.aab`, with the R8 mapping file and native debug symbols when they exist.

### App Store

- Name (30 characters), subtitle (30), keywords (100), promotional text (170), description (4000), and What's New (4000).
- Copyright, primary category, App Privacy, and App Review contact information.
- iPhone screenshots, and iPad screenshots when iPad is supported.
- Export compliance. Set `ITSAppUsesNonExemptEncryption` in `Info.plist` with the correct value for the app.
- A clear purpose string in `Info.plist` for every permission used, and an up-to-date `PrivacyInfo.xcprivacy`.
- App Tracking Transparency when the app tracks users across other companies' apps or websites.
- Sign in with Apple, or an equivalent privacy-focused option, when the app offers third-party login and no exception applies.
- Upload the dSYM files to the crash reporting service.

## Release notes and languages

- Provide the listing and release notes in every language published in the store. At minimum use Spanish and English when the app supports both.
- Write release notes for users: two to five short sentences about what they will notice. Do not mention tickets, commits, internal services, or libraries.
- Base the notes on the actual changes since the last published version. Do not announce features that are missing or disabled.
- Keep the notes in the repository when the project uses them, for example `androidApp/src/main/play/release-notes/{locale}/default.txt`.

## When to stop and ask

Stop and ask Erick before continuing when:

- A test, release build, or signing step fails.
- Required store information is unknown. Never invent legal, privacy, pricing, age rating, or data collection answers.
- The release changes price, countries, subscriptions, permissions, or the data the app collects.
- The store asks to accept a new agreement, or shows a policy warning, rejection, or account problem. Erick accepts agreements personally.
- The app has never been published, or its ID does not match the store listing.
- A production backend or database change is still pending.

## After submitting

- Confirm the final status in each console. Report "uploaded", "in review", "approved", and "available to users" as different states.
- Tell Erick the version and build number, track, rollout percentage, review status, and anything pending for each store.
- If the store rejects the release, report the exact reason and the proposed fix. Do not resubmit unchanged.
- Tag the released commit as `mobile-v{version}` once the release is accepted, if Erick authorizes creating and pushing the tag.
- Review crashes, ANRs, and reviews during the first 48 hours when access is available.
- If a serious problem appears, propose halting the rollout or stopping new downloads, and prepare a fixed version with higher numbers. Stores do not allow returning to an earlier build.
- Enable a forced update only after the new version is available to all users on that platform.
