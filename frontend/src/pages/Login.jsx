import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CForm,
  CFormInput,
  CFormLabel,
  CContainer,
  CRow,
  CCol,
  CHeader,
  CNavbar,
  CNavbarBrand,
  CNav,
  CNavItem,
  CNavLink
} from '@coreui/react';
import { toast } from "react-toastify";


function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/hr/login", form);
      localStorage.setItem("token", res.data.token);
      toast.success("Login successful");
      navigate("/");
    } catch (err) {
      console.log(err.response?.data?.message || "Login failed");
      toast.error("Login Failed")
    }
  };

  return (
    <>
    <CHeader position="sticky" className="bg-dark shadow-sm">
        <CContainer className="d-flex justify-content-between align-items-center py-2">
          <CNavbarBrand className="text-white fw-semibold fs-4">HR Portal</CNavbarBrand>
          <CNav>
            <CNavItem>
              <Link to='/register' className="fw-semibold text-indigo text-decoration-none">
                Register
              </Link>
            </CNavItem>
          </CNav>
        </CContainer>
      </CHeader>

    <CContainer className="d-flex justify-content-center align-items-center" style={{ height: "100vh" }}>
      <CRow className="w-100">
        <CCol md={{ span: 6, offset: 3 }}>
          <CCard>
            <CCardHeader>
              <h2 className="text-center">HR Login</h2>
            </CCardHeader>
            <CCardBody>
             
              <CForm onSubmit={handleSubmit}>
                <div className="mb-3">
                  <CFormLabel>Email</CFormLabel>
                  <CFormInput
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={form.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <CFormLabel>Password</CFormLabel>
                  <CFormInput
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    required
                  />
                </div>
                <CButton type="submit" color="primary" className="w-100">
                  Login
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

export default Login;
