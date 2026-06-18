import Student from "./Student";
import "./index.css";

function App(){

return(
<div>

<h1>Student Information</h1>

<Student
name="Anant garg"
course="Computer Science"
marks="88"
/>

<Student
name="Shree Verma"
course="Information Technology"
marks="92"
/>

<Student
name="Rohit Mishra"
course="Electronics"
marks="79"
/>

</div>
);
}

export default App;