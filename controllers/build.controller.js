
// import path from "path";
// import { addTaskToFileQueue } from "../utils/fileQueue.js";
// import { build_app, build_web } from "../services/appBuilder.js";
// import { token } from "../services/utils.services.js";
// import { BUILD_MAP } from "../configs/buildMap.js";
// import { fileURLToPath } from "url";
// import { sendApkMail } from "../services/email.service.js";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// export const createBuildController = async (req, res) => {
//   try {
//     /* ---------------- READ INPUT ---------------- */
//     const {
//       taskId,
//       name,
//       apptype,
//       domain,
//       color,
//       email,
//       appCode, // optional
//     } = req.body;

//     const logo = req.file?.path;

//     /* ---------------- VALIDATION ---------------- */

//     if (!logo) {
//       return res.status(400).json({
//         success: false,
//         message: "Logo image is required",
//       });
//     }

//     if (!taskId || !name || !apptype || !domain || !color || !email) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields",
//       });
//     }

//     const type = apptype.toLowerCase();
//     const buildList = BUILD_MAP[type];

//     if (!buildList) {
//       return res.status(400).json({
//         success: false,
//         message: `Unsupported app type: ${type}`,
//       });
//     }

//     /* ---------------- SAVE TASK (QUEUE) ---------------- */

//     const taskFilePath = path.join(
//       __dirname,
//       "../../temp_tasks",
//       `${taskId}.json`
//     );

//     await addTaskToFileQueue(taskFilePath, req.body);

//     /* ---------------- BUILD LOOP ---------------- */

//     for (const item of buildList) {
//       const appToken = item.suffix
//         ? token(domain) + item.suffix
//         : token(domain);

//       // 🔥 BUILD APP
//       const buildResult = await build_app(
//         item.project,
//         item.package,
//         name,
//         type,
//         domain,
//         color,
//         appToken,
//         logo,
//         item.isMain || false,
//         item.isMain ? email : null
//       );

//       // DEBUG (keep until stable)
//       console.log("✅ Build Result:", buildResult);

//       /* ---------------- SEND EMAIL (MAIN APP ONLY) ---------------- */
//       if (item.isMain && email) {
//         try {
//           await sendApkMail(email, name, buildResult.apkUrl);
//           console.log(`📧 APK link sent to ${email}`);
//         } catch (err) {
//           console.error(`❌ Mail failed for ${email}`, err.message);
//         }
//       }
//     }

//     /* ---------------- RESPONSE ---------------- */

//     return res.json({
//       success: true,
//       taskId,
//       apptype: type,
//       message: "Build triggered successfully",
//     });

//   } catch (err) {
//     console.error("❌ Build error:", err);

//     return res.status(500).json({
//       success: false,
//       error: err.message,
//     });
//   }
// };


// import path from "path";
// import { addTaskToFileQueue } from "../utils/fileQueue.js";
// import { build_app, build_web } from "../services/appBuilder.js";
// import { token } from "../services/utils.services.js";
// import { BUILD_MAP } from "../configs/buildMap.js";
// import { fileURLToPath } from "url";
// import { sendApkMail } from "../services/email.service.js";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);

// export const createBuildController = async (req, res) => {
//   try {
//     /* ---------------- READ INPUT ---------------- */
//     const {
//       taskId,
//       name,
//       apptype,
//       domain,
//       //   logo,
//       color,
//       email,
//       appCode, // optional
//     } = req.body;

//     const logo = req.file?.path;

//     /* ---------------- VALIDATION ---------------- */

//     if (!logo) {
//       return res.status(400).json({
//         success: false,
//         message: "Logo image is required",
//       });
//     }

//     if (!taskId || !name || !apptype || !domain || !color || !email) {
//       return res.status(400).json({
//         success: false,
//         message: "Missing required fields",
//       });
//     }

//     const type = apptype.toLowerCase();
//     const buildList = BUILD_MAP[type];

//     if (!buildList) {
//       return res.status(400).json({
//         success: false,
//         message: `Unsupported app type: ${type}`,
//       });
//     }
// // 🔥 Filter by subType ONLY if provided
//     let finalBuildList = buildList;

//     if (subType) {
//       finalBuildList = buildList.filter(
//         (item) => item.key === subType.toLowerCase()
//       );

//       if (!finalBuildList.length) {
//         return res.status(400).json({ error: "Invalid sub type" });
//       }
//     }
//     /* ---------------- SAVE TASK ---------------- */

//     const taskFilePath = path.join(
//       __dirname,
//       "../../temp_tasks",
//       `${taskId}.json`
//     );

//     await addTaskToFileQueue(taskFilePath, req.body);

//     /* ---------------- BUILD LOOP ---------------- */

//     const apkResults = []; // 🔥 collect ALL APKs

//     for (const item of buildList) {
//       const appToken = item.suffix
//         ? token(domain) + item.suffix
//         : token(domain);

//       const buildResult = await build_app(
//         item.project,
//         item.package,
//         name,
//         type,
//         domain,
//         color,
//         appToken,
//         logo,
//         item.isMain || false
//       );

//       // detect role
//       let role = "user";
//       if (item.suffix === "res") role = "store";
//       if (item.suffix === "del") role = "delivery";

//       apkResults.push({
//         project: item.project,
//         role,
//         apkUrl: buildResult.apkUrl,
//       });

//       console.log(`✅ ${item.project} APK ready`);
//     }

//     /* ---------------- SEND EMAIL (ALL APKs) ---------------- */

//     try {
//       await sendApkMail(email, name, apkResults);
//       console.log(`📧 APK links sent to ${email}`);
//     } catch (err) {
//       console.error(`❌ Mail failed for ${email}`, err.message);
//     }

//     /* ---------------- RESPONSE ---------------- */

//     return res.json({
//       success: true,
//       taskId,
//       apptype: type,
//       message: "Build completed successfully",
//       apks: apkResults, // 👈 frontend can show links too
//     });

//   } catch (err) {
//     console.error("❌ Build error:", err);

//     return res.status(500).json({
//       success: false,
//       error: err.message,
//     });
//   }
// };


import path from "path";
import { addTaskToFileQueue } from "../utils/fileQueue.js";
import { build_app } from "../services/appBuilder.js";
import { token } from "../services/utils.services.js";
import { BUILD_MAP } from "../configs/buildMap.js";
import { fileURLToPath } from "url";
import { sendApkMail } from "../services/email.service.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createBuildController = async (req, res) => {
  try {
    /* ---------------- READ INPUT ---------------- */
    const {
      name,
      apptype,
      domain,
      color,
      email,
      subType, // ✅ FIX: read subType
    } = req.body;

    const logo = req.file?.path;

    /* ---------------- VALIDATION ---------------- */

    if (!logo) {
      return res.status(400).json({ error: "Logo is required" });
    }

    if (!name || !apptype || !domain || !color || !email) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    const type = apptype.toLowerCase();
    const buildList = BUILD_MAP[type];

    if (!buildList) {
      return res.status(400).json({ error: `Invalid app type: ${type}` });
    }

    /* ---------------- FILTER BY SUB TYPE ---------------- */

    let finalBuildList = buildList;

    if (subType) {
      finalBuildList = buildList.filter((item) => {
        if (subType === "martuser") return item.isMain;
        if (subType === "martstore") return item.suffix === "res";
        if (subType === "martdelivery") return item.suffix === "del";
        return false;
      });

      if (!finalBuildList.length) {
        return res.status(400).json({ error: "Invalid sub app selected" });
      }
    }

    /* ---------------- BUILD LOOP ---------------- */

    const apkResults = [];

  //   for (const item of finalBuildList) {
  //     const appToken = item.suffix
  //       ? token(domain) + item.suffix
  //       : token(domain);

  //     console.log(`🚀 Building ${item.project}`);

  //     const result = await build_app(
  //       item.project,
  //       item.package,
  //       name,
  //       type,
  //       domain,
  //       color,
  //       appToken,
  //       logo,
  //       item.isMain || false
  //     );

  //     apkResults.push({
  //       project: item.project,
  //       apkUrl: result.apkUrl,
  //     });
  //   }

  //   /* ---------------- EMAIL ---------------- */

  //   await sendApkMail(email, name, apkResults);

  //   /* ---------------- RESPONSE ---------------- */

  //   return res.json({
  //     success: true,
  //     apptype: type,
  //     apks: apkResults,
  //   });

  // } catch (err) {
  //   console.error("❌ Build error:", err);
  //   return res.status(500).json({ error: err.message });
  // }
  setImmediate(async () => {
  try {
    const apkResults = [];

    for (const item of finalBuildList) {
      const appToken = item.suffix
        ? token(domain) + item.suffix
        : token(domain);

      const result = await build_app(
        item.project,
        item.package,
        name,
        type,
        domain,
        color,
        appToken,
        logo,
        item.isMain || false
      );

      apkResults.push({
        project: item.project,
        apkUrl: result.apkUrl,
      });
    }

    await sendApkMail(email, name, apkResults);
    console.log("✅ Build + Email done");

  } catch (err) {
    console.error("❌ Background build failed:", err);
  }
});

// 🔥 respond immediately
return res.json({
  success: true,
  message: "Build started. APK will be sent to your email.",
});

  } catch (err) {
    console.error("❌ Build error:", err);
    return res.status(500).json({ error: err.message });
  } 
};


