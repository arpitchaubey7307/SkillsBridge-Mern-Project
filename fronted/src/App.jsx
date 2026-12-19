import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import Header from "./components/Header";
import FindWork from "./pages/FindWork";
import ProjectDetails from "./pages/ProjectDetails";
import HowItWorks from "./pages/HowItWorks";
import FindTalent from "./pages/FindTalent";
import { UserContextProvider } from "./context/UserContext";
import BecomeFreelancer from "./pages/BecomedFreelancer";
import FreelancerProfile from "./pages/FreelancerProfile";
import MyProjects from "./pages/MyProjects";
import MyApplications from "./pages/MyApplications";
import WithoutLoginAccessRoutes from "./protectedRoutes/WithoutLoginAccessRoutes";
import RoleBasedprojectRoutes from "./protectedRoutes/RoleBasedProtectedRoutes";

function App() {
  return (
    <UserContextProvider>
      <BrowserRouter>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route
            path="/login"
            element={
              <WithoutLoginAccessRoutes>
                <Login />
              </WithoutLoginAccessRoutes>
            }
          />
          <Route
            path="/register"
            element={
              <WithoutLoginAccessRoutes>
                <Register />
              </WithoutLoginAccessRoutes>
            }
          />
          <Route path="/find-work" element={<FindWork />} />
          <Route
            path="/project/:projectId"
            element={
              <RoleBasedprojectRoutes allowedRoles={["client", "freelancer"]}>
                <ProjectDetails />
              </RoleBasedprojectRoutes>
            }
          />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/find-talent" element={<FindTalent />} />
          <Route
            path="/become-freelancer"
            element={
              // <RoleBasedprojectRoutes allowedRoles={["client"]}>
              //   {" "}
              //   <BecomeFreelancer />
              // </RoleBasedprojectRoutes>
              <BecomeFreelancer />
            }
          />

          <Route
            path="/freelancer/:id"
            element={
              <RoleBasedprojectRoutes allowedRoles={["freelancer", "client"]}>
                <FreelancerProfile />
              </RoleBasedprojectRoutes>
            }
          />
          <Route
            path="/my-projects"
            element={
              <RoleBasedprojectRoutes allowedRoles={["client"]}>
                <MyProjects />
              </RoleBasedprojectRoutes>
            }
          />
          <Route
            path="/my-applications"
            element={
              <RoleBasedprojectRoutes allowedRoles={["freelancer"]}>
                <MyApplications />
              </RoleBasedprojectRoutes>
            }
          />
        </Routes>
      </BrowserRouter>
    </UserContextProvider>
  );
}
export default App;
