import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom"
import { LazyPage1, LazyPage2, LazyPage3 } from "../lazy-module/pages";

import logo from '../assets/react.svg';

export const Navigation = () => {
    return (
        <BrowserRouter>
            <div className="main-layout">
                <nav>
                    <img src={logo} alt="logo.svg" />
                    <ul>
                        <li>
                            <NavLink to="/lazy-page1" className={({ isActive }) => isActive ? "nav-active" : ""}>
                                LazyPage1
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/lazy-page2" className={({ isActive }) => isActive ? "nav-active" : ""}
                            >
                                LazyPage2
                            </NavLink>
                        </li>
                        <li>
                            <NavLink to="/lazy-page3" className={({ isActive }) => isActive ? "nav-active" : ""} >
                                LazyPage3
                            </NavLink>
                        </li>
                    </ul>
                </nav>
                <Routes>
                    <Route path="/lazy-page1" element={<LazyPage1 />} />
                    <Route path="/lazy-page2" element={<LazyPage2 />} />
                    <Route path="/lazy-page3" element={<LazyPage3 />} />
                    <Route path="/*" element={<div>404 Not Found</div>} />
                </Routes>
            </div>
        </BrowserRouter >
    )
}
