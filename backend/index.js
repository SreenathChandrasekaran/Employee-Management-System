import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import swaggerUI from 'swagger-ui-express'
import swaggerSpec from './config/swagger.js'

import hrRoutes from "./routes/hr.js";
import employeeRoutes from "./routes/employee.js";
import departmentRoutes from "./routes/department.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use("/api-docs",swaggerUI.serve,swaggerUI.setup(swaggerSpec))

app.use("/api/hr", hrRoutes);
app.use("/api/employees", employeeRoutes);
app.use("/api/departments", departmentRoutes);

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`),
  console.log(`Swagger Docs: http://localhost:${PORT}/api-docs`)
);
