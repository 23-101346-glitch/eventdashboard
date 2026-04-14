import React, { useEffect, useState } from 'react';
import './Dashboard.css';

import Nav from '../components/layout/nav';
import Insights from '../components/common/insights';
import Chart1 from '../components/common/chart1';

import { supabase } from '../supabaseClient';

import z1 from '../assets/insights1Container.png';
import z2 from '../assets/ins2Container.png';
import z3 from '../assets/in3Container.png';
import z4 from '../assets/in4Container.png';

import c1 from '../assets/c1Group 3.png';
import c2 from '../assets/cc2Group 4.png';

const Dashboard = () => {
    const [bookings, setBookings] = useState([]);
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
        fetchEvents(); 
    }, []);

    const fetchBookings = async () => {
        setLoading(true);

        const { data, error } = await supabase
            .from('Allbookings')
            .select('*')
            .order('created_at', { ascending: false });

        console.log("BOOKINGS:", data, error);

        if (error) {
            setBookings([]);
        } else {
            setBookings(data || []);
        }

        setLoading(false);
    };

    const fetchEvents = async () => {
        const { data, error } = await supabase
            .from('Event') 
            .select('*')
            .order('created_at', { ascending: false });

        console.log("EVENTS:", data, error);

        if (error) {
            setEvents([]);
        } else {
            setEvents(data || []);
        }
    };

    return (
        <>
            <Nav />

            <section className='dbody'>

                <div className='titledivv'>
                    <h1>Dashboard Overview</h1>
                    <h2>Welcome back! Here's what's happening with your events.</h2>
                </div>

                <div className='insightsdiv'>
                    <Insights 
                    itext='Total Events' 
                    inicon={z1} 
                    total='156' 
                    precent='+12%' 
                    month='from last month' 
                    />
                    <Insights 
                    itext='Total Bookings' 
                    inicon={z2} 
                    total='3,842' 
                    precent='+23%' 
                    month='from last month' />
                    <Insights 
                    itext='Total Users' 
                    inicon={z3} 
                    total='12,345' 
                    precent='+8%' 
                    month='from last month' 
                    />
                    <Insights 
                    itext='Revenue' 
                    inicon={z4} 
                    total='$234,567' 
                    precent='+18%' 
                    month='from last month' 
                    />
                </div>

                <div className='charts'>
                    <Chart1 
                    ctitle='Bookings Over Time' 
                    chartp={c1} 
                    />
                    <Chart1 
                    ctitle='Revenue Over Time' 
                    chartp={c2} 
                    />
                </div>

                <div className='charts'>

                  
                    <div className='chart1'>
                        <h6 className='chartt'>Recent Bookings</h6>

                        <table className='bookingTable'>
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Event</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="4">Loading...</td></tr>
                                ) : bookings.length === 0 ? (
                                    <tr><td colSpan="4">No bookings found</td></tr>
                                ) : (
                                    bookings.map((b) => (
                                        <tr key={b.id}>
                                            <td>{b.username}</td>
                                            <td>{b.event_name}</td>
                                            <td>${b.price}</td>
                                            <td className={`status ${b.status}`}>
                                                {b.status}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    
                    <div className="chart1">
                        <h6 className="chartt">Recent Events</h6>

                        <table className="bookingTable">
                            <thead>
                                <tr>
                                    <th>Event</th>
                                    <th>Category</th>
                                    <th>Date</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="4">Loading...</td></tr>
                                ) : events.length === 0 ? (
                                    <tr><td colSpan="4">No events found</td></tr>
                                ) : (
                                    events.map((e) => (
                                        <tr key={e.id}>
                                            <td>{e.event_name}</td>
                                            <td>{e.category}</td>
                                            <td>{e.date}</td>
                                            <td className={`status ${e.status}`}>
                                                {e.status}
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>

                        </table>
                    </div>

                </div>
                <div className='ratingdiv'>
                    <div className='rd1'>
                        <div className='ricon'></div>
                        <div className='rd2'>
                            <h6 className='av'>Average Event Rating</h6>
                            <div className='startsdiv'>
                                <h6 className='four'>4.8</h6>
                                <div className='stars'></div>
                            </div>
                            <h6 className='av'>Based on 2,847 reviews</h6>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Dashboard;