import { Navigate, NavLink, Route, Routes } from "react-router-dom"
import LazyPage from "../pages/LazyPage"
import LazyPage3 from "../pages/LazyPage3"
import LazyPage2 from "../pages/LazyPage2"


const LazyLayout = () => {
  return (
    <div>
        <h1>LayLayout Page</h1>

        <ul>
            <li>
                <NavLink to="lazy1">Lazy1</NavLink>
            </li>

            <li>
                <NavLink to="lazy2">Lazy2</NavLink>
            </li>

            <li>
                <NavLink to="lazy2">Lazy2</NavLink>
            </li>
        </ul>

        <Routes>
            <Route path="laz1" element={ <LazyPage />} />
            <Route path="laz2" element={ <LazyPage2 />} />
            <Route path="laz3" element={ <LazyPage3 />} />

            {/* <Route path="*" element={ <div>Not found</div> } /> */}

            <Route path="*" element={<Navigate replace to="lazy1"/>}/>

        </Routes>
    </div>
  )
}

export default LazyLayout
