import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom"

import logo from '../assets/react.svg';
import { routes } from "./routes";
import { Suspense } from "react";

export const Navigation = () => {
    return (
        <Suspense fallback={<h1>Loading...</h1>}>
            <BrowserRouter>
                <div className="main-layout">
                    <nav>
                        <img src={logo} alt="logo.svg" />
                        <ul>
                            {routes.map(({ name, path }) => (
                                <li key={path}>
                                    <NavLink to={path} className={({ isActive }) => isActive ? "nav-active" : ""}>
                                        {name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                    <Routes>
                        {
                            routes.map(({ path, component: Component }) => (
                                <Route key={path} path={path} element={<Component />} />
                            ))
                        }
                        {/* <Route path="/*" element={<h1>404 NOT FOUND</h1>} /> */}
                    </Routes>
                </div>
            </BrowserRouter >
        </Suspense>
    )
}
