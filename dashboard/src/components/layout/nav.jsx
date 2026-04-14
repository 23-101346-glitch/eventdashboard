import React from 'react';
import './nav.css';
import { useNavigate, useLocation } from 'react-router-dom';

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
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const goTo = (path) => {
    navigate(path);
  };

  return (
    <>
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
            active={isActive('/dashboard')}
            onClick={() => goTo('/dashboard')}
          />

          <Navtext
            navtext="Events"
            navicon={icon2}
            active={isActive('/events')}
            onClick={() => goTo('/events')}
          />

          <Navtext
            navtext="Bookings"
            navicon={icon3}
            active={isActive('/bookings')}
            onClick={() => goTo('/bookings')}
          />

          <Navtext
            navtext="Categories"
            navicon={icon4}
            active={isActive('/categories')}
            onClick={() => goTo('/categories')}
          />

          <Navtext
            navtext="Users"
            navicon={icon5}
            active={isActive('/users')}
            onClick={() => goTo('/users')}
          />

          <Navtext
            navtext="Support Messages"
            navicon={icon6}
            active={isActive('/support')}
            onClick={() => goTo('/support')}
          />

          <Navtext
            navtext="Feedback / Reviews"
            navicon={icon7}
            active={isActive('/feedback')}
            onClick={() => goTo('/feedback')}
          />

          <Navtext
            navtext="Site Content"
            navicon={icon8}
            active={isActive('/content')}
            onClick={() => goTo('/content')}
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
    </>
  );
};

export default Nav;