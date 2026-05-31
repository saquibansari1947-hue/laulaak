const UpcomingProgram = require('../models/UpcomingProgram');

const getPrograms = async (req, res) => {
  try {
    const programs = await UpcomingProgram.find().sort({ event_date: 1 });
    res.json(programs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const createProgram = async (req, res) => {
  try {
    const program = await UpcomingProgram.create(req.body);
    res.status(201).json(program);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const updateProgram = async (req, res) => {
  try {
    const program = await UpcomingProgram.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!program) return res.status(404).json({ message: 'Program not found' });
    res.json(program);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteProgram = async (req, res) => {
  try {
    const program = await UpcomingProgram.findByIdAndDelete(req.params.id);
    if (!program) return res.status(404).json({ message: 'Program not found' });
    res.json({ message: 'Program removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getPrograms, createProgram, updateProgram, deleteProgram };
