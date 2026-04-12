import React, { useState } from 'react';
import './nav.css';
import { useNavigate } from 'react-router-dom';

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
  const navigate = useNavigate();

  return (
    <nav>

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
            active={active === 'events'}
            onClick={() => setActive('events')}
          />

          <Navtext
            navtext="Bookings"
            navicon={icon3}
            active={active === 'bookings'}
            onClick={() => setActive('bookings')}
          />

          <Navtext
            navtext="Categories"
            navicon={icon4}
            active={active === 'categories'}
            onClick={() => setActive('categories')}
          />

          <Navtext
            navtext="Users"
            navicon={icon5}
            active={active === 'users'}
            onClick={() => setActive('users')}
          />

          <Navtext
            navtext="Support Messages"
            navicon={icon6}
            active={active === 'support'}
            onClick={() => setActive('support')}
          />

          <Navtext
            navtext="Feedback / Reviews"
            navicon={icon7}
            active={active === 'feedback'}
            onClick={() => setActive('feedback')}
          />

          <Navtext
            navtext="Site Content"
            navicon={icon8}
            active={active === 'content'}
            onClick={() => setActive('content')}
          />

        </div>
      </div>

      <div className='nav2'>

        <div className='noti'></div>

        <div className='profilediv'>
          <div className='pfp'></div>
          <div className='pfdiv'>
            <h4>Admin User</h4>
            <h6 className='emaill'>admin@eventix.com</h6>
          </div>
        </div>

        <div
          className='logout'
          onClick={() => navigate('/')}
        ></div>

      </div>

    </nav>
  );
};

export default Nav;