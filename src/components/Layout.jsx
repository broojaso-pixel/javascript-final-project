import { Outlet } from "react-router-dom";
import Nav from "./Nav.jsx";

function Layout() {
  return (
    <>
      <Nav />

      <Outlet />

      <footer>
        <p>Created by Simplified. Powered by OMDBapi.</p>
      </footer>
    </>
  );
}

export default Layout;