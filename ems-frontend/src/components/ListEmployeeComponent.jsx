// // const ListEmployeeComponent = () => {
// //     return (
// //         <div className="container">
// //             <h2 className="text-center">List of Employees</h2>

// //             <table className="table table-striped table-bordered">
// //                 <thead>
// //                     <tr>
// //                         <th>Employee Id</th>
// //                         <th>First Name</th>
// //                         <th>Last Name</th>
// //                         <th>Email Address</th>
// //                     </tr>
// //                 </thead>

// //                 <tbody>
// //                     <tr>
// //                         <td>1</td>
// //                         <td>Neha</td>
// //                         <td>Bhosale</td>
// //                         <td>neha@gmail.com</td>
// //                     </tr>

// //                     <tr>
// //                         <td>2</td>
// //                         <td>Rahul</td>
// //                         <td>Sharma</td>
// //                         <td>rahul@gmail.com</td>
// //                     </tr>
// //                 </tbody>
// //             </table>
// //         </div>
// //     );
// // }

// // export default ListEmployeeComponent;

// import React, { useEffect, useState } from "react";
// import {
//     listEmployees,
//     deleteEmployee
// } from "../services/EmployeeService";
// import { useNavigate } from "react-router-dom";

// const ListEmployeeComponent = () => {

//     const [employees, setEmployees] = useState([]);

//     useEffect(() => {
//         getAllEmployees();
//     }, []);

//     const navigate = useNavigate();

// function addNewEmployee() {
//     navigate("/add-employee");
// }

//     function getAllEmployees() {
//         listEmployees()
//             .then((response) => {
//                 setEmployees(response.data);
//             })
//             .catch(error => {
//                 console.error(error);
//             });
//     }

//     function addNewEmployee() {
//         navigate("/add-employee");
//     }
    
//     function updateEmployee(id) {
//         navigate(`/edit-employee/${id}`);
//     }

//     function removeEmployee(id) {

//         deleteEmployee(id)
//             .then(() => {
//                 getAllEmployees();
//             })
//             .catch(error => {
//                 console.error(error);
//             });
    
//     }

//     return (
//         <div className="container">

//             <h2 className="text-center">List of Employees</h2>

//             <table className="table table-striped table-bordered">

//          <thead>
//           <tr>
//         <th>Employee Id</th>
//         <th>First Name</th>
//         <th>Last Name</th>
//         <th>Email Address</th>
//         <th>Actions</th>
//         </tr>
//       </thead>

//       <tbody>
// {
//     employees.map(employee =>
//         <tr key={employee.id}>
//             <td>{employee.id}</td>
//             <td>{employee.firstName}</td>
//             <td>{employee.lastName}</td>
//             <td>{employee.email}</td>

//             <td>
//                <td>

//     <button
//         className="btn btn-info"
//         onClick={() => updateEmployee(employee.id)}
//     >
//         Update
//     </button>

//     <button
//         className="btn btn-danger"
//         style={{ marginLeft: "10px" }}
//         onClick={() => removeEmployee(employee.id)}
//     >
//         Delete
//     </button>

// </td>
//             </td>
//         </tr>
//     )
// }
// </tbody>

//             </table>

//             <button
//     className="btn btn-primary mb-3"
//     onClick={addNewEmployee}
// >
//     Add Employee
//        </button>

//         </div>
//     );
// }

// export default ListEmployeeComponent;

import React, { useEffect, useState } from "react";
import {
    listEmployees,
    deleteEmployee
} from "../services/EmployeeService";
import { useNavigate } from "react-router-dom";

const ListEmployeeComponent = () => {

    const [employees, setEmployees] = useState([]);

    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, []);

    function getAllEmployees() {
        listEmployees()
            .then((response) => {
                setEmployees(response.data);
            })
            .catch(error => {
                console.error(error);
            });
    }

    function addNewEmployee() {
        navigate("/add-employee");
    }

    function updateEmployee(id) {
        navigate(`/edit-employee/${id}`);
    }

    function removeEmployee(id) {
        deleteEmployee(id)
            .then(() => {
                getAllEmployees();
            })
            .catch(error => {
                console.error(error);
            });
    }

    return (
        <div className="container">

            <h2 className="text-center">List of Employees</h2>

            <button
                className="btn btn-primary mb-3"
                onClick={addNewEmployee}
            >
                Add Employee
            </button>

            <table className="table table-striped table-bordered">

                <thead>
                    <tr>
                        <th>Employee Id</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Email Address</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        employees.map(employee => (
                            <tr key={employee.id}>
                                <td>{employee.id}</td>
                                <td>{employee.firstName}</td>
                                <td>{employee.lastName}</td>
                                <td>{employee.email}</td>

                                <td>
                                    <button
                                        className="btn btn-info"
                                        onClick={() => updateEmployee(employee.id)}
                                    >
                                        Update
                                    </button>

                                    <button
                                        className="btn btn-danger"
                                        style={{ marginLeft: "10px" }}
                                        onClick={() => removeEmployee(employee.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    }
                </tbody>

            </table>

        </div>
    );
}

export default ListEmployeeComponent;