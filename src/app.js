const express = require("express");
const noteModel = require("./models/note.model");

const app = express();

// Middleware to parse JSON body
app.use(express.json());

/*
========================
CREATE NOTE (POST)
========================
- creating new note
- req.body sending titel & diss
*/
app.post("/note", async (req, res) => {
  const { titel, diss } = req.body;

  const note = await noteModel.create({
    titel,
    diss,
  });

  res.status(201).json({
    msg: "note created suff",
    note,
  });
});

/*
========================
GET ALL NOTES (GET)
========================
- fetching all data from database
*/
app.get("/note", async (req, res) => {
  const note = await noteModel.find();

  res.status(200).json({
    msg: "all notes fetched",
    note,
  });
});

/*
========================
DELETE NOTE (DELETE)
========================
- deleting note on the basis of id
- req.params.id from id will get
*/
app.delete("/note/:id", async (req, res) => {
  const deleteNote = await noteModel.findByIdAndDelete({
    _id: req.params.id,
  });

  res.status(200).json({
    msg: "note deleted suff",
  });
});

/*
========================
UPDATE NOTE (PATCH)
========================
- Partial update (sirf titel update )
*/
app.patch("/note/:id", async (req, res) => {
  const updateNote = await noteModel.findByIdAndUpdate(req.params.id, {
    titel: req.body.titel,
  });

  res.status(200).json({
    msg: "note titel updated suff",
  });
});

/*
========================
FULL UPDATE (PUT)
========================
- full note update
- req.body sending complete note
*/
app.put("/note/:id", async (req, res) => {
  const updateFullNote = await noteModel.findByIdAndUpdate(
    req.params.id,
    req.body,
  );

  res.status(200).json({
    msg: "full note updated",
  });
});

module.exports = app;
