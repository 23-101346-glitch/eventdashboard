import React, { useEffect, useState } from 'react';
import './bookings.css';

import Nav from '../components/layout/nav';
import Bookchart from '../components/common/bookchart';

import { supabase } from '../supabaseClient';

import bb1 from '../assets/b1Container.png';
import bb2 from '../assets/b2Container.png';
import bb3 from '../assets/b3Container.png';
import bb4 from '../assets/b4Container.png';

const Bookings = () => {

    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {
        setLoading(true);

        const { data, error } = await supabase
            .from('Bookings')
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

    return (
        <>
            <Nav />

            <section className='dbody'>

                <div className='titledivv'>
                    <h1>Bookings Management</h1>
                    <h2>Manage and track all event bookings</h2>
                </div>

               
                <div className='bookingdiv11'>
                    <Bookchart
                        totalb='Total Bookings'
                        bnum='5'
                        biconb={bb1}
                    />

                    <Bookchart
                        totalb='Confirmed'
                        bnum='2'
                        biconb={bb2}
                    />

                    <Bookchart
                        totalb='Pending'
                        bnum='6'
                        biconb={bb3}
                    />

                    <Bookchart
                        totalb='Cancelled'
                        bnum='2'
                        biconb={bb4}
                    />
                </div>

                
                <div className='alleventstable'>

                    <div className='titleediv'>
                        <h6 className='chartt'>All Bookings</h6>
                    </div>

                    <table className='eventsTable'>
                        <thead>
                            <tr>
                                <th>Customer</th>
                                <th>Event</th>
                                <th>Tickets</th>
                                <th>Price</th>
                                <th>Booking Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td colSpan="7">Loading...</td>
                                </tr>
                            ) : bookings.length === 0 ? (
                                <tr>
                                    <td colSpan="7">No bookings found</td>
                                </tr>
                            ) : (
                                bookings.map((b) => (
                                    <tr key={b.id}>
                                        <td>{b.customer_name}</td>
                                        <td>{b.event_name}</td>
                                        <td>{b.tickets}</td>
                                        <td>${b.price}</td>
                                        <td>{b.booking_date}</td>

                                        <td className={`status ${b.status}`}>
                                            {b.status}
                                        </td>

                                        <td>
                                            <div className='actions'>
                                                <span className='viewBtn'>View</span>
                                                <span className='editBtn'>Edit</span>
                                                <span className='deleteBtn'>Delete</span>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}

                        </tbody>

                    </table>

                </div>

            </section>
        </>
    );
};

export default Bookings;