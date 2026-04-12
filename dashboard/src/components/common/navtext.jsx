import React from 'react';
import './navtext.css';

const Navtext = (props) => {
  return (
    <div
      className={`navtextdiv ${props.active ? 'active' : ''}`}
      onClick={props.onClick}
    >
      <img className='navtexticon' src={props.navicon} alt="" />
      <h6 className='navtext1'>{props.navtext}</h6>
    </div>
  );
};

export default Navtext;