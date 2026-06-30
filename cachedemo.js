const express = require("express");
const node_cache = require("node-cache");

//initialise cache
const cache = new node_cache({ stdTTL: 100, checkperiod: 120 });
const app = express();
const port = 4040;
app.get("/data", (req, res) => {
  const cachekey = "mydata";
  const cachedData = cache.get(cachekey);
  if (cachedData) {
    console.log("serving data from cache");
    return res.json(cachedData);
  } else {
    console.log("fetching from API/database");
    const freshData = fetchDataFromDB();
    cache.set(cachekey, freshData);
    return res.json(freshData);
  }
});
const fetchDataFromDB = () => {
  return { data: "Hello All , how are you, bye", timestamp: new Date() };
};
app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
