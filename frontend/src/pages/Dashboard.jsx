import { useEffect, useState } from "react";
import {useNavigate } from "react-router-dom";
import axios from "axios";
import {
  CContainer,
  CRow,
  CCol,
  CCard,
  CCardHeader,
  CCardBody,
  CTable,
  CTableHead,
  CTableBody,
  CTableRow,
  CTableHeaderCell,
  CTableDataCell,
  CButton,
  CBadge
} from "@coreui/react";
import { toast } from "react-toastify";

function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');
  const [empData, setEmpData] = useState([])
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  
  useEffect(()=>{

    
    axios.get('http://localhost:5000/api/employees/empdata',{
      headers:{
        Authorization:`Bearer ${token}`
      }
    }
    )
    .then(res=>{ setEmpData(res.data)})
    .catch(err=>console.log(err))
   
  },[])

  const handleDelete = async (id) => {
  if (!window.confirm("Are you sure you want to delete this employee?")) return;

  try {
    await axios.delete(`/api/employees/${id}`, {
      headers: { Authorization: `Bearer ${token}` }
    });
    toast.success("Employee deleted successfully");
    
    setEmpData(prev => prev.filter(emp => emp.id !== id));
  } catch (err) {
    console.error(err);
    toast.error("Failed to delete employee");
  }
  };

  return (
    <>
    <CContainer fluid className="p-4">
  
    <CRow className="mb-4">
      <CCol>
        <h2 className="fw-bold">HR Dashboard</h2>
        <p className="text-medium-emphasis">
          Welcome to your HR management system!
        </p>
      </CCol>
    </CRow>

   
    <CCard className="shadow-sm border-0">
      <CCardHeader className="bg-primary text-white fw-semibold">
        Employee List
      </CCardHeader>

      <CCardBody>
        <CTable striped hover responsive align="middle">
          <CTableHead>
            <CTableRow>
              <CTableHeaderCell>ID</CTableHeaderCell>
              <CTableHeaderCell>Name</CTableHeaderCell>
              <CTableHeaderCell>Email</CTableHeaderCell>
              <CTableHeaderCell>Address</CTableHeaderCell>
              <CTableHeaderCell>Salary</CTableHeaderCell>
              <CTableHeaderCell>Department</CTableHeaderCell>
              <CTableHeaderCell className="text-center">
                Actions
              </CTableHeaderCell>
            </CTableRow>
          </CTableHead>

          <CTableBody>
            {empData.map((emp) => (
              <CTableRow key={emp.id}>
                <CTableDataCell>{emp.id}</CTableDataCell>
                <CTableDataCell className="fw-semibold">
                  {emp.name}
                </CTableDataCell>
                <CTableDataCell>{emp.email}</CTableDataCell>
                <CTableDataCell>{emp.address}</CTableDataCell>
                <CTableDataCell>{emp.salary}</CTableDataCell>
                <CTableDataCell>
                  <CBadge color="info">{emp.departments}</CBadge>
                </CTableDataCell>
                <CTableDataCell className="text-center">
                  <CButton
                    color="warning"
                    size="sm"
                    className="me-2"
                    onClick={() =>
                      navigate(`/employees/edit/${emp.id}`)
                    }
                  >
                    Edit
                  </CButton>

                  <CButton
                    color="danger"
                    size="sm"
                    onClick={() => handleDelete(emp.id)}
                  >
                    Delete
                  </CButton>
                </CTableDataCell>
              </CTableRow>
            ))}
          </CTableBody>
        </CTable>
      </CCardBody>
    </CCard>

    
    <CRow className="mt-4">
      <CCol className="d-flex gap-2">
        <CButton
          color="primary"
          onClick={() => navigate("/employees")}
        >
          Add Employee
        </CButton>

        <CButton
          color="secondary"
          onClick={() => navigate("/departments")}
        >
          View Departments
        </CButton>

        <CButton
          color="danger"
          className="ms-auto"
          onClick={handleLogout}
        >
          Logout
        </CButton>
      </CCol>
    </CRow>
  </CContainer>
     </>
  );
  
}

export default Dashboard;
