import React from "react";
import { Bookmark } from "lucide-react";
// import './Card.css';

const Card = (props) => {
  return (
    <div className="parent">
      <div className="top">
        <img
          src={props.brandLogo} alt="nachioooooo"
        />
        <button>
          Save <Bookmark size={18} color="#444" />
        </button>
      </div>
      <div className="center">
          <h3>{props.company} <span>{props.datePosted}</span></h3>
        <h2>{props.post}</h2>
        <button>{props.tag1}</button>
        <button>{props.tag2}</button>
      </div>
      <div className="bottom">
        <h3>{props.pay}</h3>
        <br />
        <p>Mumbai,India</p>
        <button>Apply now </button>
      </div>
    </div>
  );
};

export default Card;
