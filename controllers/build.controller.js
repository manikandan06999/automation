import path from "path";
import { addTaskToFileQueue } from "../utils/fileQueue.js";
import { build_app, build_web } from "../services/appBuilder.js";
import { token } from "../services/utils.services.js";
import { BUILD_MAP } from "../configs/buildMap.js";
import { fileURLToPath } from "url";
import { sendApkMail } from "../services/email.service.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const createBuildController = async (req, res) => {
  try {
    const {
      taskId,
      name,
      apptype,
      domain,
      //   logo,
      color,
      email,
      appCode, // 👈 OPTIONAL CUSTOM CODE
    } = req.body;
    const logo = req.file?.path;


    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Logo image is required",
      });
    }

    if (!taskId || !name || !apptype || !domain || !color || !email) {
      return res.status(400).json({
        success: false,
        message: "Missing required fields",
      });
    }

    const type = apptype.toLowerCase();
    const buildList = BUILD_MAP[type];

    if (!buildList) {
      return res.status(400).json({
        success: false,
        message: `Unsupported app type: ${type}`,
      });
    }

    // Save task
    const taskFilePath = path.join(
      __dirname,
      "../../temp_tasks",
      `${taskId}.json`
    );
    await addTaskToFileQueue(taskFilePath, req.body);

    // 🔥 BUILD LOOP
    for (const item of buildList) {
      const appToken = item.suffix
        ? token(domain) + item.suffix
        : token(domain);

      const apkPath = await build_app(
        item.project,
        item.package,
        name,
        type,
        domain,
        color,
        appToken,
        logo,
        item.isMain || false,
        item.isMain ? email : null
      );

      if (item.isMain && email) {
        try {
          await sendApkMail(email, name);
          console.log(`📧 APK link sent to ${email}`);
        } catch (err) {
          console.error(`❌ Mail failed for ${email}`, err);
        }
      }
    }

    res.json({
      success: true,
      taskId,
      apptype: type,
      message: "Build triggered successfully",
    });
  } catch (err) {
    console.error("Build error:", err);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
};
