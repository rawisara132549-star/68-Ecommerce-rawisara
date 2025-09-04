// App.js
import myPro from './chom.jpg';
import Student from './component/Student';
import './App.css';
import Header from './component/header';
import ReactState from './component/ReactState';
import FormText from './component/FormText';
import RadioForm from './component/RadioForm';
import MultiCheckBox from './component/MultiCheckBox';

function App() {
  return (
    <>
      <Header />
      <div className="app-container">
        <Student
          name="Rawisara Meesaeng"
          no="7"
          section="Digital Business Technology"
          pic={myPro}
        />

        <ReactState />
        <FormText />
        <RadioForm />
        <MultiCheckBox />
      </div>
    </>
  );
}

export default App;

