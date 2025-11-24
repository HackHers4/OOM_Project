import React, { useState } from 'react';
import AuthForm from '../components/AuthForm';

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        backgroundColor: '#f0f2f5',
    },
    card: {
        backgroundColor: 'white',
        padding: '30px 40px',
        borderRadius: '8px',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
        width: '350px',
    },
    header: {
        textAlign: 'center',
        marginBottom: '20px',
        color: '#333',
    },
    toggle: {
        textAlign: 'center',
        marginTop: '20px',
        fontSize: '14px',
    },
    link: {
        color: '#007bff',
        cursor: 'pointer',
        marginLeft: '5px',
    }
};

const AuthPage = ({ onLoginSuccess }) => {
    const [isRegister, setIsRegister] = useState(false);
    
    const handleAuthSubmit = (action) => {
        // Based on Activity Diagram: Valid Credentials -> Generate Token -> Access Dashboard
        alert(`Simulating successful ${action}. Accessing Dashboard.`);
        onLoginSuccess();
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.header}>
                    {isRegister ? 'User Registration' : 'Secure Cloud Login'}
                </h2>
                
                <AuthForm 
                    isRegister={isRegister} 
                    onSubmit={handleAuthSubmit}
                />

                <div style={styles.toggle}>
                    {isRegister ? 'Already registered?' : "Need an account?"}
                    <span
                        style={styles.link}
                        onClick={() => setIsRegister(!isRegister)}
                    >
                        {isRegister ? 'Login' : 'Register'}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;