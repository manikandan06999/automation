// const { spawn } = require("child_process");
// const path = require("path");
// const fs = require("fs");

// const FLUTTER_BIN = process.env.FLUTTER_PATH || "flutter";
//  // works if flutter is in PATH

// const FLUTTER_PROJECT = path.resolve(__dirname, "./../new_version_sellercode");
// console.log(FLUTTER_PROJECT);

// function runFlutter(args, label) {
//   return new Promise((resolve, reject) => {
//     console.log(`\n▶ ${label}`);
//     const p = spawn(FLUTTER_BIN, args, {
//       cwd: FLUTTER_PROJECT,
//       shell: true,
//       stdio: "inherit",
//     });

//     p.on("close", (code) => {
//       if (code !== 0) {
//         reject(new Error(`${label} failed`));
//       } else {
//         resolve();
//       }
//     });
//   });
// }

// (async () => {
//   try {
//     console.log("🚀 Flutter APK Automation Started");

//     // Safety checks
//     if (!fs.existsSync(FLUTTER_PROJECT)) {
//       throw new Error("Flutter project not found");
//     }

//     // Step 1: Clean
//     await runFlutter(["clean"], "Flutter Clean");

//     //  Step 2: Dependencies
//      await runFlutter(["pub", "get"], "Pub Get");

//     // Step 3: Build APK
//      await runFlutter(
//        ["build", "apk", "--release"],
//        "Build Release APK"
//     );

//     // Step 4: (Optional) Build AAB
//     await runFlutter(
//       ["build", "appbundle"],
//       "Build Play Store AAB"
//     );

//     console.log("\n✅ BUILD COMPLETED SUCCESSFULLY");
//     console.log(
//       "📦 APK → new_version_sellercode/build/app/outputs/flutter-apk/app-release.apk"
//     );
//     console.log(
//       "📦 AAB → new_version_sellercode/build/app/outputs/bundle/release/app-release.aab"
//     );
//   } catch (err) {
//     console.error("\n❌ BUILD FAILED:", err.message);
//     process.exit(1);
//   }
// })();


const { spawn } = require("child_process");
const path = require("path");
const fs = require("fs");

/* ---------------- CONFIG ---------------- */

const FLUTTER_BIN = process.env.FLUTTER_PATH || "flutter";

// 👇 pass Flutter project folder name as argument
// example: node build.js GroceryApp002
const PROJECT_NAME = process.argv[2];

if (!PROJECT_NAME) {
  console.error("❌ Missing project name");
  console.error("Usage: node build.js <FlutterProjectFolder>");
  process.exit(1);
}

const FLUTTER_PROJECT = path.resolve(
  __dirname,
  "../flutter-projects",
  PROJECT_NAME
);

console.log("📂 Flutter Project:", FLUTTER_PROJECT);

/* ---------------- UTILS ---------------- */

function runFlutter(args, label) {
  return new Promise((resolve, reject) => {
    console.log(`\n▶ ${label}`);
    const p = spawn(FLUTTER_BIN, args, {
      cwd: FLUTTER_PROJECT,
      shell: true,
      stdio: "inherit",
    });

    p.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(`${label} failed`));
      } else {
        resolve();
      }
    });
  });
}

/* ---------------- MAIN ---------------- */

(async () => {
  try {
    console.log("🚀 Flutter APK Automation Started");

    // Safety check
    if (!fs.existsSync(FLUTTER_PROJECT)) {
      throw new Error(`Flutter project not found: ${FLUTTER_PROJECT}`);
    }

    await runFlutter(["clean"], "Flutter Clean");
    await runFlutter(["pub", "get"], "Pub Get");
    await runFlutter(["build", "apk", "--release"], "Build Release APK");
    await runFlutter(
      ["build", "appbundle"],
      "Build Play Store AAB"
    );

    console.log("\n✅ BUILD COMPLETED SUCCESSFULLY");
    console.log(
      `📦 APK → ${PROJECT_NAME}/build/app/outputs/flutter-apk/app-release.apk`
    );
    console.log(
      `📦 AAB → ${PROJECT_NAME}/build/app/outputs/bundle/release/app-release.aab`
    );
  } catch (err) {
    console.error("\n❌ BUILD FAILED:", err.message);
    process.exit(1);
  }
})();
