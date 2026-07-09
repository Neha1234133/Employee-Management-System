// // // const EmployeeComponent = () => {
// // //     return (
// // //         <div className="container">
// // //             <br />

// // //             <div className="row">
// // //                 <div className="card col-md-6 offset-md-3">

// // //                     <h2 className="text-center mt-3">
// // //                         Add Employee
// // //                     </h2>

// // //                     <div className="card-body">

// // //                         <form>

// // //                             <div className="form-group mb-3">
// // //                                 <label className="form-label">
// // //                                     First Name
// // //                                 </label>

// // //                                 <input
// // //                                     type="text"
// // //                                     placeholder="Enter First Name"
// // //                                     name="firstName"
// // //                                     className="form-control"
// // //                                 />
// // //                             </div>

// // //                             <div className="form-group mb-3">
// // //                                 <label className="form-label">
// // //                                     Last Name
// // //                                 </label>

// // //                                 <input
// // //                                     type="text"
// // //                                     placeholder="Enter Last Name"
// // //                                     name="lastName"
// // //                                     className="form-control"
// // //                                 />
// // //                             </div>

// // //                             <div className="form-group mb-3">
// // //                                 <label className="form-label">
// // //                                     Email
// // //                                 </label>

// // //                                 <input
// // //                                     type="email"
// // //                                     placeholder="Enter Email"
// // //                                     name="email"
// // //                                     className="form-control"
// // //                                 />
// // //                             </div>

// // //                             <button className="btn btn-success">
// // //                                 Submit
// // //                             </button>

// // //                         </form>

// // //                     </div>

// // //                 </div>
// // //             </div>

// // //         </div>
// // //     );
// // // }

// // // export default EmployeeComponent;

// // import { useState } from "react";

// // const EmployeeComponent = () => {

// //     const [firstName, setFirstName] = useState("");
// //     const [lastName, setLastName] = useState("");
// //     const [email, setEmail] = useState("");

// //     return (
// //         <div className="container">
// //             <br />

// //             <div className="row">
// //                 <div className="card col-md-6 offset-md-3">

// //                     <h2 className="text-center mt-3">
// //                         Add Employee
// //                     </h2>

// //                     <div className="card-body">

// //                         <form>

// //                             <div className="form-group mb-3">
// //                                 <label className="form-label">
// //                                     First Name
// //                                 </label>

// //                                 <input
// //                                     type="text"
// //                                     placeholder="Enter First Name"
// //                                     name="firstName"
// //                                     className="form-control"
// //                                     value={firstName}
// //                                     onChange={(e) => setFirstName(e.target.value)}
// //                                 />
// //                             </div>

// //                             <div className="form-group mb-3">
// //                                 <label className="form-label">
// //                                     Last Name
// //                                 </label>

// //                                 <input
// //                                     type="text"
// //                                     placeholder="Enter Last Name"
// //                                     name="lastName"
// //                                     className="form-control"
// //                                     value={lastName}
// //                                     onChange={(e) => setLastName(e.target.value)}
// //                                 />
// //                             </div>

// //                             <div className="form-group mb-3">
// //                                 <label className="form-label">
// //                                     Email
// //                                 </label>

// //                                 <input
// //                                     type="email"
// //                                     placeholder="Enter Email"
// //                                     name="email"
// //                                     className="form-control"
// //                                     value={email}
// //                                     onChange={(e) => setEmail(e.target.value)}
// //                                 />
// //                             </div>

// //                             <button className="btn btn-success">
// //                                 Submit
// //                             </button>

// //                         </form>

// //                     </div>

// //                 </div>
// //             </div>

// //         </div>
// //     );
// // }

// // export default EmployeeComponent;

// import { useState } from "react";
// import { createEmployee } from "../services/EmployeeService";
// import { useNavigate, useParams } from "react-router-dom";

// const EmployeeComponent = () => {

//     const [firstName, setFirstName] = useState("");
//     const [lastName, setLastName] = useState("");
//     const [email, setEmail] = useState("");
//     const { id } = useParams();

//     const navigator = useNavigate();

//     function validateForm() {

//         let valid = true;
    
//         const errorsCopy = { ...errors };
    
//         if(firstName.trim()){
//             errorsCopy.firstName = '';
//         } else {
//             errorsCopy.firstName = 'First Name is required';
//             valid = false;
//         }
    
//         if(lastName.trim()){
//             errorsCopy.lastName = '';
//         } else {
//             errorsCopy.lastName = 'Last Name is required';
//             valid = false;
//         }
    
//         if(email.trim()){
//             errorsCopy.email = '';
//         } else {
//             errorsCopy.email = 'Email is required';
//             valid = false;
//         }
    
//         setErrors(errorsCopy);
    
//         return valid;
//     }

//     function saveEmployee(e){

//         e.preventDefault();
    
//         if(validateForm()){
    
//             const employee = {
//                 firstName,
//                 lastName,
//                 email
//             };
    
//             createEmployee(employee)
//                 .then((response)=>{
//                     console.log(response.data);
//                     navigator('/employees');
//                 })
//                 .catch(error=>{
//                     console.error(error);
//                 });
    
//         }
//     }

//     return (
//         <div className="container">
//             <br />

//             <div className="row">
//                 <div className="card col-md-6 offset-md-3">

//                 <h2 className="text-center mt-3">
//                  {id ? "Update Employee" : "Add Employee"}
//                  </h2>

//                     <div className="card-body">

//                         <form>

//                             <div className="form-group mb-3">
//                                 <label className="form-label">
//                                     First Name
//                                 </label>

//                                 <input
//                                     type="text"
//                                     placeholder="Enter First Name"
//                                     className="form-control"
//                                     value={firstName}
//                                     onChange={(e) => setFirstName(e.target.value)}
//                                 />
//                             </div>

//                             <div className="form-group mb-3">
//                                 <label className="form-label">
//                                     Last Name
//                                 </label>

//                                 <input
//                                     type="text"
//                                     placeholder="Enter Last Name"
//                                     className="form-control"
//                                     value={lastName}
//                                     onChange={(e) => setLastName(e.target.value)}
//                                 />
//                             </div>

//                             <div className="form-group mb-3">
//                                 <label className="form-label">
//                                     Email
//                                 </label>

//                                 <input
//                                     type="email"
//                                     placeholder="Enter Email"
//                                     className="form-control"
//                                     value={email}
//                                     onChange={(e) => setEmail(e.target.value)}
//                                 />
//                             </div>

//                             <button
//                                 className="btn btn-success"
//                                 onClick={saveEmployee}
//                             >
//                                 Submit
//                             </button>

//                         </form>

//                     </div>

//                 </div>
//             </div>

//         </div>
//     );
// }

// export default EmployeeComponent;

import { useState, useEffect } from "react";
import {
    createEmployee,
    getEmployee,
    updateEmployee
} from "../services/EmployeeService";
import { useNavigate, useParams } from "react-router-dom";

const EmployeeComponent = () => {

    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");

    const [errors, setErrors] = useState({
        firstName: "",
        lastName: "",
        email: ""
    });

    const { id } = useParams();

    const navigator = useNavigate();

    useEffect(() => {

        if (id) {
            getEmployee(id)
                .then((response) => {
                    setFirstName(response.data.firstName);
                    setLastName(response.data.lastName);
                    setEmail(response.data.email);
                })
                .catch(error => {
                    console.error(error);
                });
        }
    
    }, [id]);

    function validateForm() {

        let valid = true;

        const errorsCopy = { ...errors };

        if (firstName.trim()) {
            errorsCopy.firstName = "";
        } else {
            errorsCopy.firstName = "First Name is required";
            valid = false;
        }

        if (lastName.trim()) {
            errorsCopy.lastName = "";
        } else {
            errorsCopy.lastName = "Last Name is required";
            valid = false;
        }

        if (email.trim()) {
            errorsCopy.email = "";
        } else {
            errorsCopy.email = "Email is required";
            valid = false;
        }

        setErrors(errorsCopy);

        return valid;
    }

    function saveEmployee(e) {

        e.preventDefault();
    
        if (validateForm()) {
    
            const employee = {
                firstName,
                lastName,
                email
            };
    
            if (id) {
    
                updateEmployee(id, employee)
                    .then((response) => {
                        console.log(response.data);
                        navigator("/employees");
                    })
                    .catch(error => {
                        console.error(error);
                    });
    
            } else {
    
                createEmployee(employee)
                    .then((response) => {
                        console.log(response.data);
                        navigator("/employees");
                    })
                    .catch(error => {
                        console.error(error);
                    });
    
            }
        }
    }

    return (
        <div className="container">
            <br />

            <div className="row">
                <div className="card col-md-6 offset-md-3 offset-md-3">

                    <h2 className="text-center mt-3">
                        {id ? "Update Employee" : "Add Employee"}
                    </h2>

                    <div className="card-body">

                        <form>

                            <div className="form-group mb-3">

                                <label className="form-label">
                                    First Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter First Name"
                                    value={firstName}
                                    className={`form-control ${errors.firstName ? "is-invalid" : ""}`}
                                    onChange={(e) => setFirstName(e.target.value)}
                                />

                                {errors.firstName &&
                                    <div className="invalid-feedback">
                                        {errors.firstName}
                                    </div>
                                }

                            </div>

                            <div className="form-group mb-3">

                                <label className="form-label">
                                    Last Name
                                </label>

                                <input
                                    type="text"
                                    placeholder="Enter Last Name"
                                    value={lastName}
                                    className={`form-control ${errors.lastName ? "is-invalid" : ""}`}
                                    onChange={(e) => setLastName(e.target.value)}
                                />

                                {errors.lastName &&
                                    <div className="invalid-feedback">
                                        {errors.lastName}
                                    </div>
                                }

                            </div>

                            <div className="form-group mb-3">

                                <label className="form-label">
                                    Email
                                </label>

                                <input
                                    type="email"
                                    placeholder="Enter Email"
                                    value={email}
                                    className={`form-control ${errors.email ? "is-invalid" : ""}`}
                                    onChange={(e) => setEmail(e.target.value)}
                                />

                                {errors.email &&
                                    <div className="invalid-feedback">
                                        {errors.email}
                                    </div>
                                }

                            </div>

                            <button
                                className="btn btn-success"
                                onClick={saveEmployee}
                            >
                                {id ? "Update" : "Submit"}
                            </button>

                        </form>

                    </div>

                </div>
            </div>

        </div>
    );
}

export default EmployeeComponent;