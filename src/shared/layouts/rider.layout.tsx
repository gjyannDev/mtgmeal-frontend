import { Outlet } from "react-router-dom";

export default function RiderLayout() {
  return (
    <div>
      <h1>Rider Dashboard</h1>
      <Outlet />
    </div>
  )
}
