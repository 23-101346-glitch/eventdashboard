import React, { useEffect, useState } from 'react';
import './feedback.css';

import Nav from '../components/layout/nav';
import Bookchart from '../components/common/bookchart';

import { supabase } from '../supabaseClient';

import f1 from '../assets/f1Container.png';
import f2 from '../assets/f2Container.png';
import f3 from '../assets/f3Container.png';
import f4 from '../assets/f4Container.png';

const Feedback = () => {

    const [feedback, setFeedback] = useState([]);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const fetchFeedback = async () => {
            setLoading(true);

            const { data, error } = await supabase
                .from('feedback')
                .select('*')
                .order('created_at', { ascending: false });

            if (error) {
                console.error(error);
            } else {
                setFeedback(data);
            }

            setLoading(false);
        };

        fetchFeedback();
    }, []);

    const deleteFeedback = async (id) => {
        const { error } = await supabase
            .from('feedback')
            .delete()
            .eq('id', id);

        if (error) {
            console.error('Delete error:', error.message);
            return;
        }

        setFeedback(prev => prev.filter(f => f.id !== id));
    };
    const totalReviews = feedback.length;

    const averageRating =
        feedback.length > 0
            ? (feedback.reduce((sum, f) => sum + (f.rating || 0), 0) / feedback.length).toFixed(1)
            : 0;

    const fiveStars = feedback.filter(f => f.rating === 5).length;
    const lowRated = feedback.filter(f => f.rating <= 2).length;

    return (
        <>
            <Nav />

            <section className='dbody'>

                <div className='titledivv'>
                    <h1>Feedback & Reviews</h1>
                    <h2>Monitor and manage event reviews</h2>
                </div>
                <div className='bookingdiv11'>

                    <Bookchart totalb='Total Reviews' bnum={totalReviews} biconb={f1} />
                    <Bookchart totalb='Average Rating' bnum={averageRating} biconb={f2} />
                    <Bookchart totalb='5 Star Reviews' bnum={fiveStars} biconb={f3} />
                    <Bookchart totalb='Low Rated (1-2★)' bnum={lowRated} biconb={f4} />

                </div>
                <div className='feedbacklist'>

                    {loading ? (
                        <div className='empty'>Loading...</div>
                    ) : feedback.length === 0 ? (
                        <div className='empty'>No feedback yet</div>
                    ) : (
                        feedback.map(f => (
                            <div className='feedbackdiv' key={f.id}>
                                <div className='feedbacktop'>

                                    <h3>{f.user_email}</h3>

                                    <div className='feedbackactions'>

                                        <span className='starss'>
                                            {"⭐".repeat(f.rating)}
                                        </span>

                                        <button
                                            className='deleteIcon'
                                            onClick={() => deleteFeedback(f.id)}
                                        >
                                            🗑
                                        </button>

                                    </div>

                                </div>
                                <p className='feedbackcomment'>
                                    {f.comment}
                                </p>
                                <small className='feedbackdate'>
                                    {new Date(f.created_at).toLocaleDateString('en-GB')}
                                </small>

                            </div>
                        ))
                    )}

                </div>

            </section>
        </>
    );
};

export default Feedback;