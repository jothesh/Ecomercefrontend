import React from "react";
import "./Cardviewrow.css";
import { shopData } from "./ShopData";
import styled from "@emotion/styled";

function Cardviewrow() {
  const AddButton = styled.div`
    background: #60c95d;
  `;

  return (
    <div className="container d-flex justify-content-center mt-50 mb-50 card-view-row">
      <div className="row">
        {shopData.map((data) => (
          <div className="col-md-4 mt-2" key={data.name}>
            <div className="card">
              <div className="card-body">
                <div className="card-img-actions">
                  <img
                    src={data.imageUrl}
                    className="card-img img-fluid"
                    width="96"
                    height="350"
                    alt={data.name}
                  />
                </div>
              </div>

              <div className="card-body bg-light text-center">
                <div className="mb-2">
                  <h6 className="font-weight-semibold mb-2">
                    <span className="text-default mb-2">{data.name}</span>
                  </h6>
                  <span className="text-muted">{data.name}</span>
                </div>

                <h3 className="mb-0 font-weight-semibold">${data.price}</h3>

                <div aria-label="4 out of 5 stars">
                  <i className="fa fa-star star" />
                  <i className="fa fa-star star" />
                  <i className="fa fa-star star" />
                  <i className="fa fa-star star" />
                </div>

                <div className="text-muted mb-3">34 reviews</div>
                <AddButton aria-hidden="true">
                  <p>+</p>
                </AddButton>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cardviewrow;
