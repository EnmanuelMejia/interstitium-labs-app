# Interstitium Labs — iOS app (Capacitor shell)

- **Bundle ID:** `dev.interstitiumlabs.app` · **Name:** Interstitium Labs
- **Mode:** Capacitor 7 live-URL shell over https://interstitiumlabs.dev, with a bundled offline/boot fallback in `www/`.
- **Assets:** `resources/icon.png` (canonical 3D sigil, 1024×1024 — exact App Store icon size), `resources/splash.png` / `splash-dark.png` (2732×2732, sigil centered on its own background #050e1b / black).

## Linux-verified (done here, 2026-10-26)
`npm install` (Capacitor 7 + TypeScript) · config parse check · `npx cap add ios` → `ios/App/App.xcodeproj` + `.xcworkspace` generated · `npx cap sync ios` clean · bundle ID, display name, synced config, and bundled web assets all read back and correct · `ITSAppUsesNonExemptEncryption=false` set in Info.plist.

## Requires a Mac (or Mac CI) — queued, see ../GOAL.md "The Mac gap"
1. `pod install` (CocoaPods is macOS-side here) and `npx @capacitor/assets generate --ios` for per-size icon/splash sets — or let Xcode's asset catalog take the 1024 icon directly.
2. Open `ios/App/App.xcworkspace` in Xcode → set Team (from the completed Apple Developer enrollment) → signing (Apple Distribution cert + App Store profile).
3. Archive → upload via Xcode Organizer / Transporter / App Store Connect API key (`xcrun altool`/fastlane deliver).
4. TestFlight run on a physical iPhone before any review submission.

No step before enrollment completion can produce a signed build: the Team ID and certificates exist only after the Apple Developer Program membership is active.
