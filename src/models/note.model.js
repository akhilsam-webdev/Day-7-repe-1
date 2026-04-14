const { default: mongoose } = require("mongoose");


const noteSchema = new mongoose.Schema({
    titel:String,
    diss:String,
})

const noteModel = mongoose.model("notes-1",noteSchema)

module.exports = noteModel