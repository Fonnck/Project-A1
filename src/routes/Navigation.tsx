import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom"
import logo from '../assets/react.svg';


export const Navigation = () => {
    return (
        <BrowserRouter>
            <div className="main-layout">
                <nav>
                    <img src={logo} alt="logo.svg" />
                    <ul>
                        <li>
                            <NavLink to="/home" className={({ isActive }) => isActive ? "nav-active" : ""}>
                                Home
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/about" className={({ isActive }) => isActive ? "nav-active" : ""}
                            >
                                About
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/users" className={({ isActive }) => isActive ? "nav-active" : ""} >
                                Users
                            </NavLink>
                        </li>
                    </ul>
                </nav>
                <Routes>
                    <Route path="/home" element={<div>Home Page</div>} />
                    <Route path="/about" element={<div>About Page</div>} />
                    <Route path="/users" element={<div>Users Page</div>} />
                    <Route path="/*" element={<div>404 Not Found</div>} />
                </Routes>
            </div>
        </BrowserRouter >
    )
}
