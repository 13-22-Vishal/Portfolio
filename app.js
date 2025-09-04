// Fetch metrics and populate table/cards/chart
document.addEventListener('DOMContentLoaded', () => {
  // Resume link from env (populated by server)
  fetch('/api/resume-url')
    .then(res => res.json())
    .then(data => {
      document.getElementById('resume-link').href = data.url;
    });

  // Metrics
  fetch('/api/metrics')
    .then(res => res.json())
    .then(data => {
      // Table
      const table = document.getElementById('metrics-table');
      table.innerHTML = '';
      data.metrics.forEach(m => {
        table.innerHTML += `<tr>
          <td class="py-2 px-4">${m.parameter}</td>
          <td class="py-2 px-4">${m.value}</td>
        </tr>`;
      });
      // Cards
      document.getElementById('attendance-percent').textContent = data.club.attendance_percent + '%';
      document.getElementById('task-completion').textContent = data.club.task_completion + '%';
      document.getElementById('community-engaged').textContent = data.club.community_engaged;
      // Chart
      const ctx = document.getElementById('attendanceChart').getContext('2d');
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: data.attendance.map(a => a.date),
          datasets: [{
            label: 'Attendance',
            data: data.attendance.map(a => a.value),
            borderColor: '#6366f1',
            backgroundColor: 'rgba(99,102,241,0.1)',
            fill: true,
            tension: 0.3
          }]
        },
        options: {
          responsive: true,
          plugins: {
            legend: { display: false }
          },
          scales: {
            y: { beginAtZero: true, max: 100 }
          }
        }
      });
    });
});

// Feedback form
document.getElementById('feedback-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  const status = document.getElementById('form-status');
  status.textContent = '';
  // Simple client-side validation
  const name = this.name.value.trim();
  const email = this.email.value.trim();
  const role = this.role.value;
  const message = this.message.value.trim();
  if (!name || !email || !role || !message) {
    status.textContent = 'Please fill all fields.';
    status.className = 'text-red-600 mt-2';
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = 'Invalid email address.';
    status.className = 'text-red-600 mt-2';
    return;
  }
  // POST to backend
  try {
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, role, message })
    });
    const result = await res.json();
    if (res.ok) {
      status.textContent = 'Thank you for your feedback!';
      status.className = 'text-green-600 mt-2';
      this.reset();
    } else {
      status.textContent = result.error || 'Submission failed.';
      status.className = 'text-red-600 mt-2';
    }
  } catch (err) {
    status.textContent = 'Network error. Please try again.';
    status.className = 'text-red-600 mt-2';
  }
});