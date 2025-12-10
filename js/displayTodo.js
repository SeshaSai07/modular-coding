// exports displayTodos(data, container)
// data: array of todos; container: DOM element to append to
export function displayTodos(data, container) {
  container.innerHTML = ''; // clear
  data.forEach(todo => {
    const div = document.createElement('div');
    div.className = 'todo';
    const title = document.createElement('div');
    title.textContent = todo.title;
    if (todo.completed) title.classList.add('completed');

    const badge = document.createElement('div');
    badge.textContent = todo.completed ? 'Done' : 'Pending';

    div.appendChild(title);
    div.appendChild(badge);
    container.appendChild(div);
  });
}