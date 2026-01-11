import express from "express";
const app = express();
const PORT = process.env.PORT || 3000;

app.get("/home", (req, res) => {
  res.send("This is home page");
});
app.get("/contactus", (req, res) => {
  res.send("This is contact us page");
});
app.get("/aboutus", (req, res) => {
  res.send("This is about us page");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});