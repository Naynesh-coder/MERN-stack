const express = require("express");
const {
     createNotesController, 
     getAllNotesController, 
     getSingleNoteController, 
     updatedNotesController, 
     singleEntityUpdateController, 
     deleteNoteController 
    } = require("../controllers/notesController");

const router = express.Router();

router.post("/create", createNotesController);

router.get("/allNotes", getAllNotesController);

router.get("/:id", getSingleNoteController);

router.put("/:id", updatedNotesController);

router.patch("/:id/single", singleEntityUpdateController);

router.delete("/:id", deleteNoteController);

module.exports = router;