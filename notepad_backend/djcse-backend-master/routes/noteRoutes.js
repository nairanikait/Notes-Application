const express = require("express");
const Note = require("../models/Note");

const router = express.Router();


// Create a new To-Do
router.post("/", async (req, res) => {
    try {
        // We expect req.body to have { title, content }
        const newNote = new Note(req.body); 
        await newNote.save();
        res.status(201).json(newNote);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 2. Get all Notes
router.get("/", async (req, res) => {
    try {
        // .sort({ createdAt: -1 }) shows newest notes first
        const notes = await Note.find().sort({ createdAt: -1 });
        res.json(notes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 3. Update a Note
router.put("/:id", async (req, res) => {
    try {
        const updatedNote = await Note.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } // Returns the modified document rather than the original
        );
        res.json(updatedNote);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// 4. Delete a Note (Crucial for a Notes app!)
router.delete("/:id", async (req, res) => {
    try {
        await Note.findByIdAndDelete(req.params.id);
        res.json({ message: "Note deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

module.exports = router;
