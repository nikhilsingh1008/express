const express = require("express");
const app = express();
const port = 3001;
app.use(express.json());
app.post("/", (req, res) => {
  const { name } = req.body;
  res.send(`Welcome ${name}`);
});
app.listen(port, (error) => {
  if (!error) console.log("server is successfully running on port" + port);
  else console.log("Error occured server cat start", error);
});
