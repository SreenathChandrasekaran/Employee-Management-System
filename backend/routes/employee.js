import express from "express";
import db from "../config/db.js";
import auth from "../middleware/authMiddleware.js";

const router = express.Router();



/**
 * @swagger
 * tags:
 *   name: Employees
 *   description: Employee management
 */

/**
 * @swagger
 * /api/employees:
 *   post:
 *     summary: Add new employee
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, age, address,salary, departments]
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               age:
 *                 type: integer
 *               address:
 *                 type: string
 *               salary:
 *                 type: integer
 *               departments:
 *                 type: array
 *                 items:
 *                   type: integer
 *     responses:
 *       200:
 *         description: Employee added successfully
 *         content:
 *           application/json:
 *             example:
 *               message: Employee added
 */

/**
 * @swagger
 * /api/employees/empdata:
 *   get:
 *     summary: Get all employees with department names
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Employee list with departments
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/EmployeeWithDeptNames'
 */

/**
 * @swagger
 * /api/employees/{id}:
 *   put:
 *     summary: Update employee details
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: Employee ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - age
 *               - address
 *               - salary
 *               - departments
 *             properties:
 *               name:
 *                 type: string
 *                 example: Sreenath
 *               email:
 *                 type: string
 *                 example: sreenath@gmail.com
 *               age:
 *                 type: integer
 *                 example: 26
 *               address:
 *                 type: string
 *                 example: Kochi
 *               departments:
 *                 type: array
 *                 items:
 *                   type: integer
 *                 example: [1, 3]
 *     responses:
 *       200:
 *         description: Employee updated successfully
 *         content:
 *           application/json:
 *             example:
 *               message: Employee updated successfully
 *       404:
 *         description: Employee not found
 *       500:
 *         description: Server error
 */


/**
 * @swagger
 * /api/employees/{id}:
 *   delete:
 *     summary: Delete employee
 *     tags: [Employees]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Employee deleted
 *         content:
 *           application/json:
 *             example:
 *               message: Employee deleted successfully
 *       404:
 *         description: Employee not found
 *         content:
 *           application/json:
 *             example:
 *               message: Employee not found
 *       500:
 *         description: Server error
 *         content:
 *           application/json:
 *              example:
 *                message: Internal server error
 *        
 */




router.post("/", auth, async (req, res) => {
  const { name, email, age, address, salary, departments } = req.body;
  
  const salaryInt = parseInt(salary,10);

  const [result] = await db.query(
    "INSERT INTO employees (name, email, age, address,salary, hr_id) VALUES (?,?,?,?,?,?)",
    [name, email, age, address, salaryInt, req.hrId]
  );

  const employeeId = result.insertId;

  for (let deptId of departments) {
    await db.query(
      "INSERT INTO employee_departments VALUES (?,?)",
      [employeeId, deptId]
    );
  }

  res.json({ message: "Employee added" });
});

router.get("/empdata",auth, async (req,res)=>{
  const[empdata] = await db.query("select e.id,e.name,e.email,e.age,e.address,e.salary,group_concat(departments.name separator ',') as departments from employees e join employee_departments ed on e.id=ed.employee_id join departments on ed.department_id = departments.id where e.hr_id=? group by e.id ",[req.hrId]);
  res.json(empdata);
});

router.put('/:id',auth, async (req, res)=>{
  const {name,email,age,address,salary,departments}=req.body;
  const employeeId=req.params.id;

  try{
    await db.query(
      "update employees set name=?,email=?,age=?,address=?,salary=? where id=? and hr_id=?",
      [name,email,age,address,salary,employeeId,req.hrId]
    )

    await db.query(
      "delete from employee_departments where employee_id=?",
      [employeeId]
    )

    for(let deptId of departments){
      await db.query(
        'insert into employee_departments(employee_id,department_id) values(?,?)',
        [employeeId,deptId]
      )
    }
    res.json({message:"Employee updated successfully"})
  }
  catch(err){
    res.status(500).json({error:err.message})
  }

})

router.get('/:id',auth,async (req, res)=>{
  const [rows] = await db.query(
    `select e.*,
    group_concat(ed.department_id) as departments
    from employees e
    left join employee_departments ed on e.id = ed.employee_id
    where e.id=? and e.hr_id=?
    group by e.id`,
    [req.params.id,req.hrId]
  )

  if (!rows.length) {
    return res.status(404).json({ message: "Employee not found" });
  }

  rows[0].departments = rows[0].departments
    ? rows[0].departments.split(",").map(Number)
    : [];

  res.json(rows[0]);
})

router.delete('/:id',auth, async (req,res)=>{
  const employeeId = req.params.id;

  try{
    await db.query('delete from employee_departments where employee_id=?',[employeeId])
  
    await db.query('delete from employees where id=? and hr_id=?',[employeeId,req.hrId])
  
    res.json({message:"Employee deleted successfully"})
  }
  catch (err) {
    console.log(err)
    res.status(500).json({error:err.message})
  }
})

export default router;
