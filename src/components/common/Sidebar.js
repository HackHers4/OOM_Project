import React from 'react';
import { FaFolder, FaShareAlt, FaChartBar, FaUserCog, FaSignOutAlt, FaUpload } from 'react-icons/fa';

const styles = {
    sidebar: {
        width: '250px',
        backgroundColor: '#2c3e50',
        color: 'white',
        padding: '20px',
        boxShadow: '2px 0 5px rgba(0,0,0,0.1)',
        height: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
    },
    menuItem: {
        display: 'flex',
        alignItems: 'center',
        padding: '12px 0',
        cursor: 'pointer',
        fontSize: '16px',
        opacity: 0.8,
        transition: 'opacity 0.2s',
    },
    uploadButton: {
        padding: '12px',
        backgroundColor: '#2ecc71',
        color: 'white',
        border: 'none',
        borderRadius: '4px',
        cursor: 'pointer',
        fontSize: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '30px',
        fontWeight: 'bold',
    },
    footerMenu: {
        marginTop: 'auto',
        borderTop: '1px solid #3c5064',
        paddingTop: '20px',
    }
};

const Sidebar = ({ onLogout }) => {
    return (
        <div style={styles.sidebar}>
            <h2 style={{ marginBottom: '40px', color: '#2ecc71' }}>FileCloud System</h2>

            <button style={styles.uploadButton}>
                <FaUpload style={{ marginRight: '10px' }} /> Upload File
            </button>

            <div style={{ ...styles.menuItem, opacity: 1, backgroundColor: '#34495e', padding: '12px' }}>
                <FaFolder style={{ marginRight: '15px' }} /> My Files (Organize Files)
            </div>
            <div style={styles.menuItem}>
                <FaShareAlt style={{ marginRight: '15px' }} /> Shared with Me (File Sharing)
            </div>
            <div style={styles.menuItem}>
                <FaChartBar style={{ marginRight: '15px' }} /> Usage Reports (Admin Module)
            </div>
            <div style={styles.menuItem}>
                <FaUserCog style={{ marginRight: '15px' }} /> Manage Accounts (Admin Module)
            </div>

            <div style={styles.footerMenu}>
                <div style={styles.menuItem} onClick={onLogout}>
                    <FaSignOutAlt style={{ marginRight: '15px' }} /> Logout
                </div>
            </div>
        </div>
    );
};

export default Sidebar;