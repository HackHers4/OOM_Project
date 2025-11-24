import React, { useState } from 'react';
import Sidebar from '../components/common/Sidebar';
import FileRow from '../components/file_manager/FileRow';
import { FaSearch } from 'react-icons/fa';

// Mock data reflecting File objects from the Class Diagram
const mockFiles = [
    { id: 1, name: 'Project_SRS.pdf', type: 'pdf', size: '2.5 MB', date: '2025-11-20' },
    { id: 2, name: 'Q3_Financials.xlsx', type: 'xlsx', size: '1.2 MB', date: '2025-11-18' },
    { id: 3, name: 'Wireframe_Mockup.png', type: 'png', size: '5.1 MB', date: '2025-11-23' },
    { id: 4, name: 'Meeting_Notes.txt', type: 'txt', size: '0.1 MB', date: '2025-11-23' },
];

const styles = {
    layout: {
        display: 'flex',
        height: '100vh',
        backgroundColor: '#f9f9f9',
    },
    mainContent: {
        flexGrow: 1,
        padding: '30px',
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px',
    },
    searchContainer: {
        display: 'flex', 
        alignItems: 'center', 
        position: 'relative',
    },
    searchBar: {
        padding: '8px 15px',
        paddingLeft: '35px', /* Space for icon */
        border: '1px solid #ccc',
        borderRadius: '20px',
        width: '300px',
        fontSize: '16px',
    },
    fileList: {
        width: '100%',
        borderCollapse: 'collapse',
        backgroundColor: 'white',
        borderRadius: '6px',
        overflow: 'hidden',
        boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
    },
    tableHeader: {
        backgroundColor: '#ecf0f0',
        fontWeight: 'bold',
        textAlign: 'left',
        padding: '12px 20px',
        borderBottom: '1px solid #ddd',
    },
};

const DashboardPage = ({ onLogout }) => {
    const [searchQuery, setSearchQuery] = useState('');
    
    const filteredFiles = mockFiles.filter(file =>
        // Supports search by name/keyword as per Search Module
        file.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div style={styles.layout}>
            <Sidebar onLogout={onLogout} />

            <div style={styles.mainContent}>
                <div style={styles.header}>
                    <h1>My Files</h1>
                    {/* Search and Organization Module UI */}
                    <div style={styles.searchContainer}>
                        <FaSearch style={{ position: 'absolute', marginLeft: '10px', color: '#666' }} />
                        <input
                            type="text"
                            placeholder="Search files by name, type, or tag"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            style={styles.searchBar}
                        />
                    </div>
                </div>

                {/* File List Table */}
                <table style={styles.fileList}>
                    <thead>
                        <tr>
                            <th style={{ ...styles.tableHeader, width: '40%' }}>File Name</th>
                            <th style={{ ...styles.tableHeader, width: '15%' }}>Size</th>
                            <th style={{ ...styles.tableHeader, width: '20%' }}>Upload Date</th>
                            <th style={{ ...styles.tableHeader, width: '25%', textAlign: 'right' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredFiles.length > 0 ? (
                            filteredFiles.map(file => (
                                <FileRow key={file.id} file={file} />
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: '#999' }}>
                                    No results found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default DashboardPage;