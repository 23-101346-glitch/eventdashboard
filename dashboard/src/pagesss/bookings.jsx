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

    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({});

    useEffect(() => {
        fetchBookings();
    }, []);

    const fetchBookings = async () => {

        setLoading(true);

        const { data, error } = await supabase
            .from('Allbookings')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) {
            setBookings([]);
        } else {
            setBookings(data || []);
        }

        setLoading(false);
    };

    const deleteBooking = async (id) => {

        const confirmDelete = window.confirm("Delete booking?");
        if (!confirmDelete) return;

        const { error } = await supabase
            .from('Allbookings')
            .delete()
            .eq('id', id);

        if (!error) {
            setBookings(bookings.filter(b => b.id !== id));
        }
    };


    const startEdit = (b) => {
        setEditingId(b.id);
        setEditData(b);
    };
    const handleChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };

    const saveEdit = async (id) => {

        const { error } = await supabase
            .from('Allbookings')
            .update({
                customer_name: editData.customer_name,
                event_name: editData.event_name,
                tickets: editData.tickets,
                price: editData.price,
                booking_date: editData.booking_date,
                status: editData.status
            })
            .eq('id', id);

        if (!error) {
            setEditingId(null);
            fetchBookings();
        }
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
                    <Bookchart totalb='Total Bookings' bnum={bookings.length} biconb={bb1} />
                    <Bookchart totalb='Confirmed' bnum={bookings.filter(b => b.status === "confirmed").length} biconb={bb2} />
                    <Bookchart totalb='Pending' bnum={bookings.filter(b => b.status === "pending").length} biconb={bb3} />
                    <Bookchart totalb='Cancelled' bnum={bookings.filter(b => b.status === "cancelled").length} biconb={bb4} />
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
                                <th>Date</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr><td colSpan="7">Loading...</td></tr>
                            ) : bookings.length === 0 ? (
                                <tr><td colSpan="7">No bookings</td></tr>
                            ) : (
                                bookings.map(b => (
                                    <tr key={b.id}>

                                        <td>
                                            {editingId === b.id ? (
                                                <input
                                                    name="username"
                                                    value={editData.username}
                                                    onChange={handleChange}
                                                />
                                            ) : b.username}
                                        </td>

                                        <td>
                                            {editingId === b.id ? (
                                                <input
                                                    name="event_name"
                                                    value={editData.event_name}
                                                    onChange={handleChange}
                                                />
                                            ) : b.event_name}
                                        </td>

                                        <td>
                                            {editingId === b.id ? (
                                                <input
                                                    name="tickets"
                                                    value={editData.tickets}
                                                    onChange={handleChange}
                                                />
                                            ) : b.tickets}
                                        </td>

                                        <td>
                                            {editingId === b.id ? (
                                                <input
                                                    name="price"
                                                    value={editData.price}
                                                    onChange={handleChange}
                                                />
                                            ) : `$${b.price}`}
                                        </td>

                                        <td>
                                            {editingId === b.id ? (
                                                <input
                                                    name="booking_date"
                                                    value={editData.booking_date}
                                                    onChange={handleChange}
                                                />
                                            ) : b.booking_date}
                                        </td>

                                        <td>
                                            {editingId === b.id ? (
                                                <input
                                                    name="status"
                                                    value={editData.status}
                                                    onChange={handleChange}
                                                />
                                            ) : (
                                                <span className={`status ${b.status}`}>
                                                    {b.status}
                                                </span>
                                            )}
                                        </td>

                                        <td>
                                            <div className='actions'>

                                                {editingId === b.id ? (
                                                    <>
                                                        <span
                                                            className='editBtn'
                                                            onClick={() => saveEdit(b.id)}
                                                        >
                                                            Save
                                                        </span>

                                                        <span
                                                            className='deleteBtn'
                                                            onClick={() => setEditingId(null)}
                                                        >
                                                            Cancel
                                                        </span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span className='viewBtn'>View</span>

                                                        <span
                                                            className='editBtn'
                                                            onClick={() => startEdit(b)}
                                                        >
                                                            Edit
                                                        </span>

                                                        <span
                                                            className='deleteBtn'
                                                            onClick={() => deleteBooking(b.id)}
                                                        >
                                                            Delete
                                                        </span>
                                                    </>
                                                )}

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