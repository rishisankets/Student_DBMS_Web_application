import React, { useEffect, useState, createRef } from 'react'
import axios from "axios";
import Calendar from 'react-calendar';
import { CContainer, CRow, CCol, CFormSelect, CFormInput, CButton, CForm } from '@coreui/react'
import 'react-calendar/dist/Calendar.css';

const AddEmployee = () => {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [gender, setGender] = useState("");
    const [responseMsg, setResponseMsg] = useState("");
    const [dob, setDOB] = useState(new Date());

    const handleSubmit = (e) => {
        e.preventDefault(); // Prevent page reload
        var data1 = {
            firstName: firstName,
            lastName: lastName,
            gender: gender,
            dob: dob
        }
        axios.post("http://localhost:5001/new/employee", data1)
            .then((response) => {
                setResponseMsg("Form submitted successfully!    " + response.data.message ) ;
                console.log("Response:", response.data);

            })
            .catch((error) => {
                setResponseMsg("Failed to submit form.  "  + response.data.error);
                console.error("Error submitting form:", error);
            });

    };
    // const handleChange = (e) => {
    //     const { name, value } = e.target;
    //     setFirstName(value)
    // };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <CContainer>
                    <CRow>
                        <CCol sm="auto">First name </CCol>
                        <CCol sm="auto"><input type="text" id="firstName" value={firstName} onChange={(e) => {
                            const { name, value } = e.target;
                            setFirstName(value)
                        }}></input></CCol>

                    </CRow>
                    <CRow>
                        <CCol sm="auto">Last name</CCol>
                        <CCol sm="auto"><CFormInput type="text" value={lastName} id="LastName" onChange={(e) => {
                            const { name, value } = e.target;
                            setLastName(value)
                        }}></CFormInput></CCol>

                    </CRow>
                    <CRow>
                        <CCol sm="auto">Gender</CCol>
                        <CCol sm="auto">
                            <CFormSelect
                                options={[
                                    { label: 'M', value: 'M' },
                                    { label: 'F', value: 'F' },
                                ]} id="Gender" value={gender} onChange={(e) => {
                                    const { name, value } = e.target;
                                    console.log(name, value)
                                    setGender(value)
                                }}
                            ></CFormSelect></CCol>
                    </CRow>
                    <CRow>
                        <CCol sm="auto">dob:</CCol>
                        <CCol><Calendar onChange={setDOB} value={dob} id="dob" /></CCol>
                    </CRow >
                    <CRow>
                        <CCol sm="auto">Selected Date:</CCol>
                        <CCol> {String(dob)}</CCol>
                    </CRow >
                </CContainer>
                <CButton type="submit" color="primary" value="Submit" id="Submit" onChange={(e) => {
                    const { name, value } = e.target;
                    setDOB(value)
                }}>Save</CButton>
            </form>
            {responseMsg}
        </>
    );
}
export default AddEmployee