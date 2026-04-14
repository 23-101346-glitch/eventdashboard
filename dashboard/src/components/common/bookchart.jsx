import React from 'react';
import './bookchart.css'

const Bookchart = (props) => {
    return ( <>
    <div className='booktable'>
        <div className='booktable1'>
            <div className='bt22'>
                <h6 className='totalbook'>{props.totalb}</h6>
                <h6 className='bnum'>{props.bnum}</h6>
            </div>
        <img className='bicont' src={props.biconb} alt="" />
        </div>
    </div>
    </> );
}
 
export default Bookchart;