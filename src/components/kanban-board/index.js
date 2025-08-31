import React from "react";
import "./index.css"

export default function KanbanBoard(props) {

  let [tasks, setTasks] = React.useState([
    { name: '1', stage: 0 },
    { name: '2', stage: 0 },
  ])

  let [stagesNames] = React.useState(['Backlog', 'To Do', 'Ongoing', 'Done']);
  let [newTask, setNewTask] = React.useState("");

  let stagesTasks = [];
  for (let i = 0; i < stagesNames.length; ++i) {
    stagesTasks.push([]);
  }
  for (let task of tasks) {
    const stageId = task.stage;
    stagesTasks[stageId].push(task);
  }

  // Handle create task
  const handleCreateTask = () => {
    if (!newTask.trim()) return;
    setTasks([...tasks, { name: newTask.trim(), stage: 0 }]);
    setNewTask(""); // clear input
  };

  // Handle move task
  const handleMove = (taskName, direction) => {
    setTasks(tasks.map(task =>
      task.name === taskName
        ? { ...task, stage: task.stage + direction }
        : task
    ));
  };

  // Handle delete task
  const handleDelete = (taskName) => {
    setTasks(tasks.filter(task => task.name !== taskName));
  };

  return (
    <div className="mt-20 layout-column justify-content-center align-items-center">
      <section className="mt-50 layout-row align-items-center justify-content-center">
        <input
          id="create-task-input"
          type="text"
          className="large"
          placeholder="New task name"
          data-testid="create-task-input"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          type="submit"
          className="ml-30"
          data-testid="create-task-button"
          onClick={handleCreateTask}
        >
          Create task
        </button>
      </section>

      <div className="mt-50 layout-row">
        {stagesTasks.map((tasks, i) => {
          return (
            <div className="card outlined ml-20 mt-0" key={`${i}`}>
              <div className="card-text">
                <h4>{stagesNames[i]}</h4>
                <ul className="styled mt-50" data-testid={`stage-${i}`}>
                  {tasks.map((task, index) => {
                    const safeName = task.name.split(" ").join("-");
                    return (
                      <li className="slide-up-fade-in" key={`${i}${index}`}>
                        <div className="li-content layout-row justify-content-between align-items-center">
                          <span data-testid={`${safeName}-name`}>
                            {task.name}
                          </span>
                          <div className="icons">
                            <button
                              className="icon-only x-small mx-2"
                              data-testid={`${safeName}-back`}
                              onClick={() => handleMove(task.name, -1)}
                              disabled={task.stage === 0}
                            >
                              <i className="material-icons">arrow_back</i>
                            </button>
                            <button
                              className="icon-only x-small mx-2"
                              data-testid={`${safeName}-forward`}
                              onClick={() => handleMove(task.name, 1)}
                              disabled={task.stage === stagesNames.length - 1}
                            >
                              <i className="material-icons">arrow_forward</i>
                            </button>
                            <button
                              className="icon-only danger x-small mx-2"
                              data-testid={`${safeName}-delete`}
                              onClick={() => handleDelete(task.name)}
                            >
                              <i className="material-icons">delete</i>
                            </button>
                          </div>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
