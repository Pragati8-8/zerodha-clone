import React from "react";

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2">To create a ticket, select a relevant topic</h1>
        
        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-plus-circle" aria-hidden="true"></i> Account Opening
          </h4>
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Online Account Opening</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Offline Account Opening</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Company, Partnership and HUF Account Opening</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>NRI Account Opening</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Charges at Zerodha</a><br />
        </div>

        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-user" aria-hidden="true"></i> Your Zerodha Account
          </h4>
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Login credentials</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Your Profile</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Settings and preferences</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Nomination</a><br />
        </div>

        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-chart-line" aria-hidden="true"></i> Trading and Markets
          </h4>
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Trading FAQ</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Kite</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Margins</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Product and order types</a><br />
        </div>

        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-wallet" aria-hidden="true"></i> Funds
          </h4>
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Fund withdrawal</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Adding funds</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>eMandates</a><br />
        </div>

        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-file-alt" aria-hidden="true"></i> Console
          </h4>
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Portfolio</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Reports</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Statements</a><br />
        </div>

        <div className="col-4 p-5 mt-2 mb-2">
          <h4 className="">
            <i className="fa fa-mobile" aria-hidden="true"></i> Mobile App
          </h4>
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Kite Mobile App</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Console Mobile App</a><br />
          <a href="" style={{ textDecoration: "none", lineHeight: "2.5" }}>Mobile app troubleshooting</a><br />
        </div>
      </div>
    </div>
  );
}

export default CreateTicket;
