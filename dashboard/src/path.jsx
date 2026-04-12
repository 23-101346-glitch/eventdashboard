import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pagesss/Dashboard';
import Login from './pagesss/login';


function Paths() {
    return (

    <BrowserRouter>
    <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Dashboard" element={<Dashboard />} />
       

    </Routes>
    </BrowserRouter>
    );
}
 
export default Paths;