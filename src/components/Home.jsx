import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Link } from "react-router-dom";
import { Carousel } from "antd";

const Home = () => (
  <div>
    <Header />
    <section className="section-main bg padding-y">
      <div className="container">
        <div className="row">
          <div className="col-md-12">
            <Carousel autoplay>
              {[1, 2, 3, 4].map((slide) => (
                <div key={slide}>
                  <article className="banner-wrap">
                    <img src="assets/images/2.jpg" className="w-100 rounded" alt="" />
                  </article>
                </div>
              ))}
            </Carousel>
          </div>
        </div>
      </div>
    </section>

    <section className="section-name padding-y-sm">
      <div className="container">
        <header className="section-heading">
          <h3 className="section-title">CATEGORIES</h3>
        </header>
        <div className="row">
          <div className="col-md-3">
            <Link to="/product-view" className="card card-product-grid">
              <span className="img-wrap">
                <img src="assets/images/items/young-man-in-bright-fashion.jpg" alt="Men's shirt collection" />
              </span>
              <h4 className="title">SHIRTS</h4>
            </Link>
          </div>
          {[
            { image: "2.jpg", title: "Some item name here", price: "$280.00" },
            { image: "3.jpg", title: "Great product name here", price: "$56.00" },
            { image: "4.jpg", title: "Just another product name", price: "$179.00" },
            { image: "5.jpg", title: "Just another product name", price: "$179.00" },
            { image: "6.jpg", title: "Some item name here", price: "$280.00" },
            { image: "7.jpg", title: "Great product name here", price: "$56.00" },
            { image: "9.jpg", title: "Just another product name", price: "$179.00" },
          ].map((product) => (
            <div className="col-md-3" key={product.image}>
              <Link to="/product-view" className="card card-product-grid">
                <span className="img-wrap">
                  <img src={`assets/images/items/${product.image}`} alt={product.title} />
                </span>
                <span className="info-wrap">
                  <span className="title">{product.title}</span>
                  <span className="price mt-1">{product.price}</span>
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="section-name padding-y bg">
      <div className="container">
        <div className="row">
          <div className="col-md-6">
            <h3>Download app demo text</h3>
            <p>Get an amazing app to make your life easy</p>
          </div>
          <div className="col-md-6 text-md-right">
            <span><img src="assets/images/misc/appstore.png" height="40" alt="App Store" /></span>
            <span><img src="assets/images/misc/appstore.png" height="40" alt="App Store" /></span>
          </div>
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default Home;
