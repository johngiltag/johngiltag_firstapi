const Student = require('../models/studentModel');

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.getAll();
        res.json(students);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.getById(req.params.id);
        if (!student) return res.status(404).json({ message: "Not found" });
        res.json(student);
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.addStudent = async (req, res) => {
    try {
        const id = await Student.create(req.body);
        res.status(201).json({ id, message: "Student added" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateStudent = async (req, res) => {
    try {
        await Student.update(req.params.id, req.body);
        res.json({ message: "Student updated" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.updateStatus = async (req, res) => {
    try {
        await Student.updateStatus(req.params.id, req.body.status);
        res.json({ message: "Status updated" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};

exports.deleteStudent = async (req, res) => {
    try {
        await Student.delete(req.params.id);
        res.json({ message: "Student deleted" });
    } catch (err) { res.status(500).json({ error: err.message }); }
};