const express = require('express');
const cors = require('cors');
const NotesModel = require('./models/notes.model');
const connectDB = require('./config/db');
const createNotesController = require('./controllers/notes.controller');
const notesRoute = require("./routes/notes.router");

const app = express();
app.use(
    cors({
      origin: "http://localhost:5173", 
    }),
);


connectDB();

app.use(express.json());


app.get("/", (req, res) =>{
    res.send("I am live");
});

app.use("/notes", notesRoute);


module.exports = app;