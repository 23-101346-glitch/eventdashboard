import React from 'react';
import './chart1.css'

const Chart1 = (props) => {
    return ( <>
    <div className='chart1'>
        <h6 className='chartt'>{props.ctitle}</h6>
        <img className='chartp' src={props.chartp} alt="" />
    </div>
    </> );
}
 
export default Chart1;