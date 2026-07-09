// // // 

// // import ListEmployeeComponent from "./components/ListEmployeeComponent";

// // function App() {
// //     return (
// //         <ListEmployeeComponent />
// //     );
// // }

// // export default App;

// import HeaderComponent from "./components/HeaderComponent";
// import FooterComponent from "./components/FooterComponent";
// import ListEmployeeComponent from "./components/ListEmployeeComponent";

// function App() {
//     return (
//         <>
//             <HeaderComponent />

//             <ListEmployeeComponent />

//             <FooterComponent />
//         </>
//     );
// }

// export default App;

import { Routes, Route } from "react-router-dom";

import HeaderComponent from "./components/HeaderComponent";
import FooterComponent from "./components/FooterComponent";
import ListEmployeeComponent from "./components/ListEmployeeComponent";
import EmployeeComponent from "./components/EmployeeComponent";

function App() {
  return (
    <>
      <HeaderComponent />

      <div className="container">
        <Routes>
          <Route path="/" element={<ListEmployeeComponent />} />
          <Route path="/employees" element={<ListEmployeeComponent />} />
          <Route path="/add-employee" element={<EmployeeComponent />} />
          <Route path="/edit-employee/:id" element={<EmployeeComponent />} />

        </Routes>
      </div>

      <FooterComponent />
    </>
  );
}

export default App;