import LayoutAdmin from "@/pages/layout";
import EmployeeAddPage from "@/pages/Employee_Management/add/page";
import EmployeeEditPage from "@/pages/Employee_Management/edit/page";
import EmployeePage from "@/pages/Employee_Management/page";
import { Route, Routes } from "react-router-dom";

const Router = () => {
  return (
    <Routes>
      <Route path="/" element={<LayoutAdmin />}>
        <Route path="employees" element={<EmployeePage />} />
        <Route path="employees/add" element={<EmployeeAddPage />} />
        <Route path="employees/:id/edit" element={<EmployeeEditPage />} />
      </Route>
    </Routes>
  );
};

export default Router;
