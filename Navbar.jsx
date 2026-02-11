import "./Navbar.css";
import { Link } from "react-router-dom";
function Navbar() {
    return (
        <div id="nav">
            <h2>VamsiSolutions</h2>
            <div id="nav_links">

                
                    <Link to="/counter">Counter</Link>
                

                
                    <Link to="/bgChanger">bgChanger</Link>
                



               
                    <Link to="/inputHandler">inputHandler</Link>
              



            </div>
        </div>
    );
}
export default Navbar;