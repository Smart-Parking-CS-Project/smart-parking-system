const express = require("express");
const testRoutes = require("./routes/test");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

app.use("/api/test", testRoutes);

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
