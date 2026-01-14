import React from "react";

const Restrcard = (props) => {
  const { resName, resprice, restime } = props;
  return (
    <div id="Restrocard">
      <div className="resimage">
        <img src="https://via.placeholder.com/150"></img>
      </div>
      <div className="resdetails">
        <h4>Name {props.resName}</h4>
        <h4>Rating</h4>
        <h4>Delivery Time {props.restime}</h4>
        <h4>Price {props.resprice}</h4>
      </div>
    </div>
  );
};

export default Restrcard;
