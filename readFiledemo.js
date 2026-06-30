const express = require("express");
const fs = require("fs");
const app = express();
const zlib = require("zlib");
const port = 7070;

const status = require("express-status-monitor");
app.use(status());
fs.createReadStream("./demo.txt").pipe(
  zlib.createGzip().pipe(fs.createWriteStream("./demo.zip"))
);
app.get("/", (req, res) => {
  const stream = fs.createReadStream("./demo.txt", "utf-8");
  stream.on("data", (chunk) => res.write(chunk));
  stream.on("end", () => res.end());
  fs.readFile("./demo.txt", (err, data) => {
    if (err) {
      res.status(500).send("error reading file");
    } else {
      res.end(data);
    }
  });
});
app.listen(port, () => {
  console.log(`server started at ${port}`);
});
