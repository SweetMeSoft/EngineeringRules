---
trigger: glob
globs: FirebaseFunctions/**/*.*
---

## Version: 1.0

# Firebase Functions and Seed Tools Rules

## Directory Structure
- `FirebaseFunctions/index.js` -> Main entry point where all Cloud Functions are declared and exported.
- `FirebaseFunctions/package.json` -> Project configuration, dependencies (e.g. `firebase-admin`, `firebase-functions`), and scripts.
- `FirebaseFunctions/seed_{entity_name}.js` -> Standalone database seed scripts used to load configuration data and catalogs.

---

## Core Cloud Functions Principles
- **API Version**: Use Firebase Functions v2 (e.g., `firebase-functions/v2/firestore` for Firestore triggers).
- **Trigger Naming**: Exported triggers must follow `camelCase` naming conventions representing their exact action (e.g., `exports.myTriggerName`).
- **Trigger Definition**: Specify the path pattern precisely using brackets (e.g., `"collections/{collectionId}/subcollections/{documentId}"`).
- **Initialization**: Initialize the Admin SDK globally once at the top:
  ```javascript
  const admin = require("firebase-admin");
  admin.initializeApp();
  ```
- **Error Handling**: Wrap all async trigger operations in `try-catch` blocks. Log detailed metrics with `console.log` and `console.error` containing the function name prefix for easy tracing (e.g., `[myTriggerName] Error executing...`).
- **FCM Notifications**: Format notification payloads consistently with standard cross-platform compatibility rules (e.g., title, body, custom data fields, and recipient device token).

---

## Seed Tools Guidelines
- **Execution Workflow**: Seed scripts must support dual execution modes:
  1. **Admin SDK Mode**: If `serviceAccountKey.json` exists in the script directory, initialize `firebase-admin` with credentials and write to Firestore directly.
  2. **REST API Fallback Mode**: If the key file is missing, prompt the user for email and password via `readline`, authenticate with Firebase Auth REST API, and write to the database using the Firestore REST API.
- **REST Mappings**: Provide a robust serializer (`toFirestoreValue`) that translates JS data types (null, string, boolean, integer, double, array, object) into the strict Firestore REST parameter format (e.g., `stringValue`, `integerValue`, `mapValue`).
- **Data Definition Rules**:
  - Keep entity identifiers in lowercase.
  - Define category and code constants in capital letters.
  - Configure logic options (e.g. index limits, boolean settings, offsets) clearly to match the database schemas.
  - Avoid duplicate identifiers across seeds.

---

## Code Quality and Style
- **Language Standards**: Write pure JavaScript (Node.js ES6) using `require()` for modules, `const`/`let` for variables, and `async/await` for asynchronous operations.
- **Formatting**:
  - Use clean indentation (2 spaces).
  - Variables/functions: `camelCase`
  - Constants: `UPPER_SNAKE_CASE`
- **Dependency Cleanliness**: Keep `node_modules` outside of source control. Verify that new seed files are added to the list of tracking entries properly.
