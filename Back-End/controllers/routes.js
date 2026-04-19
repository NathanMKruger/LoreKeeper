const router = require("express").Router()
const Character = require("../models/Character")

// Route for creating a new character sheet in the database.
router.post("/characters", async (req, res) => {
    try {
        const newCharacter = new Character(req.body)
        await newCharacter.save()

        res.status(201).json({
            message: "Character created successfully",
            newCharacter
        })
    } catch (error) {
        res.status(500).json({
            message: "Error creating character",
            error: error.message
        })
    }
})

// Route for retrieving all character sheets from the database.
router.get("/characters", async (req, res) => {
    try {
        const findAll = await Character.find({})
        if (findAll.length === 0) {
            throw new Error("No characters found in the database.")
        }
        res.status(200).json({findAll})
    } catch (error) {
        res.status(500).json({
            message: "Error retrieving characters",
            error: error.message
        })
    }
})

// Route for updating a character sheet in the database by ID.
router.put("/characters/:id", async (req, res) => {
    try {
        const { id: _id } = req.params
        const newCharacter = req.body

        const updatedCharacter = await Character.updatedCharacter({ _id }, { $set: newCharacter })
        if (updatedCharacter.matchedCount === 0) {
            throw new Error("No character found with the provided ID.")
        }
        res.status(200).json({
            message: "Character updated successfully",
            updatedCharacter
        })
    } catch (error) {
        res.status(500).json({
            message: "Error updating character",
            error: error.message
        })
    }
})

// Exmport router to be used in app.js
module.exports = router