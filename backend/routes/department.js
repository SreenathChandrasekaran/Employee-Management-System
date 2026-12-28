import express from "express";
import db from "../config/db.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();



/**
 * @swagger
 * tags:
 *   name: Departments
 *   description: Department management
 */

/**
 * @swagger
 * /api/departments:
 *   get:
 *     summary: Get all departments
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of departments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   name:
 *                     type: string
 *                     example: HR
 *             example:
 *               - id: 1
 *                 name: HR
 *               - id: 2
 *                 name: Engineering
 */


/**
 * @swagger
 * /api/departments/with-employees:
 *   get:
 *     summary: Get departments with employees
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of employees under each department
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                     example: 1
 *                   name:
 *                     type: string
 *                     example: HR
 *                   employees:
 *                     type: string
 *                     example: John, Alice, Robert
 *             example:
 *               - id: 1
 *                 name: HR
 *                 employees: John, Alice
 *               - id: 2
 *                 name: Engineering
 *                 employees: Mike, Sara
 */

/**
 * @swagger
 * /api/departments:
 *   post:
 *     summary: Add a new department
 *     description: Create a new department. 
 *     tags: [Departments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Finance
 *     responses:
 *       201:
 *         description: Department added successfully
 *         content:
 *           application/json:
 *             example:
 *               message: Department added successfully
 *       400:
 *         description: Department name missing
 *         content:
 *           application/json:
 *             example:
 *               message: Department name is required
 *       409:
 *         description: Department already exists
 *         content:
 *           application/json:
 *             example:
 *               message: Department already exists
 *       401:
 *         description: Unauthorized access
 *       500:
 *         description: Server error
 */





router.get("/", auth, async (req, res) => {
  const [rows] = await db.query("SELECT * FROM departments");
  res.json(rows);
});

router.post("/", auth, async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "Department name is required" });
    }

    
    const [[existingDept]] = await db.query(
      "SELECT id FROM departments WHERE name = ?",
      [name]
    );

    if (existingDept) {
      return res.status(409).json({
        message: "Department already exists"
      });
    }

    
    await db.query(
      "INSERT INTO departments (name) VALUES (?)",
      [name]
    );

    res.status(201).json({
      message: "Department added successfully"
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});



router.get("/with-employees", auth, async (req, res) => {
  try{
  const [rows] = await db.query(
    `SELECT 
      d.id,
      d.name,
      GROUP_CONCAT(e.name) AS employees
     FROM departments d
     LEFT JOIN employee_departments ed ON d.id = ed.department_id
     LEFT JOIN employees e ON e.id = ed.employee_id and e.hr_id = ?
     GROUP BY d.id`,
    [req.hrId]
  );

  const deptlist = rows.map((d) => ({
      ...d,
      employees: d.employees || "", 
    }));

  res.json(deptlist);
  } catch(err){
    console.log(err)
    res.status(500).json({message:"Server error"})
  }


});


export default router;
