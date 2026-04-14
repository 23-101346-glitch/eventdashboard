import React from 'react';
import './insights.css'

const Insights = (props) => {
    return ( <>
    <div className='insightss'>
        <div className='i1'>
            <div className='i2'>
                <h6 className='itext'>{props.itext}</h6>
                <img className='iicon' src={props.inicon} alt="" />
            </div>
            <h6 className='total'>{props.total}</h6>
            <div className='insightpprcent'>
                <div className='high'></div>
                <h6 className='precent'>{props.precent}</h6>
            </div>
            <h6 className='month'>{props.month}</h6>
        </div>
    </div>
    </> );
}
 
export default Insights;