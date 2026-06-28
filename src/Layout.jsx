import { Outlet,Link } from "react-router-dom";
function Layout(){
return(
    <>
    <nav>
       <Link to="/">Home</Link> |{" "}
  <Link to="/about">About</Link> |{" "}
  <Link to="/contact">Contact</Link>

    </nav>
    <h2>Welcome to My Layout</h2>
    <hr/>
    <Outlet/>

    </>
);
}
export default Layout;