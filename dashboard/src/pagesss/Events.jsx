import React, { useEffect, useState } from 'react';
import './Events.css';

import Nav from '../components/layout/nav';
import Addbt from '../components/common/addbt';

import { supabase } from '../supabaseClient';

const Events = () => {

    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEvents();
    }, []);

    // FETCH EVENTS
    const fetchEvents = async () => {

        setLoading(true);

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

        setLoading(false);
    };

    // DELETE EVENT
    const deleteEvent = async (id) => {

        const confirmDelete = window.confirm("Are you sure you want to delete this event?");
        if (!confirmDelete) return;

        const { error } = await supabase
            .from('Event')
            .delete()
            .eq('id', id);

        if (error) {
            console.log("Delete error:", error);
        } else {
            setEvents(events.filter((e) => e.id !== id));
        }
    };

    return (
        <>
            <Nav />

            <section className='dbody'>

                <div className='eventsdiv1'>
                    <div className='titledivv'>
                        <h1>Events Management</h1>
                        <h2>Manage all events and create new ones</h2>
                    </div>

                    <Addbt bttext1='Add Event' />
                </div>

                <div className='alleventstable'>

                    <div className='titleediv'>
                        <h6 className='chartt'>All Events</h6>
                    </div>

                    <table className='eventsTable'>

                        <thead>
                            <tr>
                                <th>Event</th>
                                <th>Category</th>
                                <th>Date</th>
                                <th>Location</th>
                                <th>Price</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr>
                                    <td colSpan="7">Loading...</td>
                                </tr>

                            ) : events.length === 0 ? (
                                <tr>
                                    <td colSpan="7">No events found</td>
                                </tr>

                            ) : (
                                events.map((e) => (
                                    <tr key={e.id}>

                                        <td>{e.event_name}</td>
                                        <td>{e.category}</td>
                                        <td>{e.date}</td>
                                        <td>{e.location}</td>
                                        <td>${e.price}</td>

                                        <td className={`status ${e.status}`}>
                                            {e.status}
                                        </td>

                                        <td>
                                            <div className='actions'>

                                                <span className='viewBtn'>
                                                    View
                                                </span>

                                                <span className='editBtn'>
                                                    Edit
                                                </span>

                                                <span
                                                    className='deleteBtn'
                                                    onClick={() => deleteEvent(e.id)}
                                                >
                                                    Delete
                                                </span>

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

export default Events;