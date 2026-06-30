const express = require("express");
const app = express();
//defone a route
app.get("/hello", (req, res) => {
  res.set("content-Type", "text/html");
  res.status(200).send("<h1>welcome to express js session</h1>");
});
//start the server
app.listen(3000, () => {
  console.log("server runing on http://localhost:3000");
});
