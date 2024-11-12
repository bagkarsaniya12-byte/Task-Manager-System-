import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import "./App.css";
import EmojiPicker from "emoji-picker-react";
import { FaSmile } from "react-icons/fa";
import { MdDarkMode, MdLightMode } from "react-icons/md";

const App = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [darkMode, setDarkMode] = useState(false);
  const [showHome, setShowHome] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [showTags, setShowTags] = useState(false);
  const [showTasks, setShowTasks] = useState(false);
  const [showNotes, setShowNotes] = useState(false);

  const [tasks, setTasks] = useState([]);
  const [newTaskTexts, setNewTaskTexts] = useState({});
  const [taskTags, setTaskTags] = useState({});
  const [taskDates, setTaskDates] = useState({});
  const [taskTimes, setTaskTimes] = useState({});
  const [taskPriorities, setTaskPriorities] = useState({});
  const [selectedList, setSelectedList] = useState("general");
  const [customLists, setCustomLists] = useState(["general"]);
  const [newListName, setNewListName] = useState("");
  const [showListInput, setShowListInput] = useState(false);
  const [notes, setNotes] = useState("");
  const [date, setDate] = useState(new Date());
  const [filterTag, setFilterTag] = useState("");

  const [plannerDays, setPlannerDays] = useState([
    { day: "Monday", date: "2025-July-10" },
    { day: "Tuesday", date: "2025-July-11" },
    { day: "Wednesday", date: "2025-July-12" },
    { day: "Thursday", date: "2025-July-13"}
  ]);
  const [newDayName, setNewDayName] = useState("");
  const [newDayDate, setNewDayDate] = useState("");
  const [editTaskId, setEditTaskId] = useState(null);
  const [editedTaskData, setEditedTaskData] = useState({});
  const [showEmojiPickerForTag, setShowEmojiPickerForTag] = useState({});
  const [showEmojiPickerForList, setShowEmojiPickerForList] = useState(false);

  useEffect(() => {
    const storedTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storedTasks);
  }, []);
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);
  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
  }, [darkMode]);

  const addTask = (day) => {
    const text = newTaskTexts[day]?.trim();
    if (!text) return;

    const newTask = {
      _id: Date.now().toString(),
      text,
      day,
      date: taskDates[day] || "",
      time: taskTimes[day] || "",
      tag: taskTags[day] || "",
      list: selectedList,
      priority: taskPriorities[day] || "Low",
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setNewTaskTexts((prev) => ({ ...prev, [day]: "" }));
    setTaskTags((prev) => ({ ...prev, [day]: "" }));
    setTaskDates((prev) => ({ ...prev, [day]: "" }));
    setTaskTimes((prev) => ({ ...prev, [day]: "" }));
    setTaskPriorities((prev) => ({ ...prev, [day]: "Low" }));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task._id !== id));
  };

  const toggleComplete = (id, currentStatus) => {
    setTasks((prev) =>
      prev.map((task) =>
        task._id === id ? { ...task, completed: !currentStatus } : task
      )
    );
  };

  const startEditTask = (task) => {
    setEditTaskId(task._id);
    setEditedTaskData({ ...task });
  };

  const cancelEditTask = () => {
    setEditTaskId(null);
    setEditedTaskData({});
  };

  const saveEditedTask = () => {
    setTasks((prev) =>
      prev.map((t) => (t._id === editTaskId ? editedTaskData : t))
    );
    setEditTaskId(null);
    setEditedTaskData({});
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "red";
      case "Medium":
        return "orange";
      default:
        return "green";
    }
  };

  const addNewPlannerDay = () => {
    if (!newDayName || !newDayDate) return alert("Enter name and date.");
    if (plannerDays.find((d) => d.day === newDayName))
      return alert("Day already exists.");
    setPlannerDays([...plannerDays, { day: newDayName, date: newDayDate }]);
    setNewDayName("");
    setNewDayDate("");
  };

  const removePlannerDay = (dayToRemove) => {
    setPlannerDays(plannerDays.filter((d) => d.day !== dayToRemove));
  };

  const confirmAddList = () => {
    const trimmed = newListName.trim();
    if (!trimmed || customLists.includes(trimmed))
      return alert("Invalid name.");
    setCustomLists((prev) => [...prev, trimmed]);
    setSelectedList(trimmed);
    setNewListName("");
    setShowListInput(false);
    setShowEmojiPickerForList(false);
  };

  const filteredTasks = filterTag
    ? tasks.filter((task) => task.tag === filterTag)
    : tasks;

  if (!loggedIn) {
    return (
      <div className={`login-container ${darkMode ? "dark" : ""}`}>
        <h2>🔐 WeekToDo Login</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button
  onClick={() => {
    if (username.trim() && password.trim()) {
      setLoggedIn(true);
    } else {
      alert("Please enter both username and password.");
    }
  }}
>
  🔓 Login
</button>

        <br />
        <button onClick={() => setDarkMode(!darkMode)} style={{ marginTop: "10px" }}>
          {darkMode ? <MdLightMode /> : <MdDarkMode />}
        </button>
      </div>
    );
  }

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      <div className="left-icons">
        <button onClick={() => setShowHome(!showHome)}>🏠</button>
        <button onClick={() => setShowTasks(!showTasks)}>📝</button>
        <button onClick={() => setShowCalendar(!showCalendar)}>📅</button>
        <button onClick={() => setShowTags(!showTags)}>🏷</button>
        <button onClick={() => setShowNotes(!showNotes)}>🗒</button>
        <button onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? "🌞" : "🌙"}
        </button>
        <button onClick={() => setLoggedIn(false)}>🚪 Logout</button>
      </div>

      <h1>📅 WeekToDo Planner</h1>

      
      {showHome && (
        <div className="home-container">
          <h3>🏠 Home</h3>
          <p>Welcome to your customizable Week Planner!</p>
          <button onClick={() => setShowHome(false)}>Close</button>
        </div>
      )}
      {showCalendar && (
        <div className="calendar-container">
          <Calendar onChange={setDate} value={date} />
        </div>
      )}
      {showTags && (
        <div className="tags-container">
          <h3>🏷 Tags</h3>
          <ul>
            <li>💼 Work</li>
            <li>🏠 Home</li>
            <li>🎓 Study</li>
            <li>🧘 Personal</li>
            <li>🛒 Shopping</li>
          </ul>
          <button onClick={() => setShowTags(false)}>Close Tags</button>
        </div>
      )}
      {showNotes && (
        <div className="notes-container">
          <h3>🗒 Notes</h3>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={6}
            placeholder="Write your notes here..."
          />
          <button onClick={() => setShowNotes(false)}>Close Notes</button>
        </div>
      )}

      {showTasks && (
              <div className="tasks-container">
                <h3>📝 All Tasks</h3>
                <select
                  value={filterTag}
                  onChange={(e) => setFilterTag(e.target.value)}
                >
                  <option value="">All Tags</option>
                  <option value="💼 Work">💼 Work</option>
                  <option value="🏠 Home">🏠 Home</option>
                  <option value="🎓 Study">🎓 Study</option>
                  <option value="🧘 Personal">🧘 Personal</option>
                  <option value="🛒 Shopping">🛒 Shopping</option>
                </select>
                <ul>
                  {filteredTasks.map((task) =>
                    editTaskId === task._id ? (
                      <li key={task._id}>
                        <input
                          value={editedTaskData.text}
                          onChange={(e) =>
                            setEditedTaskData({ ...editedTaskData, text: e.target.value })
                          }
                        />
                        <input
                          type="date"
                          value={editedTaskData.date}
                          onChange={(e) =>
                            setEditedTaskData({ ...editedTaskData, date: e.target.value })
                          }
                        />
                        <input
                          type="time"
                          value={editedTaskData.time}
                          onChange={(e) =>
                            setEditedTaskData({ ...editedTaskData, time: e.target.value })
                          }
                        />
                        <input
                          value={editedTaskData.tag}
                          onChange={(e) =>
                            setEditedTaskData({ ...editedTaskData, tag: e.target.value })
                          }
                        />
                        <input
                          value={editedTaskData.list}
                          onChange={(e) =>
                            setEditedTaskData({ ...editedTaskData, list: e.target.value })
                          }
                        />
                        <select
                          value={editedTaskData.priority}
                          onChange={(e) =>
                            setEditedTaskData({ ...editedTaskData, priority: e.target.value })
                          }
                        >
                          <option value="Low">Low</option>
                          <option value="Medium">Medium</option>
                          <option value="High">High</option>
                        </select>
                        <button onClick={saveEditedTask}>💾 Save</button>
                        <button onClick={cancelEditTask}>❌ Cancel</button>
                      </li>
                    ) : (
                      <li key={task._id}>
                        <input
                          type="checkbox"
                          checked={task.completed}
                          onChange={() => toggleComplete(task._id, task.completed)}
                        />
                        {task.text} ({task.day}) - {task.tag} [{task.list}] ⏰ {task.time} 📅 {task.date} |
                        <span style={{ color: getPriorityColor(task.priority), marginLeft: "6px" }}>
                          🔽 {task.priority}
                        </span>
                        <button onClick={() => startEditTask(task)}>✏</button>
                        <button onClick={() => deleteTask(task._id)}>🗑</button>
                      </li>
                    )
                  )}
                </ul>
                <button onClick={() => setShowTasks(false)}>Close</button>
              </div>
            )}
      
            <div className="planner-control">
              <h3>🗓 Manage Planner Days</h3>
              <input
                placeholder="Day name (e.g. Wednesday)"
                value={newDayName}
                onChange={(e) => setNewDayName(e.target.value)}
              />
              <input
                type="date"
                value={newDayDate}
                onChange={(e) => setNewDayDate(e.target.value)}
              />
              <button onClick={addNewPlannerDay}>➕ Add Day</button>
            </div>
      
            <div className="week">
              {plannerDays.map((dayObj) => {
                const dayTasks = tasks.filter((task) => task.day === dayObj.day);
                return (
                  <div key={dayObj.day} className="day-column">
                    <h2>{dayObj.day}</h2>
                    <p>{dayObj.date}</p>
                    <ul>
                      {dayTasks.length === 0 ? (
                        <li>🗒 No tasks today</li>
                      ) : (
                        dayTasks.map((task) => (
                          <li key={task._id}>
                            <input
                              type="checkbox"
                              checked={task.completed}
                              onChange={() => toggleComplete(task._id, task.completed)}
                            />
                            {task.text} ({task.tag}) [{task.list}] ⏰ {task.time} 📅 {task.date} |
                            <span style={{ color: getPriorityColor(task.priority), marginLeft: "6px" }}>
                              🔽 {task.priority}
                            </span>
                            <button onClick={() => startEditTask(task)}>✏</button>
                            <button onClick={() => deleteTask(task._id)}>🗑</button>
                          </li>
                        ))
                      )}
                    </ul>
      
                    <input
                      value={newTaskTexts[dayObj.day] || ""}
                      onChange={(e) =>
                        setNewTaskTexts((prev) => ({
                          ...prev,
                          [dayObj.day]: e.target.value,
                        }))
                      }
                      placeholder={`Add task to ${dayObj.day}`}
                    />
      
                    <input
                      type="date"
                      value={taskDates[dayObj.day] || ""}
                      onChange={(e) =>
                        setTaskDates((prev) => ({
                          ...prev,
                          [dayObj.day]: e.target.value,
                        }))
                      }
                    />
      
                    <input
                      type="time"
                      value={taskTimes[dayObj.day] || ""}
                      onChange={(e) =>
                        setTaskTimes((prev) => ({
                          ...prev,
                          [dayObj.day]: e.target.value,
                        }))
                      }
                    />
      
                    <input
                      value={taskTags[dayObj.day] || ""}
                      onChange={(e) =>
                        setTaskTags((prev) => ({
                          ...prev,
                          [dayObj.day]: e.target.value,
                        }))
                      }
                      placeholder="Tag or emoji"
                    />
      
                    <select
                      value={taskPriorities[dayObj.day] || "Low"}
                      onChange={(e) =>
                        setTaskPriorities((prev) => ({
                          ...prev,
                          [dayObj.day]: e.target.value,
                        }))
                      }
                    >
                      <option value="Low">🟢 Low</option>
                      <option value="Medium">🟡 Medium</option>
                      <option value="High">🔴 High</option>
                    </select>
      
                    <button
                      onClick={() =>
                        setShowEmojiPickerForTag((prev) => ({
                          ...prev,
                          [dayObj.day]: !prev[dayObj.day],
                        }))
                      }
                    >
                      <FaSmile />
                    </button>
      
                    {showEmojiPickerForTag[dayObj.day] && (
                      <EmojiPicker
                        onEmojiClick={(emojiData) =>
                          setTaskTags((prev) => ({
                            ...prev,
                            [dayObj.day]: (prev[dayObj.day] || "") + emojiData.emoji,
                          }))
                        }
                      />
                    )}
      
                    <button onClick={() => addTask(dayObj.day)}>➕ Add Task</button>
                    <button onClick={() => removePlannerDay(dayObj.day)}>❌ Remove Day</button>
                  </div>
                );
              })}
            </div>
      
            <div className="lists">
              <h4>Custom Lists</h4>
              <select
                value={selectedList}
                onChange={(e) => setSelectedList(e.target.value)}
              >
                {customLists.map((list, index) => (
                  <option key={index} value={list}>
                    {list}
                  </option>
                ))}
              </select>
      
              {showListInput ? (
                <>
                  <input
                    value={newListName}
                    onChange={(e) => setNewListName(e.target.value)}
                    placeholder="New list name"
                  />
                  <button onClick={() => setShowEmojiPickerForList((prev) => !prev)}>
                    <FaSmile />
                  </button>
                  {showEmojiPickerForList && (
                    <EmojiPicker
                      onEmojiClick={(emojiData) =>
                        setNewListName((prev) => emojiData.emoji + " " + prev)
                      }
                    />
                  )}
                  <button onClick={confirmAddList}>✅ Save</button>
                  <button
                    onClick={() => {
                      setShowListInput(false);
                      setNewListName("");
                    }}
                  >
                    ❌ Cancel
                  </button>
                </>
              ) : (
                <button onClick={() => setShowListInput(true)}>➕ Add List</button>
              )}
            </div>
          </div>
        );
      };
export default App;
