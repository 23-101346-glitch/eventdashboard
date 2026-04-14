import React from 'react';
import './cat.css'

const Cat = (props) => {
    return ( <>
        <div className='catdiv'>
            <div className='catdiv2'>
                <div className='catdiv3'>
                    <img className='caticon' src={props.caticon} alt="" />
                    <div className='delteee'></div>
                </div>
                <h6 className='music'>{props.mus}</h6>
                <h5>{props.eve}</h5>
            </div>
        </div>
    </> );
}
 
export default Cat;