function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg py-3" style={{backgroundColor:"#8FA63B"}}>
      <div className="container">
        <a className="navbar-brand text-white fs-3" href="#">SoftSkin</a>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><a className="nav-link text-white" href="#">Learn</a></li>
            <li className="nav-item"><a className="nav-link text-white" href="#">Explore</a></li>
            <li className="nav-item"><a className="nav-link text-white" href="#">Contact</a></li>
          </ul>

          <ul className="navbar-nav align-items-center">
            <li className="nav-item me-3">
              <a className="nav-link text-white position-relative" href="#">
                <i className="bi bi-cart3"></i> Cart
              </a>
            </li>

            <li className="nav-item me-3">
              <a className="nav-link text-white d-flex align-items-center" href="#">
                <i className="bi bi-globe-americas"></i>EN
              </a>
            </li>

            <li className="nav-item dropdown">
              <a className="nav-link dropdown-toggle text-white" href="#" data-bs-toggle="dropdown">
                Logged in as Samer
              </a>
              <ul className="dropdown-menu dropdown-menu-end">
                <li><a className="dropdown-item" href="#">Profile</a></li>
                <li><a className="dropdown-item" href="#">Settings</a></li>
                <li><hr className="dropdown-divider" /></li>
                <li><a className="dropdown-item" href="#">Logout</a></li>
              </ul>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
