import React from "react";
function Footer () {
    return (
        <footer className="section-footer border-top bg">
        <div className="container">
          <section className="footer-top  padding-y">
            <div className="row">
              <aside className="col-md col-6">
                <h6 className="title">Brands</h6>
                <ul className="list-unstyled">
                  <li> <span>Adidas</span></li>
                  <li> <span>Puma</span></li>
                  <li> <span>Reebok</span></li>
                  <li> <span>Nike</span></li>
                </ul>
              </aside>
              <aside className="col-md col-6">
                <h6 className="title">Company</h6>
                <ul className="list-unstyled">
                  <li> <span>About us</span></li>
                  <li> <span>Career</span></li>
                  <li> <span>Find a store</span></li>
                  <li> <span>Rules and terms</span></li>
                  <li> <span>Sitemap</span></li>
                </ul>
              </aside>
              <aside className="col-md col-6">
                <h6 className="title">Help</h6>
                <ul className="list-unstyled">
                  <li> <span>Contact us</span></li>
                  <li> <span>Money refund</span></li>
                  <li> <span>Order status</span></li>
                  <li> <span>Shipping info</span></li>
                  <li> <span>Open dispute</span></li>
                </ul>
              </aside>
              <aside className="col-md col-6">
                <h6 className="title">Account</h6>
                <ul className="list-unstyled">
                  <li> <span> User Login </span></li>
                  <li> <span> User register </span></li>
                  <li> <span> Account Setting </span></li>
                  <li> <span> My Orders </span></li>
                </ul>
              </aside>
              <aside className="col-md">
                <h6 className="title">Social</h6>
                <ul className="list-unstyled">
                  <li><span> <i className="fab fa-facebook"></i> Facebook </span></li>
                  <li><span> <i className="fab fa-twitter"></i> Twitter </span></li>
                  <li><span> <i className="fab fa-instagram"></i> Instagram </span></li>
                  <li><span> <i className="fab fa-youtube"></i> Youtube </span></li>
                </ul>
              </aside>
            </div> 
          </section>	

          <section className="footer-bottom row">
            <div className="col-md-2">
              <p className="text-muted">   2021 Company name </p>
            </div>
            <div className="col-md-8 text-md-center">
              <span  className="px-2">info@com</span>
              <span  className="px-2">+000-000-0000</span>
              <span  className="px-2">Street name 123, ABC</span>
            </div>
            <div className="col-md-2 text-md-right text-muted">
              <i className="fab fa-lg fa-cc-visa"></i> 
              <i className="fab fa-lg fa-cc-paypal"></i> 
              <i className="fab fa-lg fa-cc-mastercard"></i>
            </div>
          </section>
        </div>
        </footer>

    )
}
export default Footer;