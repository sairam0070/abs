const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  let transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: "sairamponnala7@gmail.com",
      pass: ""
    }
  });

  await transporter.sendMail({
    from: email,
    to: "yourgmail@gmail.com",
    subject: "New Contact",
    text: message
  });

  res.send("Email Sent");
});

app.listen(5000, () => console.log("Server running on port 5000"));