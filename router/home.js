const express = require("express")
const router = express.Router()


router.get("/", (req, res) => {
  res.render("index"); 
});

router.get("/registers", (req, res) => {
  res.render("registers",{values:""});
});

router.post("/registers", (req, res) => {
//   res.send(`Registered user: ${req.body.username}`);
if(req.body.username==="sahil" && req.body.email=== "sahil123@gmail.com" && req.body.password==="123"){
    res.render("registers",{values:"register successfully"})
}else(res.render("registers",{values:"register failed"}))
});

router.get("/login", (req, res) => {
  res.render("login",{value:""});
});

router.post("/login", (req, res) => {
  if(req.body.username==="safwan" && req.body.password==="123"){

    res.render("login",{value:"loging successfully"});
  }else(res.render("login",{value:"login failed"}));


});
module.exports = router;
