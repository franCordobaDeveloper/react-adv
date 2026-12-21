import { BrowserRouter as Router, Routes, Route, NavLink, Navigate } from 'react-router-dom'
import logo from '../logo.svg'
import LazyPage from '../01-lazyload/pages/LazyPage'
import LazyPage2 from '../01-lazyload/pages/LazyPage2'
import LazyPage3 from '../01-lazyload/pages/LazyPage3'

export const Navigation = () => {
  return (
    <Router>
      <div className="main-layout">
        <nav>
          <img src={logo} alt="React Logo" />
          <ul>
            <li>
              <NavLink to="/lazy1" className={({ isActive }) => isActive ? 'nav-active' : ''}>lazy1</NavLink>
            </li>
            <li>
              <NavLink to="/lazy2" className={({ isActive }) => isActive ? 'nav-active' : ''}>lazy2</NavLink>
            </li>
            <li>
              <NavLink to="/lazy3" className={({ isActive }) => isActive ? 'nav-active' : ''}>Lazy3</NavLink>
            </li>
          </ul>
        </nav>

        <Routes>
          <Route path="/lazy1" element={ <LazyPage /> } />
          <Route path="/lazy2" element={<LazyPage2 />} />
          <Route path="/lazy3" element={<LazyPage3 />} />
        
          <Route  path='/*'  element={ <Navigate to="/laxy1"/> } /> 
        </Routes>
      </div>
    </Router>
  )
}
