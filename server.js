import express from "express";
import buildRoutes from "./routes/build.routes.js";

const app = express();
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.json({ limit: "50mb" }));


app.use("/apks", express.static("public/apks"));

app.use("/create-build", buildRoutes);

const PORT = 8001;
app.listen(PORT, () => {
  console.log(`🚀 Build server running on port ${PORT}`);
});
