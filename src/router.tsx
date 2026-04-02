import { createBrowserRouter } from "react-router";
import { UsersPage } from "./pages/UsersPage";
import { UserDetailsPage } from "./pages/UserDetailsPage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <UsersPage />,
  },
  {
    path: "/users/:id",
    element: <UserDetailsPage />,
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
