import { Routes, Route } from "react-router";
import AppLayout from "./components/layout/AppLayout";
import HomePage from "./pages/HomePage";
import UsersPage from "./pages/UsersPage";
import NotFound from "./pages/NotFound";
function App() {

  return (
    <Routes>
      <Route path="*" element={<NotFound />} />

      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="users" element={<UsersPage />} />
      </Route>
    </Routes>
  )
}

export default App;
