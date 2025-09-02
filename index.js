require("dotenv").config();
const express = require("express");
const app = express();
const userRouter = require("./routes/userRoutes");
const adminRouter = require("./routes/adminRoutes");
const mongoose = require("mongoose");

//Conexão Mongo
mongoose.connect(process.env.MONGO_CONNECTION_URL) //Criar a conta no ATLAS e pegar a URL de lá depois
  .then(() => console.log(`MongoDB connected successfully`))
  .catch((err) => console.error('MongoDB connection error:', err));

//Midlleware para todas as rotas relacionadas a /user
app.use("/user", express.json(), userRouter);

app.use("/admin", express.json(), adminRouter);

app.listen(process.env.PORT, () =>{
    console.log(`Rodando na porta: ${process.env.PORT}`);
});