import { BrowserRouter, Routes, Route } from "react-router-dom";
import StudentIndex from "./components/StudentIndex";
import StudentShow from "./components/StudentShow";
import StudentCreate from "./components/StudentCreate";
import StudentEdit from "./components/StudentEdit";
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<StudentIndex />} />
          <Route path="/students/index" element={<StudentIndex />} />
          <Route path="/students/:id/show" element={<StudentShow />} />
          <Route path="/students/create" element={<StudentCreate />} />
          <Route path="/students/:id/edit" element={<StudentEdit />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
