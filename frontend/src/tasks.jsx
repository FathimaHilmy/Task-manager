import { useState, useEffect, useHistory } from "react";
import { useSearchParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Fab from "@mui/material/Fab";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import EditDocumentIcon from "@mui/icons-material/EditDocument";

function Tasks() {
  const token = localStorage.getItem("token");
  const [tasks, setTasks] = useState([]);
  const [taskData, setTaskData] = useState("");
  const navigate = useNavigate();

  const handlechange = (e) => {
    setTaskData(e.target.value);
  };

  const handlebutton = async () => {
    try {
      console.log(taskData);
      const response = await fetch("http://localhost:3000/api/tasks", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ task: taskData }),
      });
      const result = await response.json();
      console.log(result);
      if (!response.ok) {
        alert("error occured");
      } else {
        alert("task added succesfully");
        setTaskData("");
        const res = await fetch(
          `http://localhost:3000/api/gettask?page=${page}&limit=${limit}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        const data = await res.json();
        console.log(data);
        setTasks(data.result);
        setSearchParams({ page: page });
      }
    } catch (error) {
      console.log("error occ", error);
      alert("Failed to add task: " + error.message);
    }
  };
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = 6;

  useEffect(() => {
    const fetchtask = async () => {
      try {
        const res = await fetch(
          `http://localhost:3000/api/gettask?page=${page}&limit=${limit}`,
          {
            headers: { Authorization: `Bearer ${token}` },
          },
        );
        const data = await res.json();
        console.log(data.result);
        setTasks(data.result);
      } catch (error) {
        console.log("the error is here", error);
      }
    };
    fetchtask();
  }, [page, limit]);

  const nextpage = () => {
    setSearchParams({ page: page + 1 });
  };
  const prevpage = () => {
    setSearchParams({ page: page - 1 });
  };

  const onUpd = async (id, currentTask) => {
    const newTask = prompt("Enter updated task:", currentTask);
    if (!newTask) return;

    try {
      const res = await fetch(`http://localhost:3000/api/updatedtask/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ task: newTask }),
      });

      const data = await res.json();
      console.log(data);

      setTasks((task) =>
        task.map((t) => (t._id === id ? { ...t, task: newTask } : t)),
      );
    } catch (error) {
      console.log(error);
    }
  };

  const onDel = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/del/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks((prev) => prev.filter((task) => task._id !== id));
    } catch (error) {
      error;
      console.log(error);
    }
  };

  const oncomp = async (id) => {
    try {
      const res = await fetch(`http://localhost:3000/api/completed/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const updatedTask = await res.json();
      console.log(updatedTask);
      setTasks((prevTasks) =>
        prevTasks.map((task) => (task._id === id ? updatedTask.task : task)),
      );
    } catch (error) {
      console.log(error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <>
      <div className="cont">
        <Box
          sx={{
            width: 797,
            height: 791,
            borderRadius: 1,
            bgcolor: "#ffffffff",
          }}
        >
          <input
            type="text"
            placeholder="tasks"
            className="add"
            name="taskData"
            value={taskData}
            onChange={handlechange}
          ></input>
          <Box sx={{ "& > :not(style)": { m: 1 } }}>
            <Fab
              size="medium"
              color="primary"
              aria-label="add"
              onClick={handlebutton}
              className="Addtask"
            >
              <AddIcon />
            </Fab>
          </Box>
          <div className="box">
            <h1 className="heading">My Tasks</h1>

            {tasks && tasks.length > 0 ? (
              tasks.map((task) => (
                <div className="Cont">
                  <div key={task._id} className="task">
                    <div className="child">
                      <div className="tasks">{task.task}</div>
                      <div className="edit">
                        <Button
                          size="small"
                          onClick={() => oncomp(task._id, task.task)}
                        >
                          {task.completed ? "completed" : "pending"}
                        </Button>
                        <Button
                          size="small"
                          onClick={() => onUpd(task._id, task.task)}
                        >
                          <EditDocumentIcon />
                        </Button>
                        <Button
                          size="small"
                          color="error"
                          onClick={() => onDel(task._id)}
                        >
                          <DeleteIcon />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No tasks available</p>
            )}
            <div className="pagination">
              <Button variant="outlined" size="large" onClick={prevpage}>
                Previous
              </Button>
              <Button variant="outlined" size="large" onClick={nextpage}>
                next
              </Button>
              <Button variant="outlined" size="large" onClick={logout}>
                logout
              </Button>
            </div>
          </div>
        </Box>
      </div>
    </>
  );
}

export default Tasks;
