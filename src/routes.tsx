import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./utill/auth-guard/ProtectedRoute.tsx";
import FrontdeskDashboard from "./layout/FrontdeskDashboard.tsx";
import Dashboard from "./pages/Dashboard.tsx";
import User from "./pages/User.tsx";
import DoctorManagement from "./components/doctor/DoctorManagement.tsx";
import PharmacyManagement from "./components/pharmacy/PharmacyManagement.tsx";
import FrontdeskManagement from "./components/frontdesk/FrontdeskManagement.tsx";
import AdminManagement from "./components/admin/AdminManagement.tsx";
// import Appoinment from "./pages/Appoinment.tsx";
import Events from "./pages/Events.tsx";
// import Inventory from "./pages/Inventory.tsx";
import Prescription from "./pages/Prescription.tsx";
import StandardPrescription from "./components/prescription/StandardPrescription.tsx";
import LabTestPrescription from "./components/prescription/LabTestPrescription.tsx";
import CustomPrescription from "./components/prescription/CustomPrescription.tsx";
import Setting from "./pages/Setting.tsx";
import Product from "./pages/Product.tsx";
import Subscription from "./pages/Subscription.tsx";
import DeleteRequest from "./pages/DeleteRequest.tsx";
import SubscriptionChange from "./components/subscription/SubscriptionChange.tsx";
import SubscriptionGrneral from "./components/subscription/SubscriptionGrneral.tsx";
import VerificationPool from "./utill/VerificationPool.tsx";

export default function AppRoutes() {
    return (
        <Router>
            <Routes>
                {/* Public route for verification */}
                <Route path="/verifying" element={<VerificationPool />} />

                {/* Protected route wrapper */}
                <Route path="/" element={<ProtectedRoute />}>
                    <Route path="/" element={<FrontdeskDashboard />}>
                        <Route index element={<Navigate to="dashboard" replace />} />
                        <Route path="dashboard" element={<Dashboard />} />
                        {/*<Route path="appoinments" element={<Appoinment />} />*/}
                        <Route path="events" element={<Events />} />
                        {/*<Route path="inventory" element={<Inventory />} />*/}
                        <Route path="prescription" element={<Prescription />} />
                        <Route path="product" element={<Product />} />
                        <Route path="delete-request" element={<DeleteRequest />} />
                        <Route path="setting" element={<Setting />} />

                        {/* Nested Routes */}
                        <Route path="prescription/standard" element={<StandardPrescription />} />
                        <Route path="prescription/lab-test" element={<LabTestPrescription />} />
                        <Route path="prescription/custom" element={<CustomPrescription />} />

                        <Route path="user" element={<User />}>
                            <Route index element={<Navigate to="doctors" replace />} />
                            <Route path="doctors" element={<DoctorManagement />} />
                            <Route path="pharmacy" element={<PharmacyManagement />} />
                            <Route path="front-desk" element={<FrontdeskManagement />} />
                            <Route path="admin" element={<AdminManagement />} />
                        </Route>

                        <Route path="subscription" element={<Subscription />}>
                            <Route index element={<Navigate to="general" replace />} />
                            <Route path="general" element={<SubscriptionGrneral />} />
                            <Route path="change" element={<SubscriptionChange />} />
                        </Route>
                    </Route>
                </Route>
            </Routes>
        </Router>
    );
}
