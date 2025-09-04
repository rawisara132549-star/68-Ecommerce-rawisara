import { useState } from "react";

export default function MultiCheckBox() {
    const programs = ["C", "Java", "Python", "JavaScript"];
    const [prgs, setPrgs] = useState([]);

    const handleChange = (e) => {
        if (e.target.checked) {
            setPrgs([...prgs, e.target.value]);
        } else {
            setPrgs(prgs.filter(p => p !== e.target.value));
        }
    };

    const styles = {
        container: {
            padding: '30px',
            fontFamily: 'Arial, sans-serif',
            maxWidth: '450px',
            margin: '50px auto',
            backgroundColor: '#f3f4f6',
            borderRadius: '15px',
            boxShadow: '0 6px 12px rgba(0,0,0,0.1)',
        },
        title: {
            color: '#2c3e50',
            fontSize: '1.5rem',
            marginBottom: '20px',
            textAlign: 'center'
        },
        checkboxGroup: {
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            marginBottom: '20px'
        },
        checkboxItem: {
            fontSize: '1.1rem',
            color: '#333',
        },
        result: {
            color: '#1e88e5',
            fontWeight: 'bold',
            fontSize: '1.2rem',
            textAlign: 'center'
        },
        hr: {
            border: 'none',
            borderTop: '2px dashed #bbb',
            margin: '20px 0'
        }
    };

    // 🎯 Map ภาษาโปรแกรมให้มีอีโมจิ
    const emojiMap = {
        C: "🧠",
        Java: "☕",
        Python: "🐍",
        JavaScript: "🖥️"
    };

    return (
        <div style={styles.container}>
            <h2 style={styles.title}>💻 Programs you can choose:</h2>
            <div style={styles.checkboxGroup}>
                {programs.map((p) => (
                    <label key={p} style={styles.checkboxItem}>
                        <input type="checkbox" value={p} onChange={handleChange} /> {emojiMap[p]} {p}
                    </label>
                ))}
            </div>
            <hr style={styles.hr} />
            <div style={styles.result}>
                🧾 You chose:
                {prgs.length > 0 ? (
                    prgs.map((p, i) => (
                        <span key={i}> {emojiMap[p]} {p} </span>
                    ))
                ) : (
                    <span> None yet!</span>
                )}
            </div>
        </div>
    );
}
