import { createBrowserRouter } from "react-router";
import { RootLayout } from "./components/RootLayout";
import { HomePage } from "./pages/HomePage";
import { EducationalContent } from "./pages/EducationalContent";
import { GetInvolvedPage } from "./pages/GetInvolvedPage";
import { StartDriveGuidancePage } from "./pages/StartDriveGuidancePage";
import { RegisterDrivePage } from "./pages/RegisterDrivePage";
import { ContactPage } from "./pages/ContactPage";
import { ProfileDashboard } from "./pages/ProfileDashboard";
import { NgoProfilePage } from "./pages/NgoProfilePage";
import { NgoDriveDetailsPage } from "./pages/NgoDriveDetailsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "educational-content", Component: EducationalContent },
      { path: "get-involved", Component: GetInvolvedPage },
      { path: "start-drive-guidance", Component: StartDriveGuidancePage },
      { path: "register-drive", Component: RegisterDrivePage },
      { path: "contact", Component: ContactPage },
      { path: "profile", Component: ProfileDashboard },
      { path: "ngo/:id", Component: NgoProfilePage },
      { path: "ngo/drive/:id", Component: NgoDriveDetailsPage },
    ],
  },
]);