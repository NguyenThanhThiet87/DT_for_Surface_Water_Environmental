// Twin Water Execution Plan Interactive Script (Vanilla JS)
document.addEventListener('DOMContentLoaded', () => {
  const memberFilter = document.getElementById('filter-member');
  const workstreamFilter = document.getElementById('filter-workstream');
  const statusFilter = document.getElementById('filter-status');
  const priorityFilter = document.getElementById('filter-priority');
  const searchInput = document.getElementById('search-task');
  const taskRows = document.querySelectorAll('#task-table-body tr');

  // Filter Tasks Handler
  function filterTasks() {
    const memberVal = memberFilter.value.toLowerCase();
    const workstreamVal = workstreamFilter.value.toLowerCase();
    const statusVal = statusFilter.value.toLowerCase();
    const priorityVal = priorityFilter.value.toLowerCase();
    const searchVal = searchInput.value.toLowerCase();

    taskRows.forEach(row => {
      const owner = (row.dataset.owner || '').toLowerCase();
      const workstream = (row.dataset.workstream || '').toLowerCase();
      const status = (row.dataset.status || '').toLowerCase();
      const priority = (row.dataset.priority || '').toLowerCase();
      const textContent = row.textContent.toLowerCase();

      const matchMember = !memberVal || owner.includes(memberVal);
      const matchWorkstream = !workstreamVal || workstream.includes(workstreamVal);
      const matchStatus = !statusVal || status.includes(statusVal);
      const matchPriority = !priorityVal || priority.includes(priorityVal);
      const matchSearch = !searchVal || textContent.includes(searchVal);

      if (matchMember && matchWorkstream && matchStatus && matchPriority && matchSearch) {
        row.style.display = '';
      } else {
        row.style.display = 'none';
      }
    });
  }

  if (memberFilter) memberFilter.addEventListener('change', filterTasks);
  if (workstreamFilter) workstreamFilter.addEventListener('change', filterTasks);
  if (statusFilter) statusFilter.addEventListener('change', filterTasks);
  if (priorityFilter) priorityFilter.addEventListener('change', filterTasks);
  if (searchInput) searchInput.addEventListener('input', filterTasks);

  // LocalStorage Checkbox Persistence
  const checkboxes = document.querySelectorAll('.task-checkbox');
  checkboxes.forEach(cb => {
    const taskId = cb.dataset.taskId;
    const savedState = localStorage.getItem(`twinwater_task_${taskId}`);
    if (savedState === 'checked') {
      cb.checked = true;
      const row = cb.closest('tr');
      if (row) row.classList.add('completed-row');
    }

    cb.addEventListener('change', () => {
      const row = cb.closest('tr');
      if (cb.checked) {
        localStorage.setItem(`twinwater_task_${taskId}`, 'checked');
        if (row) row.classList.add('completed-row');
      } else {
        localStorage.removeItem(`twinwater_task_${taskId}`);
        if (row) row.classList.remove('completed-row');
      }
    });
  });

  // Smooth Scrolling for Sidebar Navigation
  const navLinks = document.querySelectorAll('.sidebar nav a');
  navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = link.getAttribute('href');
      const targetSec = document.querySelector(targetId);
      if (targetSec) {
        targetSec.scrollIntoView({ behavior: 'smooth' });
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      }
    });
  });
});
