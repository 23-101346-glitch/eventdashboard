import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pagesss/Dashboard';
import Login from './pagesss/login';
import Events from './pagesss/Events'
import Bookings from './pagesss/bookings'
import Category from './pagesss/category';
import Users from './pagesss/users';
import Feedback from './pagesss/feedback';
import Sitecontent from './pagesss/sitecontent';
function Paths() {
    return (

    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Dashboard" element={<Dashboard />} />
       <Route path="/events" element={<Events />} />
        <Route path="/bookings" element={<Bookings />} />
         <Route path="/category" element={<Category />} />
         <Route path="/users" element={<Users />} />
         <Route path="/feedback" element={<Feedback />} />
         <Route path="/sitecontent" element={<Sitecontent />} />
    </Routes>
    </BrowserRouter>
    );
}
 
export default Paths;