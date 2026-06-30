const express = require("express");
const escapehtml = require("escape-html");
const app = express();
app.get("/", (req, res) => {
  const name = escapehtml(req.query.name || "nikhil");
  res.send(`<h1> Hello, ${name}</h1>`);
});
const port = 4000;
app.listen(port, () => {
  console.log(`app listening at : ${port}`);
});
