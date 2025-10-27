// Employee App Backend - completed app.js

// Import dependencies
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const cors = require('cors');

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve frontend static files (DO NOT MODIFY dist folder)
app.use(express.static(path.join(__dirname + '/dist/Frontend')));

// -----------------------------------------------------------
// MongoDB Atlas Connection
// -----------------------------------------------------------
// Replace <username>, <password>, <cluster>, <dbname> with your own details
mongoose.connect(
  'mongodb+srv://sherin224514_db_user:w2bfr9lhk1F9dGSm@cluster0.ppewwao.mongodb.net/?appName=Cluster0',
)
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => console.log('❌ MongoDB connection error:', err));

// -----------------------------------------------------------
// Employee Schema and Model
// -----------------------------------------------------------
const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  location: String,
  position: String,
  salary: Number
});

const Employee = mongoose.model('Employee', employeeSchema);

// -----------------------------------------------------------
// API ROUTES
// -----------------------------------------------------------

// ✅ GET all employees
app.get('/api/employeelist', async (req, res) => {
  try {
    const employees = await Employee.find();
    res.json(employees);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving employees', error: err });
  }
});

// ✅ GET single employee by ID
app.get('/api/employeelist/:id', async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id);
    if (!emp) return res.status(404).json({ message: 'Employee not found' });
    res.json(emp);
  } catch (err) {
    res.status(500).json({ message: 'Error retrieving employee', error: err });
  }
});

// ✅ POST - Add new employee
app.post('/api/employeelist', async (req, res) => {
  try {
    const { name, location, position, salary } = req.body;
    const newEmp = new Employee({ name, location, position, salary });
    await newEmp.save();
    res.status(201).json(newEmp);
  } catch (err) {
    res.status(400).json({ message: 'Error adding employee', error: err });
  }
});

// ✅ PUT - Update employee by ID
app.put('/api/employeelist/:id', async (req, res) => {
  try {
    const updatedEmp = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updatedEmp) return res.status(404).json({ message: 'Employee not found' });
    res.json(updatedEmp);
  } catch (err) {
    res.status(400).json({ message: 'Error updating employee', error: err });
  }
});

// ✅ DELETE - Remove employee by ID
app.delete('/api/employeelist/:id', async (req, res) => {
  try {
    const deletedEmp = await Employee.findByIdAndDelete(req.params.id);
    if (!deletedEmp) return res.status(404).json({ message: 'Employee not found' });
    res.json({ message: 'Employee deleted successfully' });
  } catch (err) {
    res.status(400).json({ message: 'Error deleting employee', error: err });
  }
});

// -----------------------------------------------------------
// DO NOT DELETE: Connect frontend routes
// -----------------------------------------------------------
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'Frontend', 'index.html'));
});

// -----------------------------------------------------------
// Start Server
// -----------------------------------------------------------
app.listen(3000, () => {
  console.log('🚀 Server started on port 3000');
});
