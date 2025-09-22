const express = require("express");
const path = require("path");
const userRouter = require("./router/home.js");  


const app = express();
const port = 3011;
app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/users", userRouter);








app.set("view engine", "ejs");
app.use(express.static(path.join(__dirname, "public")));

// if(){

// }




app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
