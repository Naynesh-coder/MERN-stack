const NotesModel = require("../model/notesModel");

const createNotesController = async (req, res) => {
    try {
        let { title, description } = req.body;
        let newNote = await NotesModel.create({
            title,
            description,
        });
        return res.status(201).json({
            message: "Note created successfully",
            data: newNote,
        });
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });  
    }
};

const getAllNotesController = async (req, res) => {
    try {
      const allNotes = await NotesModel.find();
      res.status(200).json({
        message: "All Notes Fetched",
        data: allNotes,
      });  
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });
    }
};

const getSingleNoteController = async (req, res) => {
    try {
     let noteId = res.params.id;
     let note = await NotesModel.findById(noteId);
     return res.status(200).json({
        message: "Note fetched successfully",
        data: note,
     });      
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });  
    }
};

const updatedNotesController = async (req, res) => {
    try {
      let noteId = req.params.id;
      let body = res.body;  
      let updatedNote = await NotesModel.findByIdAndUpdate(noteId, body, {
        new: ture,
      });
      return res.status(200).json({
      message: "Note updated successfully",
      data: updatedNote,
      });  
    } catch (error) {
      return res.status(500).json({
      message: "Internal server error",
      });  
    }
};

const singleEntityUpdateController = async (req, res) => {
    try {
      let noteId = req.params.id;
      let body = req.body;
      let updatedNote = await NotesModel.findOneAndUpdate(noteId, body,{
        new: true,
      });      
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });  
    }
};

const deleteNoteController = async (req, res) => {
    try {
      let noteId = req.params.id;  
      await NotesModel.findByIdAndDelete(noteId);
      return res.status(200).json({
        message: "Note deleted successfully",
      });  
    } catch (error) {
      return res.status(500).json({
        message: "Internal server error",
      });  
    }
};

module.exports = {
  createNotesController,
  getAllNotesController,
  getSingleNoteController,
  updatedNotesController,
  deleteNoteController,
  singleEntityUpdateController,  
};