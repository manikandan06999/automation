// import fs from "fs";
// import path from "path";
// import sharp from "sharp";
// import { spawn } from "child_process";
// import { token } from "./utils.services.js";



// const FLUTTER = process.env.FLUTTER_PATH || "flutter";
// const ROOT = process.cwd();
// const FLUTTER_ROOT = path.join(ROOT, "new_version_sellercode");
// /* ---------------- UTILS ---------------- */

// function runFlutter(args, cwd) {
//   return new Promise((resolve, reject) => {
//     const p = spawn(FLUTTER, args, {
//       cwd,
//       shell: true,
//       stdio: "inherit",
//     });
//     p.on("close", (code) =>
//       code === 0 ? resolve() : reject(new Error("Flutter command failed"))
//     );
//   });
// }

// function replaceText(filePath, search, replace) {
//   if (!fs.existsSync(filePath)) return;
//   const data = fs.readFileSync(filePath, "utf8");
//   fs.writeFileSync(
//     filePath,
//     data.replace(new RegExp(search, "g"), replace),
//     "utf8"
//   );
// }

// /* ---------------- ANDROID ICON UTILS ---------------- */

// async function replaceLauncherIcons(logoPath, appDir) {
//   if (!fs.existsSync(logoPath)) {
//     throw new Error("Logo file not found: " + logoPath);
//   }

//   const resDir = path.join(
//     appDir,
//     "android",
//     "app",
//     "src",
//     "main",
//     "res"
//   );

//   const sizes = {
//     "mipmap-mdpi": 48,
//     "mipmap-hdpi": 72,
//     "mipmap-xhdpi": 96,
//     "mipmap-xxhdpi": 144,
//     "mipmap-xxxhdpi": 192,
//   };

//   for (const [folder, size] of Object.entries(sizes)) {
//     const dir = path.join(resDir, folder);
//     if (!fs.existsSync(dir)) continue;

//     const iconPath = path.join(dir, "ic_launcher.jpg");

//     // remove old icon
//     fs.rmSync(iconPath, { force: true });

//     // create new icon
//     await sharp(logoPath)
//       .resize(size, size, {
//         fit: "contain",
//         background: { r: 255, g: 255, b: 255, alpha: 0 },
//       })
//       .png({ compressionLevel: 9 })
//       .toFile(iconPath);

//     console.log(`✅ ${folder}: ic_launcher.jpg (${size}x${size})`);
//   }
// }

// /* ---------------- MAIN BUILDER ---------------- */

// export async function build_app(
//   projectName,
//   packageName,
//   appName,
//   apptype,
//   domain,
//   color,
//   appToken,
//   logo,
//   isMain,
//   email
// ) {
//   console.log(`\n🚀 Building ${projectName}`);

//   const appDir = prepareFlutterProject(appName);

//   // SAFETY CHECK
//   if (!fs.existsSync(path.join(appDir, "pubspec.yaml"))) {
//     throw new Error(`Invalid Flutter project: ${appDir}`);
//   }

//   /* 1️⃣ App name */
//   replaceText(
//     path.join(appDir, "android/app/src/main/AndroidManifest.xml"),
//     'android:label="[^"]+"',
//     `android:label="${appName}"`
//   );

//   /* 2️⃣ Internal project name */
//   // replaceText(
//   //   path.join(appDir, "pubspec.yaml"),
//   //   /^name:\s+.*/m,
//   //   `name: ${appToken}`
//   // );

//   /* 3️⃣ API URL */
//   replaceText(path.join(appDir, "lib/main.dart"), "BASE_URL", domain);

//   /* 4️⃣ Theme color */
//   replaceText(path.join(appDir, "lib/main.dart"), "PRIMARY_COLOR", color);

//   /* 5️⃣ Package name */
//   replaceText(
//     path.join(appDir, "android/app/build.gradle"),
//     'applicationId ".*"',
//     `applicationId "${packageName}"`
//   );

//   /* 6️⃣ Replace Android launcher icons (IMPORTANT) */
//   await replaceLauncherIcons(logo, appDir);

//   /* 7️⃣ Build APK */
//   await runFlutter(["pub", "get"], appDir);
//   await runFlutter(["clean"], appDir);
//   await runFlutter(["build", "apk", "--release"], appDir);

//   /* 8️⃣ Copy APK */
//   const apkSource = path.join(
//     appDir,
//     "build/app/outputs/flutter-apk/app-release.apk"
//   );

//   const apkName = `${token(domain)}.apk`;
//   const publicDir = path.join(ROOT, "public/apks");

//   if (!fs.existsSync(publicDir)) {
//     fs.mkdirSync(publicDir, { recursive: true });
//   }

//   const apkDest = path.join(publicDir, apkName);
//   fs.copyFileSync(apkSource, apkDest);

//   console.log("✅ APK ready:", apkDest);

//   return {
//     apkPath: apkDest,
//     // apkUrl: `http://localhost:8001/apks/${apkName}`,
//     apkUrl: `http://192.168.1.4:8001/apks/${apkName}`,
//   };
// }

// export async function build_web() {
//   console.log("🌐 Web build skipped");
// }
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🔥 PROJECT ROOT (ONE LEVEL UP FROM services/)
const PROJECT_ROOT = path.join(__dirname, "..");

import fs from "fs";
import path from "path";
import sharp from "sharp";
import { spawn } from "child_process";
import { token } from "./utils.services.js";

/* ================= CONFIG ================= */


// const FLUTTER = process.env.FLUTTER_PATH || "flutter";
// const ROOT = process.cwd();
const FLUTTER = process.env.FLUTTER_CMD || "fvm flutter";


// Flutter templates (DO NOT MODIFY)
const TEMPLATE_ROOT = path.join(PROJECT_ROOT, "flutter-projects");

// Per-build working directory
const BUILDS_ROOT = path.join(PROJECT_ROOT, "builds");

/* ================= UTILS ================= */

function runFlutter(args, cwd) {
  return new Promise((resolve, reject) => {
    const p = spawn(FLUTTER, args, {
      cwd,
      shell: true,
      stdio: "inherit",
    });
    p.on("close", (code) =>
      code === 0 ? resolve() : reject(new Error("Flutter command failed"))
    );
  });
}

function replaceText(filePath, search, replace) {
  if (!fs.existsSync(filePath)) return;
  const data = fs.readFileSync(filePath, "utf8");
  fs.writeFileSync(
    filePath,
    data.replace(new RegExp(search, "g"), replace),
    "utf8"
  );
}

function toSafeFolderName(name) {
  return name.toLowerCase().replace(/[^a-z0-9]/g, "").substring(0, 20);
}

/* ================= PREPARE PROJECT ================= */

function prepareFlutterProject(projectName, appName) {
  const templateDir = path.join(TEMPLATE_ROOT, projectName);

  if (!fs.existsSync(templateDir)) {
    throw new Error(`Flutter template not found: ${templateDir}`);
  }

  const folderName = `${toSafeFolderName(appName)}_${projectName.toLowerCase()}`;
  const buildDir = path.join(BUILDS_ROOT, folderName);

  if (fs.existsSync(buildDir)) {
    fs.rmSync(buildDir, { recursive: true, force: true });
  }

  fs.mkdirSync(BUILDS_ROOT, { recursive: true });
  fs.cpSync(templateDir, buildDir, { recursive: true });

  console.log(`📁 Template copied → builds/${folderName}`);
  return buildDir;
}

/* ================= ICON REPLACEMENT ================= */

async function replaceLauncherIcons(logoPath, appDir) {
  if (!fs.existsSync(logoPath)) {
    throw new Error("Logo not found: " + logoPath);
  }

  const resDir = path.join(appDir, "android/app/src/main/res");

  const sizes = {
    "mipmap-mdpi": 48,
    "mipmap-hdpi": 72,
    "mipmap-xhdpi": 96,
    "mipmap-xxhdpi": 144,
    "mipmap-xxxhdpi": 192,
  };

  for (const [folder, size] of Object.entries(sizes)) {
    const dir = path.join(resDir, folder);
    if (!fs.existsSync(dir)) continue;

    const iconPath = path.join(dir, "ic_launcher.jpg");
    fs.rmSync(iconPath, { force: true });

    await sharp(logoPath)
      .resize(size, size)
      .png({ compressionLevel: 9 })
      .toFile(iconPath);

    console.log(`✅ ${folder}: ic_launcher.jpg (${size}x${size})`);
  }
}

/* ================= MAIN BUILDER ================= */

export async function build_app(
  projectName,
  packageName,
  appName,
  apptype,
  domain,
  color,
  appToken,
  logo,
  isMain
) {
  console.log(`\n🚀 Building ${projectName}`);

  const appDir = prepareFlutterProject(projectName, appName);

  if (!fs.existsSync(path.join(appDir, "pubspec.yaml"))) {
    throw new Error(`Invalid Flutter project: ${appDir}`);
  }

  // App name
  replaceText(
    path.join(appDir, "android/app/src/main/AndroidManifest.xml"),
    'android:label="[^"]+"',
    `android:label="${appName}"`
  );

  // API URL
  replaceText(path.join(appDir, "lib/main.dart"), "BASE_URL", domain);

  // Theme color
  replaceText(path.join(appDir, "lib/main.dart"), "PRIMARY_COLOR", color);

  // Package name
  replaceText(
    path.join(appDir, "android/app/build.gradle"),
    'applicationId ".*"',
    `applicationId "${packageName}"`
  );

  // Icons
  await replaceLauncherIcons(logo, appDir);

  // Build
  await runFlutter(["pub", "get"], appDir);
  await runFlutter(["clean"], appDir);

  await runFlutter(["build", "apk", "--release"], appDir);

  // Copy APK
  const apkSource = path.join(
    appDir,
    "build/app/outputs/flutter-apk/app-release.apk"
  );

  const apkName = `${token(domain)}_${projectName}.apk`;
  // const publicDir = path.join(ROOT, "public/apks");
  // fs.mkdirSync(publicDir, { recursive: true });

  // const apkDest = path.join(publicDir, apkName);
  // fs.copyFileSync(apkSource, apkDest);

  // console.log("✅ APK ready:", apkDest);

  // return {
  //   role: isMain ? "user" : "other",
  //    project: projectName,
  //    apkUrl: `http://localhost:8001/apks/${apkName}`,
  // };


  const publicDir = path.join(PROJECT_ROOT, "public", "apks");
fs.mkdirSync(publicDir, { recursive: true });

const apkDest = path.join(publicDir, apkName);
fs.copyFileSync(apkSource, apkDest);

console.log("✅ APK ready:", apkDest);

return {
  apkPath: apkDest,
  apkUrl: `http://localhost:8001/apks/${apkName}`,
  role: isMain ? "user" : "other",
  project: projectName,
  apkUrl: `http://localhost:8001/apks/${apkName}`,
};

 

}

export async function build_web() {
  console.log("🌐 Web build skipped");
}
