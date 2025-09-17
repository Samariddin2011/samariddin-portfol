import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import nodemailer from "nodemailer";


const app = express();
app.use(cors());
app.use(bodyParser.json());
// app.use(bodyParser.urlencoded({ extended: true}))


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "asamariddin0409@gmail.com", 
    pass: "msew qzjf ikzd kluc", 
  },
});

// const db = [];

// app.post("/newTodo", (req, res,) =>{
//       const newToDo = {
//         id: Date.now(),
//         text: req.body.text,
//       };
//       db.push(newToDo);
//       res.json(newToDo);
// })

// app.get("/getAllData", (req,res) => {
//   res.json(db);
// })

app.post("/send", (req, res) => {
  const { name, email, message } = req.body;

  const mailOptions = {
    from: email,
    to: "asamariddin0409@gmail.com", 
    subject: "📩 Yangi kontakt formasi xabari",
    text: `Ism: ${name}\nEmail: ${email}\nXabar: ${message}`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error("❌ Email yuborishda xato:", error);
      return res.status(500).json({ message: "❌ Xatolik yuz berdi, email yuborilmadi" });
    }
    res.json({ message: "✅ Xabar emailga yuborildi!" });
  });
});

const PORT = 5000; 
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
