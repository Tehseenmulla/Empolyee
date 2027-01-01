const express = require("express");
const router = express.Router();
const {
  getAllEmployees,
  getEmployeeById,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");

// GET    /api/employees        -> Total Employees page (Employee Portal + Admin Portal dono)
// GET    /api/employees/:id    -> Single employee
// POST   /api/employees        -> Naya employee add
// PUT    /api/employees/:id    -> Employee update
// DELETE /api/employees/:id    -> Employee delete

router.get("/", getAllEmployees);
router.get("/:id", getEmployeeById);
router.post("/", createEmployee);
router.put("/:id", updateEmployee);
router.delete("/:id", deleteEmployee);

module.exports = router;
