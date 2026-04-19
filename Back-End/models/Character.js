// Model schema for creating a character sheet in the database.
const { mongoose } = require("mongoose")

const Character = new mongoose.Schema(
    {
        id : { type: String, required: true },
        name: { type: String, required: true },
        class: { type: String, required: true },
        campName: { type: String, required: true },
        health: { type: Number, required: true },
        strength: { type: Number, required: true },
        dexterity: { type: Number, required: true },
        constitution: { type: Number, required: true },
        intelligence: { type: Number, required: true },
        wisdom: { type: Number, required: true },
        charisma: { type: Number, required: true },
        armor: { type: Number, required: true },
        initiative: { type: Number, required: true },
        inventory: { type: [String], required: false },
        abilities: { type: [String], required: false },
        weapons: { type: [String], required: false },
        level: { type: Number, required: false },
    },
    { timestamps: true }
)

module.exports = mongoose.model("Character", Character)