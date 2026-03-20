import { Outlet } from "react-router-dom";

export default function DefaultLayout() {
  return (
    <div>
      <h1>My Movies App</h1>
      <Outlet />
    </div>
  );
}
