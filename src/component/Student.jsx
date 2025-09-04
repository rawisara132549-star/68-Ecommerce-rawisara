import myPro from '../chom.jpg';
import './student-css.css';

function Student(props) {
    return (
        <div className="student-card">
            <div className="image-wrapper">
                <img src={myPro} alt="Profile" className="profile-pic" />
            </div>
            <h3 className="Stname">👩‍🎓 Student name: {props.name}</h3>
            <h3 className="Stno">🆔 Student No.: {props.no}</h3>
            <h3 className="Stno">📚 Section: {props.section}</h3>
        </div>
    );
}

export default Student;


