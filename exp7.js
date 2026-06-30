const express = require("express");
//const users = require("./MOCK_DATA (1).json");
const fs = require("fs");
const mongoose = require("mongoose");
const app = express();
const port = 8033;

//connection
mongoose
  .connect("mongodb://127.0.0.1:27017/appdemo1")
  .then(() => console.log("mongodb connected"))
  .catch((err) => console.log("mongo error", err));

//schema
const userSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  jobTitle: {
    type: String,
  },
  gender: {
    type: String,
  },
});

//model
const User = mongoose.model("user", userSchema);
//middleware 1
app.use(express.urlencoded({ extended: false }));

// app.use((req, res, next) => {
//   fs.appendFile(
//     "log1.txt",
//     `${Date.now()}:${req.ip} ${req.method}:${req.path}`,
//     (err, data) => {
//       next();
//     }
//   );
// });
app.use((req, res, next) => {
  console.log(" hello from  midddle ware 1");
  req.myusername = "nikhil";
  //return res.json({ msgs: "hello from middleware 1" });
  next();
});
//middleware 2
app.use((req, res, next) => {
  console.log("hello from middleware 2", req.myusername);
  //return res.end("Hey");
  next();
});

//get all

// app.get("/users", (req, res) => {
//   console.log("I am in get route", req.myusername);
//   return res.json(users);
// });
// //app.listen(port, () => console.log(`server started port ${port}`));

app.get("/users", async (req, res) => {
  const alldbusers = await User.find({});
  const html = `<ul>${alldbusers
    .map(
      (user) => `
        <li>${user.firstName}-${user.email}<li>`
    )
    .join("")}</ul>`;
  res.send(html);
});

// //getdata by id

// app.route("/api/users/:id").get((req, res) => {
//   const id = Number(req.params.id);
//   const user = users.find((user) => user.id === id);
//   return res.json(user);
// });

app.route("/api/users/:id").get(async (req, res) => {
  const user = await User.findById(req.params.id); //get id
  if (!user) return res.status(404).json({ error: "user not found" });
  return res.json(user);
});

//post
app.post("/api/users", async (req, res) => {
  const body = req.body;
  //   users.push({ ...body, id: users.length + 1 });
  //   fs.writeFile("./MOCK_DATA(1).json", JSON.stringify(users), (err, data) => {
  //     return res.json({ status: "success", id: users.length });
  //   });
  const result = await User.create({
    firstName: body.firstName,
    lastName: body.lastName,
    email: body.email,
    gender: body.gender,
    jobTitle: body.jobTitle,
  });
  console.log("result", result);
  return res.json(201).json({ msg: "success" });
});

//put
app.put("users/:id", (req, res) => {
  const USERID = parseInt(req.params.id);
  const { first_name, last_name, email, gender, ip_address } = req.body;
  const user = users.find((u) => u.id === USERID);
  if (user) {
    user.first_name = first_name;
    user.last_name = last_name;
    user.gender = gender;
    user.email = email;
    user.ip_address = ip_address;
    res.send(users);
  } else {
    res.status(404).send("user not found");
  }
});

//patch
app.patch("/users/:id", async (req, res) => {
  await User.findByIdAndUpdate(req.params.id, { lastName: "hello" });
  return res.json({ status: "success" });
  //   const USERID = parseInt(req.params.id);
  //   const { email, ip_address } = req.body;
  //   const user = users.find((u) => u.id === USERID);
  //   if (user) {
  //     user.first_name = first_name;
  //     user.last_name = last_name;
  //     user.gender = gender;
  //     user.email = email;
  //     user.ip_address = ip_address;
  //     res.send(users);
  //   } else {
  //     res.status(404).send("user not found");
  //   }
});

// delete user by ID
app.delete("/users/:id", async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  return res.json({ status: "success" });
});

app.listen(port, () => console.log(`server started at port ${port}`));
