import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pagesss/Dashboard';
import Login from './pagesss/login';
import Events from './pagesss/Events'
import Bookings from './pagesss/bookings'
import Category from './pagesss/category';

function Paths() {
    return (

    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Dashboard" element={<Dashboard />} />
       <Route path="/events" element={<Events />} />
        <Route path="/bookings" element={<Bookings />} />
         <Route path="/category" element={<Category />} />
    </Routes>
    </BrowserRouter>
    );
}
 
export default Paths;