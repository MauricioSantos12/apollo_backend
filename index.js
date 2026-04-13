const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const emailRouter = require("./routes/email");

app.use(cors());
app.use(express.json());

app.use("/api/email", emailRouter);

app.get("/", (req, res) => {
  res.json({ message: "Apolo backend is running!" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}, http://localhost:${PORT}`);
});
