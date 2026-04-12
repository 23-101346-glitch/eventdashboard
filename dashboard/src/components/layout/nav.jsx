import React, { useState } from 'react';
import './nav.css';

import Navtext from '../common/navtext';

import icon1 from '../../assets/Icon1.svg';
import icon2 from '../../assets/Icon2.png';
import icon3 from '../../assets/Icon3.svg';
import icon4 from '../../assets/Icon4.svg';
import icon5 from '../../assets/Icon5.svg';
import icon6 from '../../assets/Icon6.svg';
import icon7 from '../../assets/Icon7.svg';
import icon8 from '../../assets/Icon8.svg';
const Nav = () => {
  const [active, setActive] = useState('dashboard');

  return (
    <div className='navdiv'>
      
      <div className='adminnav'>
        <div className='adminnavdiv'>
          <div className='adminlogo'></div>
          <h6 className='admin'>Admin</h6>
        </div>
      </div>

      <div className='nav1'>

        <Navtext
          navtext="Dashboard"
          navicon={icon1}
          active={active === 'dashboard'}
          onClick={() => setActive('dashboard')}
        />
        <Navtext
          navtext="Events"
          navicon={icon2}
          active={active === 'Events'}
          onClick={() => setActive('Events')}
        />
         <Navtext
          navtext="Bookings"
          navicon={icon3}
          active={active === 'Bookings'}
          onClick={() => setActive('Bookings')}
        />
         <Navtext
          navtext="Categories"
          navicon={icon4}
          active={active === 'Categories'}
          onClick={() => setActive('Categories')}
        />
         <Navtext
          navtext="Users"
          navicon={icon5}
          active={active === 'Users'}
          onClick={() => setActive('Users')}
        />
         <Navtext
          navtext="Support Messages"
          navicon={icon6}
          active={active === 'Support Messages'}
          onClick={() => setActive('Support Messages')}
        />
         <Navtext
          navtext="Feedback / Reviews"
          navicon={icon7}
          active={active === 'Feedback / Reviews'}
          onClick={() => setActive('Feedback / Reviews')}
        />
         <Navtext
          navtext="Site Content"
          navicon={icon8}
          active={active === 'Site Content'}
          onClick={() => setActive('Site Content')}
        />
      </div>

    </div>
  );
};

export default Nav;