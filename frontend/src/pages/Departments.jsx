import { useState, useEffect } from "react";
import axios from "axios";
import React from "react";

import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardHeader,
  CCardBody,
  CButton,
  CForm,
  CFormInput,
  CFormLabel,
  CCollapse,
} from "@coreui/react";


function Departments() {
  const [departments, setDepartments] = useState([]);
  const token = localStorage.getItem("token");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");

  const fetchDepartments = () => {
    axios
      .get("/api/departments/with-employees", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setDepartments(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(
        "/api/departments",
        { name },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setName("");
      fetchDepartments(); 
      setShowForm(false); 
    } catch (err) {
      console.error(err);
    }
  };

  

  return (
  <>
  <CContainer className="py-4">
      <CRow className="mb-4">
        <CCol>
          <h3 className="fw-bold">Departments</h3>
          <p className="text-medium-emphasis">
            View departments and assigned employees
          </p>
        </CCol>
        <CCol className="text-end">
          <CButton color="primary" onClick={() => setShowForm(!showForm)}>
            {showForm ? "Close Form" : "Add Department"}
          </CButton>
        </CCol>
      </CRow>

      <CCollapse visible={showForm}>
        <CCard className="mb-4 shadow-sm">
          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              <CFormLabel>Department Name</CFormLabel>
              <CFormInput
                type="text"
                placeholder="Enter department name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="mb-3"
              />
              <CButton type="submit" color="primary">
                Add Department
              </CButton>
            </CForm>
          </CCardBody>
        </CCard>
      </CCollapse>

    
      <CRow>
        {departments.map((dept) => (
          <CCol md={6} lg={4} key={dept.id} className="mb-4">
            <CCard className="shadow-sm border-0 h-100">
              <CCardHeader className="bg-info text-dark fw-semibold">
                {dept.name}
              </CCardHeader>

              <CCardBody>
                {dept.employees ? (
                  <p className="mb-0">
                    <strong>Employees:</strong> {dept.employees}
                  </p>
                ) : (
                  <p className="text-muted mb-0">No employees assigned</p>
                )}
              </CCardBody>
            </CCard>
          </CCol>
        ))}
      </CRow>
    </CContainer>
  </>

  );
}

export default Departments;
