import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Select from 'react-select'
import axios from 'axios'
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
import {ToastContainer, toast} from 'react-toastify'


function EditEmployee() {
  const { id } = useParams()
  const navigate = useNavigate()
  const token = localStorage.getItem("token")

  const [departments, setDepartments] = useState([])
  const [form, setForm] = useState({
    name: "",
    email: "",
    age: "",
    address: "",
    salary:"",
    departments: []
  })
  const [loading, setLoading] = useState(true)


  useEffect(() => {
    if (!token) {
      toast.error("Session expired. Please login again.")
      navigate("/login")
    }
  }, [token, navigate])

  useEffect(() => {
    const fetchData = async () => {
      try {
        
        const deptRes = await axios.get('/api/departments', {
          headers: { Authorization: `Bearer ${token}` }
        })
        const deptData = Array.isArray(deptRes.data) ? deptRes.data : []
        setDepartments(deptData)

        
        const empRes = await axios.get(`/api/employees/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        const emp = empRes.data

        setForm({
          name: emp.name || "",
          email: emp.email || "",
          age: emp.age || "",
          address: emp.address || "",
          salary: emp.salary || "",
          departments: (emp.departments || []).map(Number)
        })

        setLoading(false)
      } catch (err) {
        console.error(err)
        toast.error("Failed to load employee data")
      }
    }

    fetchData()
  }, [id, token])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleDeptChange = (selected) => {
    setForm(prev => ({
      ...prev,
      departments: selected ? selected.map(d => d.value) : []
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.put(`/api/employees/${id}`, form, {
        headers: { Authorization: `Bearer ${token}` }
      })
      toast.success("Employee updated successfully")
      navigate("/")
    } catch (err) {
      console.error(err)
      toast.error("Update failed")
    }
  }

  if (loading) return <h3>Loading employee details...</h3>

  return (
     <>
  <CContainer className="py-4">

    <CRow className="mb-4">
      

      <CCol>
        <h3 className="fw-bold">Edit Employee</h3>
        <p className="text-medium-emphasis">
          Update employee details
        </p>
      </CCol>
    </CRow>

    <CRow>
      <CCol md={8} lg={6}>
        <CCard className="shadow-sm border-0">
          <CCardHeader className="bg-warning text-dark fw-semibold">
            Employee Information
          </CCardHeader>

          <CCardBody>
            <CForm onSubmit={handleSubmit}>
              <CFormInput
                className="mb-3"
                name="name"
                label="Name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <CFormInput
                className="mb-3"
                type="email"
                name="email"
                label="Email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <CFormInput
                className="mb-3"
                type="number"
                name="age"
                label="Age"
                value={form.age}
                onChange={handleChange}
                required
              />

              <CFormInput
                className="mb-4"
                name="address"
                label="Address"
                value={form.address}
                onChange={handleChange}
                required
              />

              <CFormInput
                className="mb-4"
                name="salary"
                label="Salary"
                value={form.salary}
                onChange={handleChange}
                step='1'
                required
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
                  value={departments
                    .filter((d) =>
                      form.departments.includes(Number(d.id))
                    )
                    .map((d) => ({
                      value: d.id,
                      label: d.name,
                    }))}
                  onChange={handleDeptChange}
                />
              </div>

              <CButton
                type="submit"
                color="warning"
                className="w-100 fw-semibold"
              >
                Update Employee
              </CButton>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </CContainer>
</>

  )
}

export default EditEmployee
