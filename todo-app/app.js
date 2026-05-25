function addTask() {
  const input = document.getElementById('taskInput');
  const taskName = input.value.trim();

  if (taskName === '') return;

  const list = document.getElementById('taskList');
  const li = document.createElement('li');
  li.textContent = taskName;
  list.appendChild(li);

  input.value = '';
}
function addTask() {
  const input = document.getElementById('taskInput');
  const taskName = input.value.trim();

  if (taskName === '') return;

  const list = document.getElementById('taskList');
  const li = document.createElement('li');
  li.textContent = taskName;

  const btn = document.createElement('button');
  btn.textContent = 'X';
  btn.style.marginLeft = '10px';
  btn.style.background = '#e74c3c';
  btn.style.color = 'white';
  btn.style.border = 'none';
  btn.style.borderRadius = '4px';
  btn.style.cursor = 'pointer';
  btn.onclick = () => li.remove();

  li.appendChild(btn);
  list.appendChild(li);

  input.value = '';
}