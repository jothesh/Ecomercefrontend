import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Modal } from "antd";
import Login from "./Login/Login";

function Header() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div>
      <header className="section-header">
        <section className="header-main border-bottom">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-2 col-4">Company Name</div>
              <div className="col-lg-6 col-sm-12">
                <form action="#" className="search">
                  <div className="input-group w-100">
                    <input type="text" className="form-control" placeholder="Search" aria-label="Search products" />
                    <div className="input-group-append">
                      <button className="btn btn-primary" type="submit" aria-label="Search">
                        <i className="fa fa-search" aria-hidden="true"></i>
                      </button>
                    </div>
                  </div>
                </form>
              </div>
              <div className="col-lg-4 col-sm-6 col-12">
                <div className="widgets-wrap float-md-right">
                  <div className="widget-header mr-3">
                    <span className="icon icon-sm rounded-circle border" aria-label="Shopping cart">
                      <i className="fa fa-shopping-cart" aria-hidden="true"></i>
                    </span>
                    <span className="badge badge-pill badge-danger notify">0</span>
                  </div>
                  <div className="widget-header icontext">
                    <button type="button" className="icon icon-sm rounded-circle border" onClick={() => setIsModalOpen(true)} aria-label="Sign in">
                      <i className="fa fa-user" aria-hidden="true"></i>
                    </button>
                    <div className="text">
                      <span className="text-muted">Welcome!</span>
                      <div>
                        <button type="button" className="btn btn-link p-0" onClick={() => setIsModalOpen(true)}>Sign in</button>
                        {" | "}
                        <Link to="/login">Register</Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <nav className="navbar navbar-main navbar-expand-lg navbar-light border-bottom">
          <div className="container">
            <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#main_nav" aria-controls="main_nav" aria-expanded="false" aria-label="Toggle navigation">
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="main_nav">
              <ul className="navbar-nav">
                <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
                <li className="nav-item"><span className="nav-link">About</span></li>
                <li className="nav-item"><span className="nav-link">Supermarket</span></li>
                <li className="nav-item"><span className="nav-link">Partnership</span></li>
                <li className="nav-item"><span className="nav-link">Baby &amp; Toys</span></li>
                <li className="nav-item"><span className="nav-link">Fitness sport</span></li>
                <li className="nav-item"><span className="nav-link">Clothing</span></li>
                <li className="nav-item"><span className="nav-link">Furniture</span></li>
                <li className="nav-item"><span className="nav-link">More</span></li>
              </ul>
            </div>
          </div>
        </nav>
      </header>
      <Modal open={isModalOpen} onCancel={() => setIsModalOpen(false)} footer={null}>
        <Login />
      </Modal>
    </div>
  );
}

export default Header;
