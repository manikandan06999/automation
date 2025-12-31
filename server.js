// import express from "express";
// import buildRoutes from "./routes/build.routes.js";

// const app = express();
// app.use(express.urlencoded({ extended: true, limit: "50mb" }));
// app.use(express.json({ limit: "50mb" }));


// app.use("/apks", express.static("public/apks"));

// app.use("/create-build", buildRoutes);

// const PORT = 8001;
// app.listen(PORT, () => {
//   console.log(`🚀 Build server running on port ${PORT}`);
// });


import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import buildRoutes from "./routes/build.routes.js";
import cors from "cors";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ extended: true }));

// 🔥 MUST MATCH appBuilder COPY PATH
app.use(
  "/apks",
  express.static(path.join(__dirname, "public", "apks"))
);

app.use("/create-build", buildRoutes);

app.listen(8001, () => {
  console.log("🚀 Server running at http://localhost:8001");
});



app.use(cors({
  origin: "http://localhost:3000",
}));
