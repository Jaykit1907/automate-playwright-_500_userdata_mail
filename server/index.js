const express = require("express");
const Dowork = require("./automation");
const cors = require("cors");
const readData = require("./readExcel");
const sentMail = require("./mail");


const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("this is home page");
});

app.post("/postdata", (req, res) => {
    console.log(req.body);
    console.log("-------------------------");

    res.json({
        msg: "received..."
    })
})

app.get("/send", async (req, res) => {
    console.log("automation start");
    await readData();
    console.log("automation end...");
    await sentMail();



    res.send("running");
})

app.listen(5000, () => {
    console.log("server running on port 5000");
})