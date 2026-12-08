import e from "express";

const app = e();

app.get("/", (req, res) => {
  return res.json({ msg: `I M Server's Home` });
});


app.get("/health", (req, res) => {
  return res.json({ msg: `Healthy Server` });
} )


app.listen(5000, ()=>{
    console.log(`Server is running `)
})
