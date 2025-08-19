import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const TodoListIndex: React.FC = () => {
  const [todos, setTodos] = useState([
    { id: 1, text: "Cras justo odio", completed: true },
    { id: 2, text: "Cras justo odio", completed: false },
  ]);
  const [newTodo, setNewTodo] = useState("");
  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTodo.trim() === "") return;
    setTodos([...todos, { id: Date.now(), text: newTodo, completed: false }]);
    setNewTodo("");
  };
  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

return (
    <section className="vh-100 gradient-custom" style={{ background: "#f5f5f5" }}>
      <div className="container py-5 h-100">
        <div className="row d-flex justify-content-center align-items-center h-100">
          <div className="col col-xl-10">
            <div className="card">
              <div className="card-body p-5">
                <h3 style={{ textAlign: "center", marginBottom: "40px" }}>
                  Quản lý công việc
                </h3>

                {/* Form thêm công việc */}
                <form
                  className="d-flex justify-content-center align-items-center mb-4"
                  onSubmit={handleAdd}
                >
                  <div className="form-outline flex-fill">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Thêm công việc"
                      value={newTodo}
                      onChange={(e) => setNewTodo(e.target.value)}
                    />
                  </div>
                  <button type="submit" className="btn btn-info ms-2">
                    Thêm
                  </button>
                </form>

                {/* Tabs */}
                <ul className="nav nav-tabs mb-4 pb-2">
                  <li className="nav-item">
                    <a className="nav-link active">Tất cả công việc</a>
                  </li>
                </ul>
                {/* Danh sách công việc */}
                <ul className="list-group mb-0">
                  {todos.map((todo) => (
                    <li
                      key={todo.id}
                      className="list-group-item d-flex align-items-center justify-content-between mb-2"
                      style={{ backgroundColor: "#f4f6f7", border: "none" }}
                    >
                      <div>
                        <input
                          className="form-check-input me-2"
                          type="checkbox"
                          checked={todo.completed}
                          onChange={() => toggleTodo(todo.id)}
                        />
                        {todo.completed ? <s>{todo.text}</s> : todo.text}
                      </div>
                      <div>
                        <button
                          className="btn btn-link text-info"
                          title="Sửa công việc"
                        >
                          <i className="fas fa-pencil-alt me-2"></i>
                        </button>
                        <button
                          className="btn btn-link text-danger"
                          onClick={() => deleteTodo(todo.id)}
                          title="Xóa công việc"
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TodoListIndex;