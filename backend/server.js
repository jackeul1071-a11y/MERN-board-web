require("dotenv").config();

// import  express  from 'express'
const express = require("express");
const mongoose = require("mongoose");
const msgBoardRoutes = require("./routes/msgBoard");
const userRoutes = require('./routes/user')

// express app
const app = express();

// middleware
app.use(express.json());
app.use((req, res, next) => {
  console.log(req.path, req.method);
  next();
});

//routes
//http://localhost:4000/api/msgBoard
app.use("/api/msgBoards", msgBoardRoutes);
app.use("/api/user", userRoutes);

// conect to db
mongoose
  .connect(process.env.MONG_URI)
  .then(() => {
    // listen for requests
    app.listen(process.env.POST, () => {
      console.log("Listening on port ", process.env.POST);
    });
  })
  .catch((err) => {
    console.log(err.message);
  });
