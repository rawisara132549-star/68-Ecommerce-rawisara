import { useState } from 'react';

const FormText = () => {
    const [name, setName] = useState('');

    const formHandler = (event) => {
        event.preventDefault(); // ป้องกันการรีเฟรชหน้าเว็บ
        alert('👤 Name: ' + name);
    };

    const styles = {
        container: {
            padding: '30px',
            fontFamily: 'Arial, sans-serif',
            maxWidth: '400px',
            margin: '50px auto',
            backgroundColor: '#e3f2fd', // ฟ้าอ่อน
            borderRadius: '15px',
            boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
            textAlign: 'center'
        },
        input: {
            padding: '10px',
            fontSize: '1rem',
            borderRadius: '5px',
            border: '1px solid #ccc',
            width: '80%',
            marginBottom: '15px'
        },
        submit: {
            padding: '10px 20px',
            fontSize: '1rem',
            borderRadius: '20px',
            border: 'none',
            backgroundColor: '#42a5f5',
            color: 'white',
            cursor: 'pointer',
            transition: 'background-color 0.3s'
        },
        submitHover: {
            backgroundColor: '#1e88e5'
        },
        label: {
            display: 'block',
            marginBottom: '8px',
            fontWeight: 'bold',
            color: '#1565c0'
        }
    };

    return (
        <div style={styles.container}>
            <form onSubmit={formHandler}>
                <label htmlFor="name" style={styles.label}>📝 Enter your name:</label>
                <input
                    id="name"
                    type='text'
                    placeholder='e.g. Chompoo'
                    onChange={e => setName(e.target.value)}
                    style={styles.input}
                />
                <br />
                <input
                    type='submit'
                    value='🚀 Submit'
                    style={styles.submit}
                    onMouseOver={e => e.target.style.backgroundColor = styles.submitHover.backgroundColor}
                    onMouseOut={e => e.target.style.backgroundColor = styles.submit.backgroundColor}
                />
            </form>
        </div>
    );
};

export default FormText;
