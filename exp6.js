const express = require("express");
const users = require("./MOCK_DATA (1).json");
const fs = require("fs");
const { asyncWrapProviders } = require("async_hooks");
const status = require("statuses");
const app = express();
const port = 8033;

//middleware 1
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  fs.appendFile(
    "log1.txt",
    `${Date.now()}:${req.ip} ${req.method}:${req.path}`,
    (err, data) => {
      next();
    }
  );
});
app.use((req, res, next) => {
  console.log(" hello from  midddle ware 1");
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
app.get("/users", (req, res) => {
  console.log("I am in get route", req.myusername);
  return res.json(users);
});
//app.listen(port, () => console.log(`server started port ${port}`));

//getdata by id
app.route("/api/users/:id").get((req, res) => {
  const id = Number(req.params.id);
  const user = users.find((user) => user.id === id);
  return res.json(user);
});

//post
app.post("/api/users", (req, res) => {
  const body = req.body;
  users.push({ ...body, id: users.length + 1 });
  fs.writeFile("./MOCK_DATA(1).json", JSON.stringify(users), (err, data) => {
    return res.json({ status: "success", id: users.length });
  });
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
app.patch("users/:id", (req, res) => {
  const USERID = parseInt(req.params.id);
  const { email, ip_address } = req.body;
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

// delete user by ID
app.delete("/api/users/:id", (req, res) => {
  const USERID = parseInt(req.params.id);
  const index = users.findIndex((u) => u.id === USERID);

  if (index !== -1) {
    users.splice(index, 1);
    fs.writeFile("./MOCK_DATA (1).json", JSON.stringify(users), (err) => {
      if (err) {
        return res
          .status(500)
          .json({ status: "error", message: "Failed to update file" });
      }
      return res.json({ status: "success", message: `User ${USERID} deleted` });
    });
  } else {
    res.status(404).json({ status: "error", message: "User not found" });
  }
});

app.listen(port, () => console.log(`server started at port ${port}`));
