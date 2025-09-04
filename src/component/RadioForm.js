import { useState } from 'react';

const RadioForm = () => {
    const [dept, setDept] = useState('');

    const styles = {
        container: {
            padding: '30px',
            fontFamily: 'Arial, sans-serif',
            maxWidth: '400px',
            margin: '50px auto',
            backgroundColor: '#fff0f5', // สีชมพูอ่อน
            borderRadius: '15px',
            boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
            textAlign: 'center'
        },
        heading: {
            marginBottom: '20px',
            color: '#e91e63',
            fontSize: '1.8rem'
        },
        radioGroup: {
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            marginBottom: '20px',
        },
        radioItem: {
            margin: '10px 0',
            fontSize: '1.1rem',
            color: '#333',
        },
        result: {
            fontWeight: 'bold',
            color: '#4a148c',
            fontSize: '1.3rem',
        },
        hr: {
            border: 'none',
            borderTop: '2px dashed #ccc',
            margin: '20px 0'
        }
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>💼 What is your department?</h2>
            <div style={styles.radioGroup}>
                <label style={styles.radioItem}>
                    <input
                        type='radio'
                        name='rdDept'
                        value='🧪 DBT'
                        onChange={(e) => setDept(e.target.value)}
                    /> 🧪 DBT (Biotech)
                </label>
                <label style={styles.radioItem}>
                    <input
                        type='radio'
                        name='rdDept'
                        value='💻 IT'
                        onChange={(e) => setDept(e.target.value)}
                    /> 💻 IT (Tech)
                </label>
                <label style={styles.radioItem}>
                    <input
                        type='radio'
                        name='rdDept'
                        value='🍱 Food'
                        onChange={(e) => setDept(e.target.value)}
                    /> 🍱 Food (Nutrition)
                </label>
                <label style={styles.radioItem}>
                    <input
                        type='radio'
                        name='rdDept'
                        value='📈 Marketing'
                        onChange={(e) => setDept(e.target.value)}
                    /> 📈 Marketing (Sales)
                </label>
            </div>
            <hr style={styles.hr} />
            <h3>
                📝 Your department: <span style={styles.result}>{dept || 'Not selected'}</span>
            </h3>
        </div>
    );
};

export default RadioForm;
