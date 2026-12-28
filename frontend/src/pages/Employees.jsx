import { useState, useEffect } from "react";
import axios from "axios";
import Select from 'react-select'
import { Navigate, useNavigate } from "react-router-dom";
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardHeader,
  CCardBody,
  CForm,
  CFormInput,
  CFormLabel,
  CButton
} from "@coreui/react";

function Employees() {
  const [employees, setEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", age: "", address: "", departments: [] });

  const token = localStorage.getItem("token");

  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/employees/empdata", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setEmployees(res.data));

    axios.get("http://localhost:5000/api/departments", { headers: { Authorization: `Bearer ${token}` } })
      .then(res => setDepartments(res.data));
  }, [token]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleDeptChange = (selectedOptions) => {
  setForm({
    ...form,
    departments: selectedOptions
      ? selectedOptions.map(opt => opt.value)
      : []
  });
  };

  


  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/employees", form, {
      headers: { Authorization: `Bearer ${token}` },
    });
    alert("Employee added");
    navigate('/')
  };

  return (
    <>
  <CContainer className="py-4">
    
    <CRow className="mb-4">
      <CCol>
        <h3 className="fw-bold">Employees</h3>
        <p className="text-medium-emphasis">
          Add a new employee to the system
        </p>
      </CCol>
    </CRow>

    
    <CRow>
      <CCol md={8} lg={6}>
        <CCard className="shadow-sm border-0">
          <CCardHeader className="bg-primary text-white fw-semibold">
            Add Employee
          </CCardHeader>

          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              <CFormInput
                className="mb-3"
                name="name"
                label="Name"
                placeholder="Enter employee name"
                onChange={handleChange}
                required
              />

              <CFormInput
                className="mb-3"
                type="email"
                name="email"
                label="Email"
                placeholder="Enter email address"
                onChange={handleChange}
                required
              />

              <CFormInput
                className="mb-3"
                type="number"
                name="age"
                label="Age"
                placeholder="Enter age"
                onChange={handleChange}
                required
              />

              <CFormInput
                className="mb-4"
                name="address"
                label="Address"
                placeholder="Enter address"
                onChange={handleChange}
                required
              />

              <CFormInput
               className="mb-4"
               type="number"
               label='Salary'
               name="salary"
               placeholder="Enter Salary"
               onChange={handleChange}
               required
               step="1"       
               />

      
              <div className="mb-4">
                <CFormLabel className="fw-semibold">
                  Departments
                </CFormLabel>

                <Select
                  isMulti
                  options={departments.map((d) => ({
                    value: d.id,
                    label: d.name,
                  }))}
                  onChange={handleDeptChange}
                />
              </div>

              <CButton type="submit" color="primary" className="w-100">
                Add Employee
              </CButton>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>

    <CRow className="mt-5">
      <CCol md={8} lg={6}>
        <CCard className="border-0 shadow-sm">
          <CCardHeader className="fw-semibold">
            Existing Employees
          </CCardHeader>

          <CCardBody>
            <ul className="list-group list-group-flush">
              {employees.map((emp) => (
                <li
                  key={emp.id}
                  className="list-group-item d-flex justify-content-between"
                >
                  <span className="fw-semibold">{emp.name}</span>
                </li>
              ))}
            </ul>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </CContainer>
</>

  );
}

export default Employees;
