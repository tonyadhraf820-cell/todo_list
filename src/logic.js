export class Todo {
  constructor(title, description, dueDate, priority, id, finished) {
    this.title = title;
    this.description = description;
    this.dueDate = dueDate;
    this.priority = priority;
    id ? (this.id = id) : (this.id = crypto.randomUUID());
    finished ? (this.finished = finished) : (this.finished = false);
  }
  toggleFinished() {
    this.finished = !this.finished;
  }
}

export class Project {
  constructor(title, id, todosArray) {
    this.title = title;
    todosArray ? (this.todosArray = todosArray) : (this.todosArray = []);
    id ? (this.id = id) : (this.id = crypto.randomUUID());
  }
  addTodo(title, description, dueDate, priority) {
    this.todosArray.push(new Todo(title, description, dueDate, priority));
    console.log(this.todosArray);
  }

  removeTodo(todoId) {
    this.todosArray = this.todosArray.filter((todo) => todo.id !== todoId);
  }
}
