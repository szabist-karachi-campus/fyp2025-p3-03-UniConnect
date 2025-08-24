import React, { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import PrivateRoute from "./routes/PrivateRoute";
import Loading from "./components/Loading";

const Home = lazy(() => import("./pages/Home"));
const Signup = lazy(() => import("./LoginSignup/Signup"));
const Login = lazy(() => import("./LoginSignup/Login"));
const ForgotPassword = lazy(() => import("./LoginSignup/ForgotPassword"));
const PageNotFound = lazy(() => import("./pages/PageNotFound"));
const AddStudentInfo = lazy(() => import("./pages/AddStudentInfo"));
const AddInstituteInfo = lazy(() => import("./pages/AddInstituteInfo"));

const StudentLayout = lazy(() => import("./Dashboard/layouts/StudentLayout"));
const InstituteLayout = lazy(() =>
  import("./Dashboard/layouts/InstituteLayout")
);
const AdminLayout = lazy(() => import("./Dashboard/layouts/AdminLayout"));

const StudentDashboard = lazy(() =>
  import("./Dashboard/Student/StudentDashboard")
);
const StudentInfo = lazy(() => import("./Dashboard/Student/StudentInfo"));
const StudentInbox = lazy(() => import("./Dashboard/Student/StudentInbox"));
const StudentSupportTicket = lazy(() =>
  import("./Dashboard/Student/StudentSupportTicket")
);
const StudentSettings = lazy(() =>
  import("./Dashboard/Student/StudentSettings")
);
const AdmissionForm = lazy(() => import("./Dashboard/Student/AdmissionForm"));
const InstituteListing = lazy(() =>
  import("./Dashboard/Student/InstituteListing")
);
const AppliedInstitutes = lazy(() =>
  import("./Dashboard/Student/AppliedInstitutes")
);
const InstituteDetails = lazy(() =>
  import("./Dashboard/Student/InstituteDetails")
);

const InstituteDashboard = lazy(() =>
  import("./Dashboard/Institute/InstituteDashboard")
);
const InstituteInfo = lazy(() => import("./Dashboard/Institute/InstituteInfo"));
const InstituteSettings = lazy(() =>
  import("./Dashboard/Institute/InstituteSettings")
);
const InstituteInbox = lazy(() =>
  import("./Dashboard/Institute/InstituteInbox")
);
const InstituteSupportTicket = lazy(() =>
  import("./Dashboard/Institute/InstituteSupportTicket")
);
// const InstituteStudentManagement = lazy(() =>
//   import("./Dashboard/Institute/InstituteStudentManagement")
// );
const InstituteApplications = lazy(() =>
  import("./Dashboard/Institute/InstituteApplications")
);
const InstituteCoursesManagement = lazy(() =>
  import("./Dashboard/Institute/InstituteCoursesManagement")
);

const AdminDashboard = lazy(() => import("./Dashboard/Admin/AdminDashboard"));
const AdminSettings = lazy(() => import("./Dashboard/Admin/AdminSettings"));
const AdminSupportTicket = lazy(() =>
  import("./Dashboard/Admin/AdminSupportTicket")
);
const ManageInstitutes = lazy(() =>
  import("./Dashboard/Admin/ManageInstitutes")
);
const ManageStudents = lazy(() => import("./Dashboard/Admin/ManageStudents"));
const ManageApplications = lazy(() =>
  import("./Dashboard/Admin/ManageApplications")
);

function AppContent() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/student-info" element={<AddStudentInfo />} />
        <Route path="/institute-info" element={<AddInstituteInfo />} />

        {/* Student Routes */}
        <Route
          path="/student"
          element={<PrivateRoute allowedRoles={["student"]} />}
        >
          <Route index element={<Navigate to="/student/dashboard" replace />} />
          <Route element={<StudentLayout />}>
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="profile" element={<StudentInfo />} />
            <Route path="inbox" element={<StudentInbox />} />
            <Route path="settings" element={<StudentSettings />} />
            <Route path="supportticket" element={<StudentSupportTicket />} />
            <Route path="institutes" element={<InstituteListing />} />
            <Route path="favouriteinstitutes" element={<InstituteListing />} />
            <Route
              path="institute/:instituteId"
              element={<InstituteDetails />}
            />
            <Route path="appliedinstitutes" element={<AppliedInstitutes />} />
            <Route path="admissionform" element={<AdmissionForm />} />
          </Route>
        </Route>

        {/* Institute Routes */}
        <Route
          path="/institute"
          element={<PrivateRoute allowedRoles={["institute"]} />}
        >
          <Route
            index
            element={<Navigate to="/institute/dashboard" replace />}
          />
          <Route element={<InstituteLayout />}>
            <Route path="dashboard" element={<InstituteDashboard />} />
            <Route path="profile" element={<InstituteInfo />} />
            <Route path="inbox" element={<InstituteInbox />} />
            <Route path="managestudents" element={<InstituteApplications />} />
            <Route
              path="coursesmanagement"
              element={<InstituteCoursesManagement />}
            />
            {/* <Route path="applications" element={<InstituteStudentManagement />} /> */}
            <Route path="settings" element={<InstituteSettings />} />
            <Route path="supportticket" element={<InstituteSupportTicket />} />
          </Route>
        </Route>

        {/* Admin Routes */}
        <Route
          path="/admin"
          element={<PrivateRoute allowedRoles={["admin"]} />}
        >
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route element={<AdminLayout />}>
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="settings" element={<AdminSettings />} />
            <Route path="supportticket" element={<AdminSupportTicket />} />
            <Route path="manageinstitutes" element={<ManageInstitutes />} />
            <Route path="managestudents" element={<ManageStudents />} />
            <Route path="manageapplications" element={<ManageApplications />} />
          </Route>
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}
