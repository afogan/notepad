// TODO: this file :)
import express from "express";
const router = express.Router();
export default router;

import { getNotes, addNote, getNoteById } from "#db/notes";

router.get("/", (req, res) => {
  const notes = getNotes();
  res.send(notes);
});

router.post("/", (req, res) => {
  if (!req.body) return res.status(400).send("Request must have a body.");

  const { text } = req.body;
  if (!text) return res.status(400).send("New note must have text.");

  const note = addNote(text);
  res.status(201).send(note);
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const note = getNoteById(+id);

  if (!note) return res.status(404).send("Note not found.");

  res.send(note);
});