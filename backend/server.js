const express = require("express");
const cors = require("cors");

const authMiddleWare = require("./middleware/authMiddleWare");
const authRouter = require("./routers/auth");

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.use("/auth", authRouter);

app.get("/profile", authMiddleWare, (req, res) => {
  res.json({
    message: "welcome",
    user: req.user,
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



