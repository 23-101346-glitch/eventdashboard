import React from 'react';
import './infolog.css'

const Infolog = (props) => {
    return ( <>
    <div className='infologdiv'>
        <h6 className='infot'>{props.infot}</h6>
        <div className='infodivv'>
            <h6 className='infott'>{props.infott}</h6>
        </div>

    </div>
    </> );
}
 
export default Infolog;