const express = require('express');
const {
    createNotesController,
    getAllNotesController,
    getSingleNoteController,
    updatedNotesController,
    deleteNoteController,
    singleEntityUpdateController,
 } = require('../controllers/notes.controller');


const router = express.Router();
//   CREATE
router.post("/create", createNotesController);
    // READ
router.get("/allNotes", getAllNotesController);
//    READ ONE
router.get("/:id", getSingleNoteController);
    //  UPDATE
router.put("/:id", updatedNotesController);
    // DELETE
router.delete("/:id", deleteNoteController);
    // PATCH
router.patch("/:id/single", singleEntityUpdateController);

module.exports = router;

