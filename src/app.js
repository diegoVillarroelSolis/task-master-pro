const express = require("express");
const cors = require("cors");

const rootRoutes = require("./routes/root.routes");
const taskRoutes = require("./routes/task.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", rootRoutes);
app.use("/tasks", taskRoutes);

app.use((req, res) => {
  return res.status(404).json({
    success: false,
    message: "Route not found",
    errors: null,
  });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      message: "Invalid JSON payload",
      errors: null,
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error",
    errors: null,
  });
});

module.exports = app;
