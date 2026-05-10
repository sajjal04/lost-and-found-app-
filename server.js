const express = require("express");
require("./config/db"); 

const app = express();
app.use(express.json());
app.use("/uploads", express.static("uploads"));

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/items", require("./routes/itemRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
