const url = require("url");
const parsedUrl = url.parse("http://localhost:3000/?name=Nikhil&age=21", true);
console.log(parsedUrl.query.name);
console.log(parsedUrl.query.age);
