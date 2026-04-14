import React from 'react';
import './addbt.css'

const Addbt = (props) => {
    return (<>
    <div className='addbt'>
        <div className='plus'></div>
        <h6 className='bttext1'>{props.bttext1}</h6>
    </div>
    </>  );
}
 
export default Addbt;