const express = require("express");
const dotenv = require("dotenv");
const jwt = require("jsonwebtoken");
const app = express();

dotenv.config();
let port = process.env.port || 8082;
app.listen(port, () => {
  console.log(`server is up and running at ${port}`);
});
//generating jwt token
app.post("/user/generateToken", (req, res) => {
  let jwtsecretkey = process.env.JWT_SECRET_KEY;
  let data = { time: Date(), userId: 12 };
  const token = jwt.sign(data, jwtsecretkey);
  res.send(token);
});
//verify jwt
app.get("/user/validateToken", (req, res) => {
  let tokenheaderkey = process.env.TOKEN_HEADER_KEY;
  let jwtsecretkey = process.env.JWT_SECRET_KEY;
  try {
    const token = req.header(tokenheaderkey);
    const verified = jwt.verify(token, jwtsecretkey);
    if (verified) {
      return res.send("successfully verified");
    } else {
      return res.status(401).send(error);
    }
  } catch (error) {
    return res.status(401).send(error);
  }
});
