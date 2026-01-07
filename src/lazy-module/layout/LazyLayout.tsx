import { NavLink, Route, Routes } from 'react-router-dom';
import { LazyPage1, LazyPage2, LazyPage3 } from '../pages';



export const LazyLayout = () => {
    return (
        <div>
            <h1>LazyLayout</h1>
            <ul>
                <li>
                    <NavLink to="lazy-page1">
                        Lazy Page 1
                    </NavLink>
                </li>
                <li>
                    <NavLink to="lazy-page2">
                        Lazy Page 2
                    </NavLink>
                </li>
                <li>
                    <NavLink to="lazy-page3">
                        Lazy Page 3
                    </NavLink>
                </li>
            </ul>
            <Routes>
                <Route path='lazy-page1' element={<LazyPage1 />} />
                <Route path='lazy-page2' element={<LazyPage2 />} />
                <Route path='lazy-page3' element={<LazyPage3 />} />

                {/* <Route path='/*' element={<Navigate to="/lazy-page1" replace />} /> */}
                {/* <Route path='/*' element={<h1>404 not found</h1>} /> */}
            </Routes>
        </div>
    )
}
export default LazyLayout;