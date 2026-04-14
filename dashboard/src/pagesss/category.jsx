import React from 'react';
import './category.css'
import Nav from '../components/layout/nav';
import Addbt from '../components/common/addbt';
import Cat from '../components/common/cat';
import cat1 from '../assets/cat1Container.png'
import cat2 from '../assets/cat2Container.png'
import cat3 from '../assets/cat3Container.png'
import cat4 from '../assets/cat4Container.png'
import cat5 from '../assets/cat5Container.png'
import cat6 from '../assets/cat6Container.png'
const Category = () => {
    return ( <>
    <Nav />
     <section className='dbody'>
        <div className='eventsdiv1'>
            <div className='titledivv'>
                <h1>Categories Management</h1>
                <h2>Organize events into categories</h2>
             </div>

            <Addbt bttext1='Add Category' />
        </div>
        <div className='catdd'>
            <Cat 
            caticon={cat1}
            mus='Music'
            eve='42 events'/>
            <Cat 
            caticon={cat2}
            mus='Conference'
            eve='18 events'/>
            <Cat 
            caticon={cat3}
            mus='Sports'
            eve='25 events'/>
        </div>
          <div className='catdd'>
            <Cat 
            caticon={cat4}
            mus='Food & Drink'
            eve='15 events'/>
            <Cat 
            caticon={cat5}
            mus='Arts'
            eve='22'/>
            <Cat 
            caticon={cat6}
            mus='Theater'
            eve='12 events'/>
        </div>
     </section>

    </> );
}
 
export default Category;