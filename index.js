const express = require("express");
const app = express();
const PORT = 5000
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello, Backend Server is running ");
});
app.listen(PORT, (err) => {
  if(err) return console.log(err)
  console.log(` Server is running on http://localhost:${PORT}`);
});


app.get("/users", (req,res)=>{
    res.send("hi there")
})



app.get("/login", (req,res)=>{
  res.send("Login koro")
})

app.get("/register", (req,res)=>{
  res.send("regisrer kora holo ekhon dekho")
})



app.post("/home", (req,res)=>{
  res.send("eta post method suru")
})

app.post("/about", (req,res)=>{
  res.send("abotu page diya test korlam")
}
)