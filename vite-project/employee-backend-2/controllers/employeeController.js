const Employee = require("../models/Employee");

// GET /api/employees  -> Sab employees ki list (Total Employees page ke liye)
// Yahi API Employee Portal aur Admin Portal dono use karenge, isliye data
// dono jagah automatically sync rahega (kyunki dono ek hi database se aa rahe hain).
exports.getAllEmployees = async (req, res) => {
  try {
    const employees = await Employee.find().sort({ createdAt: -1 });
    res.status(200).json({
      success: true,
      count: employees.length,
      data: employees,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET /api/employees/:id -> Ek single employee ki detail
exports.getEmployeeById = async (req, res) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res
        .status(404)
        .json({ success: false, message: "Employee nahi mila" });
    }
    res.status(200).json({ success: true, data: employee });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// POST /api/employees -> Naya employee add karna
exports.createEmployee = async (req, res) => {
  try {
    const employee = await Employee.create(req.body);
    res.status(201).json({ success: true, data: employee });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// PUT /api/employees/:id -> Employee ki detail update karna
exports.updateEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!employee) {
      return res
        .status(404)
        .json({ success: false, message: "Employee nahi mila" });
    }
    res.status(200).json({ success: true, data: employee });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// DELETE /api/employees/:id -> Employee delete karna
exports.deleteEmployee = async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res
        .status(404)
        .json({ success: false, message: "Employee nahi mila" });
    }
    res.status(200).json({ success: true, message: "Employee delete ho gaya" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
