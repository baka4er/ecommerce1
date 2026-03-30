import express from "express";
import path from "path";
import ENV from "./config/env.js";

const app = express();
const __dirname = path.resolve()

// basic root route so "/" works in development
app.get("/", (req, res) => {
  res.send("API is running");
});

app.get("/api/health", (req, res) => {
    res.status(200).json({ message: "Success" });
});

// make our app ready for Deployment 

if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../admin/dist")));

  // final handler: serve frontend for any non-API route in production
  app.use((req, res) => {
    res.sendFile(path.join(__dirname, "../admin/dist/index.html"));
  });
}
app.listen(ENV.PORT, () => console.log("Server is up and running"));