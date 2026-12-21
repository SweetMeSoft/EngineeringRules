---
trigger: glob
globs: MobileApp/**/*.*
---

## Version: 1.03

# Mobile KMP Rules

## Core Architecture
- Keep shared business logic, models, and repositories in `commonMain`.
- Write platform-specific code in `androidMain` and `iosMain` using `expect`/`actual` declarations.
- Use Ktor client for HTTP network requests. Map network errors to domain-specific exceptions.
- Use `kotlinx.serialization` for data model JSON parsing.
- Use Kotlin Coroutines and Flow for asynchronous operations. Run database and network operations on `Dispatchers.IO`.

## Package Organization
Organize shared and platform source sets under `composeApp/src/{sourceSet}/kotlin/{package_path}/` with single-purpose packages (never dump unrelated files into a generic `utils/` package or default root package):
- `screens/{feature}/`: Voyager `Screen`/`Tab` classes and their corresponding ViewModels.
- `controls/`: Reusable shared `@Composable` UI controls and widgets.
- `items/`: Reusable list/grid row and card `@Composable` item components.
- `objects/`: Serializable data models organized into subdirectories (`requests/`, `responses/`, `enums/`, etc.).
- `network/`: Ktor HTTP API clients and authentication/token-refresh interceptors.
- `managers/`: Stateful runtime and platform services/handlers (`expect`/`actual` device services, call/audio/push/hub/session/connectivity/haptic managers).
- `tools/` & `tools/ui/`: Pure, stateless utility and extension functions only.

## UI and Screens
- Enforce the `BaseScreen` pattern: Every Voyager Screen layout must be wrapped inside the `BaseScreen` composable to guarantee consistent theme, system bars, and navigation states.
- Use Compose Multiplatform for shared UI views. Avoid platform-specific UI code.
- Drive screens using ViewModels to manage UI state.
- Use `composeResources` for shared drawables, fonts, and strings.
- Follow the Material 3 design system for styling, using semantic color names from the design palette. Avoid hardcoded colors (like Color(0xFF...)); always use MaterialTheme.colorScheme semantic color tokens to support dynamic light and dark theme configurations.
- Keep Voyager navigation arguments minimal and type-safe.
- Always use TablerIcons for Compose Multiplatform (`br.com.devsrsouza.compose.icons:tabler-icons`) for vector icons in UI and images instead of standard material icons or raw image resources. Rule definition: `compose-icons = { module = "br.com.devsrsouza.compose.icons:tabler-icons", version.ref = "compose-icons" }`.

## Tools and Utilities
- Place pure utility helper functions in `composeApp/src/commonMain/kotlin/{package_path}/tools/`.
- Group utilities into category-specific files (e.g., `StringFormatters.kt`, `DateTools.kt`, `ValidationTools.kt`) instead of a single `Utils.kt` file, and never maintain both `tools/` and `utils/` packages.
- Do not place HTTP clients or stateful managers inside `tools/`; keep them in `network/` and `managers/`.
- Use Kotlin extension functions instead of static helper classes.
- Ensure utility helper functions are pure, side-effect-free, and stateless.
- Keep business logic tools independent of Compose UI imports (`androidx.compose.*`). Place UI-specific helpers under `tools/ui/`.
- Handle edge cases, null values, and empty inputs gracefully without throwing exceptions.

## KMP Library Integration
- Refer to the `kmp-library` skill for building features with SweetMeSoft KMP libraries (`KMPBase`, `KMPControls`, and `KMPMaps`).
- Prioritize reusing existing components (e.g., `BaseScreen`, `RemoteList`, `DatePicker`, `MapComponent`) and utilities (e.g., `NetworkUtils`, `PopupHandler`, `DateUtils`) instead of writing custom code.
- Maintain KMP library dependencies (`kmpbase`, `kmpcontrols`, `kmpmaps`) within the version catalog (`libs.versions.toml`).

## Platform Specifics

### Android
- Declare permissions in `AndroidManifest.xml` and request them at runtime.
- Avoid context leaks; pass `Context` only when required.
- Store Android-specific resources in `androidMain/res`.
- Place `google-services.json` at the Android module root (`composeApp/google-services.json`).

### iOS
- Declare permissions in `Info.plist`.
- Place `GoogleService-Info.plist` inside the Xcode app target directory (`iosApp/iosApp/GoogleService-Info.plist`).
- Handle Kotlin/Native memory management and threading rules when calling iOS framework APIs.
