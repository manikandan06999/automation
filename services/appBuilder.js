import fs from "fs";
import path from "path";
import { spawn } from "child_process";
import { token } from "./utils.services.js";

const FLUTTER = process.env.FLUTTER_PATH || "flutter";
const ROOT = process.cwd();
const FLUTTER_ROOT = path.join(ROOT, "flutter-app");

/* ---------------- UTILS ---------------- */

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

function copyLogoSafe(logoPath, appDir) {
  if (!logoPath || !fs.existsSync(logoPath)) {
    console.warn("⚠️ Logo file not found:", logoPath);
    return;
  }

  const assetsDir = path.join(appDir, "assets", "images");
  if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
  }

  const target = path.join(assetsDir, "logo.png");
  fs.copyFileSync(logoPath, target);
  console.log("🖼️ Logo copied:", target);
}

/* ---------------- MAIN BUILDER ---------------- */

export async function build_app(
  projectName,
  packageName,
  appName,
  apptype,
  domain,
  color,
  appToken,
  logo,
  isMain,
  email
) {
  console.log(`\n🚀 Building ${projectName}`);

  // const appDir = path.join(FLUTTER_ROOT, projectName);
  const appDir = path.join(FLUTTER_ROOT);

  if (!fs.existsSync(appDir)) {
    throw new Error(`Flutter project not found: ${appDir}`);
  }

 
  // App name (visible)
  replaceText(
    path.join(appDir, "android/app/src/main/AndroidManifest.xml"),
    'android:label="[^"]+"',
    `android:label="${appName}"`
  );

  // Internal project name
  replaceText(
    path.join(appDir, "pubspec.yaml"),
    /^name:\s+.*/m,
    `name: ${appToken}`
  );

  // API domain
  replaceText(path.join(appDir, "lib/config/api.dart"), "BASE_URL", domain);

  /* Package name */
  replaceText(
    path.join(appDir, "android/app/build.gradle"),
    'applicationId ".*"',
    `applicationId "${packageName}"`
  );

  /* 3️⃣ API URL */
  replaceText(path.join(appDir, "lib/main.dart"), "BASE_URL", domain);

  /* 4️⃣ Theme color */
  replaceText(path.join(appDir, "lib/main.dart"), "PRIMARY_COLOR", color);

  /* 5️⃣ Logo */
  copyLogoSafe(logo, appDir);

  /* 6️⃣ flutter_launcher_icons setup */
  const pubspecPath = path.join(appDir, "pubspec.yaml");
  if (
    !fs.readFileSync(pubspecPath, "utf8").includes("flutter_launcher_icons")
  ) {
    fs.appendFileSync(
      pubspecPath,
      `
flutter_launcher_icons:
  android: true
  ios: false
  image_path: "assets/images/logo.png"
`
    );
  }

  /* 7️⃣ Build */
  await runFlutter(["pub", "get"], appDir);
  await runFlutter(["pub", "run", "flutter_launcher_icons"], appDir);
  await runFlutter(["clean"], appDir);
  await runFlutter(["build", "apk", "--release"], appDir);

  /* 8️⃣ Copy APK to public */
  const apkSource = path.join(
    appDir,
    "build/app/outputs/flutter-apk/app-release.apk"
  );

  const apkName = `${token(domain)}.apk`;
  const publicDir = path.join(ROOT, "public/apks");

  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const apkDest = path.join(publicDir, apkName);
  fs.copyFileSync(apkSource, apkDest);

  console.log("✅ APK ready:", apkDest);

  return {
    apkPath: apkDest,
    apkUrl: `http://localhost:8001/apks/${apkName}`,
  };
}

export async function build_web() {
  console.log("🌐 Web build skipped");
}
