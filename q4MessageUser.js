const users = ["A", "B", "C", null];
async function greet(user) {
  if (user) {
    console.log(` ${user}  good evening`);
  } else {
    console.log("user missing");
  }
  await new Promise((resolve) => setTimeout(resolve, 3000));
}
async function greetAll() {
  for (const user of users) {
    await greet(user);
  }
}
greetAll();
