import React, {useEffect, useState} from 'react'
import axios from "axios";
import {
    CTable,
    CTableHead,
    CTableHeaderCell,
    CTableRow,
    CTableDataCell,
    CTableBody,
    CButton
} from '@coreui/react'
// import AlertComponent from './AlertComponent'

const ViewEmployee = () => {
    const [data1, setData] = useState([]);
    const [responseMsg, setResponseMsg] = useState([]);
    //const [loading, setLoading] = useState(true);
    const columns = [
        {
            key: 'id',
            label: '#',
            _props: {scope: 'col'},
        },
        {
            key: 'class',
            _props: {scope: 'col'},
        },
        {
            key: 'heading_1',
            label: 'Heading',
            _props: {scope: 'col'},
        },
        {
            key: 'heading_2',
            label: 'Heading',
            _props: {scope: 'col'},
        },
    ]

    useEffect(() => {
        axios.get("http://localhost:5001/list/employee")
            .then(response1 => setData(response1.data))
            .catch(error => console.error(error));

    }, []);

    const deleteEmployeeRecord = (e) => {
        alert('Resetting count!' + e)

        axios.delete("http://localhost:5001/employee/" + e).then((response) => {
            setResponseMsg("Deleted successfully!    " + response.data.message);
            console.log("Response:", response.data);
            //reload page after delete
            window.location.reload();
        })
            .catch((error) => {
                setResponseMsg("Failed to delete.  " + response.data.error);
                console.error("Error submitting form:", error);
            });

    }
    //if (loading) return <p>Loading...</p>;

    return (
        <>
            <text>{responseMsg}</text>
            <CTable>
                <CTableHead>
                    <CTableRow>
                        <CTableHeaderCell scope="col">emp_id</CTableHeaderCell>
                        <CTableHeaderCell scope="col">emp_name</CTableHeaderCell>
                        <CTableHeaderCell scope="col">gender</CTableHeaderCell>
                        <CTableHeaderCell scope="col">DOB</CTableHeaderCell>
                        <CTableHeaderCell scope="col">Delete</CTableHeaderCell>
                    </CTableRow>
                </CTableHead>
                <CTableBody>
                    {data1.map((user) => (
                        <CTableRow key={user.emp_no}>
                            <CTableDataCell>{user.emp_no}</CTableDataCell>
                            <CTableDataCell>{user.first_name + ' ' + user.last_name}</CTableDataCell>
                            <CTableDataCell>{user.gender}</CTableDataCell>
                            <CTableDataCell>{user.birth_date}</CTableDataCell>
                            <CTableDataCell><CButton value={user.emp_no} class="btn btn-danger"
                                                     onClick={() => deleteEmployeeRecord(user.emp_no)}>delete</CButton></CTableDataCell>
                            {/*data-coreui-target="#AlertComponent"*/}
                        </CTableRow>
                    ))}
                </CTableBody>
            </CTable>
        </>
    );
}
export default ViewEmployee
