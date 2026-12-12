// 1. Load environment variables FIRST
require("dotenv").config({
  path: require("path").resolve(__dirname, ".env"),
});

const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");
// 2. Import middleware and routes
const errorHandler = require("./middelware/errorHandler");
const AdminRouter = require("./routes/adminRoutes");

const app = express();
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:5175",
      "https://daud-khan-portfolio.vercel.app",
      "https://daud-khan-portfolio-5tny1l6vq-nnmm73167-langs-projects.vercel.app",
    ],
    credentials: true,
  }),
);
// 3. Global middleware
app.use(express.json());
app.use(cookieParser());

// 4. Routes
app.use("/api", AdminRouter);

// 5. Error handler (always after routes)
app.use(errorHandler);

// 6. Database connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected...");

    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err);
  });
