import { Route, Routes } from "react-router-dom";
import { AuthRoute, DashboardRoute } from "./routes";
import { useCookies } from "react-cookie";

const App = () => {
  const [cookies] = useCookies(['token'])
  return (
    <Routes>
      {cookies.token
        ? <Route path="/*" element={<DashboardRoute />} />
        : <Route path="/*" element={<AuthRoute />} />
      }
    </Routes>
  )
}

export default App
