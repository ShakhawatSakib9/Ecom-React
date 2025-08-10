import Header from './Header';
import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

function Protected(props) {
    const navigate = useNavigate();
    const Cmp = props.cmp;

    useEffect(() => {
        if (!localStorage.getItem('user-info')) {
            navigate('/login');
        }
    }, [navigate]);

    return (
        <div>
            <Cmp />
        </div>
    );
}

export default Protected;
