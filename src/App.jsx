import TaskList from './TaskList';
import StudyTimer from './StudyTimer';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <h1>Student Productivity Hub</h1>
      <StudyTimer />
      <TaskList />
    </div>
  );
}

export default App;