import React, { useEffect, useState } from 'react';
import './users.css';

import Nav from '../components/layout/nav';
import Addbt from '../components/common/addbt';
import Bookchart from '../components/common/bookchart';

import { supabase } from '../supabaseClient';

import u1 from '../assets/u1Container.png';
import u2 from '../assets/u2Container.png';
import u3 from '../assets/u3Container.png';
import u4 from '../assets/u4Container.png';

const Users = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const [editingId, setEditingId] = useState(null);
    const [editData, setEditData] = useState({
        email: '',
        role: '',
        status: ''
    });

    useEffect(() => {
        const fetchUsers = async () => {
            setLoading(true);

            const { data, error } = await supabase
                .from('users')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                console.error(error);
            } else {
                setUsers(data);
            }

            setLoading(false);
        };

        fetchUsers();
    }, []);

    const deleteUser = async (id) => {
        const { error } = await supabase
            .from('users')
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Delete error:', error.message);
            return;
        }

        setUsers(users.filter(user => user.id !== id));
    };

    const startEdit = (u) => {
        setEditingId(u.id);
        setEditData({
            email: u.email,
            role: u.role,
            status: u.status
        });
    };

    const handleChange = (e) => {
        setEditData({
            ...editData,
            [e.target.name]: e.target.value
        });
    };

    const saveEdit = async (id) => {
        const { error } = await supabase
            .from('users')
            .update(editData)
            .eq('id', id);

        if (error) {
            console.error(error);
            return;
        }

        setUsers(users.map(u =>
            u.id === id ? { ...u, ...editData } : u
        ));

        setEditingId(null);
    };

    return (
        <>
            <Nav />

            <section className='dbody'>

                <div className='eventsdiv1'>
                    <div className='titledivv'>
                        <h1>Categories Management</h1>
                        <h2>Organize events into categories</h2>
                    </div>

                    <Addbt bttext1='Add Users' />
                </div>

                
                <div className='bookingdiv11'>

                    <Bookchart
                        totalb='Total Bookings'
                        bnum={users.length}
                        biconb={u1}
                    />

                    <Bookchart
                        totalb='Confirmed'
                        bnum={6}
                        biconb={u2}
                    />

                    <Bookchart
                        totalb='Pending'
                        bnum={users.filter(b => b.status === "pending").length}
                        biconb={u3}
                    />

                    <Bookchart
                        totalb='Cancelled'
                        bnum={users.filter(b => b.status === "cancelled").length}
                        biconb={u4}
                    />

                </div>

            
                <div className='alleventstable'>

                    <div className='titleediv'>
                        <h6 className='chartt'>All Users</h6>
                    </div>

                    <table className='eventsTable'>

                        <thead>
                            <tr>
                                <th>Email</th>
                                <th>Role</th>
                                <th>Status</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>

                            {loading ? (
                                <tr><td colSpan="5">Loading...</td></tr>
                            ) : users.length === 0 ? (
                                <tr><td colSpan="5">No users</td></tr>
                            ) : (
                                users.map(u => (
                                    <tr key={u.id}>

                                        <td>
                                            {editingId === u.id ? (
                                                <input
                                                    name="email"
                                                    value={editData.email}
                                                    onChange={handleChange}
                                                />
                                            ) : (
                                                u.email
                                            )}
                                        </td>

                                        <td>
                                            {editingId === u.id ? (
                                                <input
                                                    name="role"
                                                    value={editData.role}
                                                    onChange={handleChange}
                                                />
                                            ) : (
                                                u.role
                                            )}
                                        </td>

                                        <td>
                                            {editingId === u.id ? (
                                                <input
                                                    name="status"
                                                    value={editData.status}
                                                    onChange={handleChange}
                                                />
                                            ) : (
                                                <span className={`status ${u.status}`}>
                                                    {u.status}
                                                </span>
                                            )}
                                        </td>

                                        <td>{u.created_at}</td>

                                        <td>
                                            <div className='actions'>

                                                {editingId === u.id ? (
                                                    <>
                                                        <span
                                                            className='editBtn'
                                                            onClick={() => saveEdit(u.id)}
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
                                                            onClick={() => startEdit(u)}
                                                        >
                                                            Edit
                                                        </span>

                                                        <span
                                                            className='deleteBtn'
                                                            onClick={() => deleteUser(u.id)}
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

export default Users;