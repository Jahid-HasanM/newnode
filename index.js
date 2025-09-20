const express = require("express");
const app = express();
const PORT = 5000
app.use(express.json());
app.get("/", (req, res) => {
  res.send("Hello, Backend Server is running ");
});
app.listen(PORT, () => {
  console.log(` Server is running on http://localhost:${PORT}`);
});


app.get("/users", (req,res)=>{
    res.send("hi there")
})