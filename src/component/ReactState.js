import { useState } from 'react';

const ReactState = () => {
    const [name, setName] = useState('Chom');
    const [age, setAge] = useState(19);

    const updateInfo = () => {
        setName('Chompoo');
        setAge(20);
    };

    // 👗 กำหนดสไตล์เป็น Object
    const styles = {
        card: {
            backgroundColor: '#fef3f3',
            padding: '20px',
            borderRadius: '10px',
            textAlign: 'center',
            boxShadow: '0px 4px 8px rgba(0,0,0,0.1)',
            maxWidth: '300px',
            margin: 'auto',
            marginTop: '50px',
            fontFamily: 'Arial, sans-serif',
        },
        title: {
            fontSize: '1.5rem',
            color: '#ff5e78',
            margin: '10px 0',
        },
        button: {
            backgroundColor: '#ff5e78',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '20px',
            cursor: 'pointer',
            fontSize: '1rem',
            transition: 'background-color 0.3s',
        },
        buttonHover: {
            backgroundColor: '#ff3366',
        }
    };

    return (
        <div style={styles.card}>
            <h1 style={styles.title}>💖 Name: {name}</h1>
            <h1 style={styles.title}>🎂 Age: {age}</h1>
            <button
                style={styles.button}
                onClick={updateInfo}
                onMouseOver={e => e.target.style.backgroundColor = styles.buttonHover.backgroundColor}
                onMouseOut={e => e.target.style.backgroundColor = styles.button.backgroundColor}
            >
                ✨ Update Info
            </button>
        </div>
    );
};

export default ReactState;
