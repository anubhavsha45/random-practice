import { useState } from "react";

export default function App() {
  const [habits, setHabits] = useState([]);
  function handleaddHabit(newhabit) {
    setHabits((habits) => [...habits, newhabit]);
  }
  function handleDeletion(deleteitem) {
    setHabits((habits) => habits.filter((habit) => habit !== deleteitem));
  }
  return (
    <>
      <Header />
      <Input handleaddHabit={handleaddHabit} />
      <Listhabits habits={habits} handleDeletion={handleDeletion} />
    </>
  );
}
function Header() {
  return (
    <div>
      <h1>Habit tracking App</h1>
      <p>Build small habits, stay consistent.</p>
    </div>
  );
}
function Input({ handleaddHabit }) {
  const [initital, setinitial] = useState("");
  function clicked() {
    handleaddHabit(initital);
    setinitial("");
  }
  return (
    <div>
      <input type="text" onChange={(e) => setinitial(e.target.value)} />
      <button onClick={clicked}>Add</button>
    </div>
  );
}
function Listhabits({ habits, handleDeletion }) {
  return (
    <ul>
      {habits.map((habit) => (
        <Habit habit={habit} handleDeletion={handleDeletion} />
      ))}
    </ul>
  );
}
function Habit({ habit, handleDeletion }) {
  function clickedDelete() {
    handleDeletion(habit);
  }
  return (
    <li>
      {habit} <button onClick={clickedDelete}>❌</button>
    </li>
  );
}
