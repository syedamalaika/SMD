document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar Toggle
    const sidebar = document.getElementById('sidebar');
    const content = document.getElementById('content');
    const sidebarCollapse = document.getElementById('sidebarCollapse');

    if (sidebarCollapse) {
        sidebarCollapse.addEventListener('click', () => {
            sidebar.classList.toggle('active');
            content.classList.toggle('active');
        });
    }

    // 2. Set Current Date
    const setDate = () => {
        const dateEl = document.getElementById('currentDate');
        if (dateEl) {
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            dateEl.innerHTML = `<i class="bi bi-calendar3 me-2"></i> ${new Date().toLocaleDateString('en-US', options)}`;
        }
    };
    setDate();

    // 3. Mock Data
    const statsData = [
        { title: 'Total Students', value: '1,240', icon: 'bi-people-fill', color: 'primary', trend: '+12% from last month' },
        { title: 'Total Teachers', value: '84', icon: 'bi-person-badge-fill', color: 'success', trend: '+2 new this month' },
        { title: 'Attendance Rate', value: '94.2%', icon: 'bi-calendar-check-fill', color: 'info', trend: '-0.5% from yesterday' },
        { title: 'Fee Collection', value: '$45,200', icon: 'bi-cash-stack', color: 'warning', trend: '75% of total target' },
    ];

    const students = [
        { id: 'STU-001', name: 'Alice Johnson', class: 'Grade 10-A', joinDate: 'Jan 12, 2026', attendance: '98%', status: 'Paid', img: 'https://i.pravatar.cc/150?u=alice' },
        { id: 'STU-002', name: 'Bob Smith', class: 'Grade 11-B', joinDate: 'Jan 15, 2026', attendance: '85%', status: 'Pending', img: 'https://i.pravatar.cc/150?u=bob' },
        { id: 'STU-003', name: 'Charlie Davis', class: 'Grade 9-C', joinDate: 'Feb 01, 2026', attendance: '92%', status: 'Paid', img: 'https://i.pravatar.cc/150?u=charlie' },
        { id: 'STU-004', name: 'Diana Prince', class: 'Grade 12-A', joinDate: 'Feb 03, 2026', attendance: '100%', status: 'Paid', img: 'https://i.pravatar.cc/150?u=diana' },
        { id: 'STU-005', name: 'Ethan Hunt', class: 'Grade 10-B', joinDate: 'Feb 05, 2026', attendance: '78%', status: 'Overdue', img: 'https://i.pravatar.cc/150?u=ethan' },
        { id: 'STU-006', name: 'Fiona Gallagher', class: 'Grade 11-A', joinDate: 'Feb 06, 2026', attendance: '95%', status: 'Paid', img: 'https://i.pravatar.cc/150?u=fiona' },
    ];

    // 4. Render Stats
    const renderStats = () => {
        const container = document.getElementById('stats-container');
        if (!container) return;

        container.innerHTML = statsData.map(stat => `
            <div class="col-md-6 col-lg-3">
                <div class="card border-0 shadow-sm stat-card">
                    <div class="card-body p-4">
                        <div class="d-flex align-items-center mb-3">
                            <div class="icon-box bg-${stat.color}-light text-${stat.color} me-3">
                                <i class="bi ${stat.icon}"></i>
                            </div>
                            <div>
                                <p class="text-muted small mb-0">${stat.title}</p>
                                <h4 class="fw-bold mb-0">${stat.value}</h4>
                            </div>
                        </div>
                        <div class="trend small">
                            <span class="${stat.trend.includes('+') ? 'text-success' : 'text-danger'} fw-medium">${stat.trend}</span>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    };

    // 5. Render Students Table
    const renderStudents = (data) => {
        const tableBody = document.getElementById('studentData');
        if (!tableBody) return;

        tableBody.innerHTML = data.map(stu => `
            <tr>
                <td class="ps-4 fw-medium text-muted">${stu.id}</td>
                <td>
                    <div class="d-flex align-items-center">
                        <img src="${stu.img}" alt="${stu.name}" class="student-img me-3">
                        <span class="fw-bold">${stu.name}</span>
                    </div>
                </td>
                <td>${stu.class}</td>
                <td>${stu.joinDate}</td>
                <td>
                    <div class="d-flex align-items-center">
                        <span class="me-2 small">${stu.attendance}</span>
                        <div class="progress" style="width: 60px; height: 4px;">
                            <div class="progress-bar bg-primary" style="width: ${stu.attendance}"></div>
                        </div>
                    </div>
                </td>
                <td>
                    <span class="badge rounded-pill badge-soft-${stu.status === 'Paid' ? 'success' : stu.status === 'Pending' ? 'warning' : 'danger'} px-3">
                        ${stu.status}
                    </span>
                </td>
                <td class="text-end pe-4">
                    <div class="dropdown">
                        <button class="btn btn-sm btn-icon border-0" data-bs-toggle="dropdown">
                            <i class="bi bi-three-dots-vertical"></i>
                        </button>
                        <ul class="dropdown-menu dropdown-menu-end shadow border-0">
                            <li><a class="dropdown-item" href="#"><i class="bi bi-eye me-2"></i> View Profile</a></li>
                            <li><a class="dropdown-item" href="#"><i class="bi bi-pencil me-2"></i> Edit</a></li>
                            <li><hr class="dropdown-divider"></li>
                            <li><a class="dropdown-item text-danger" href="#"><i class="bi bi-trash me-2"></i> Delete</a></li>
                        </ul>
                    </div>
                </td>
            </tr>
        `).join('');
    };

    // 6. Charts Implementation
    const initCharts = () => {
        // Attendance Chart
        const attendanceCtx = document.getElementById('attendanceChart');
        if (attendanceCtx) {
            new Chart(attendanceCtx, {
                type: 'line',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                    datasets: [{
                        label: 'Attendance Rate (%)',
                        data: [95, 92, 98, 94, 91, 88, 93],
                        borderColor: '#6366f1',
                        backgroundColor: 'rgba(99, 102, 241, 0.1)',
                        fill: true,
                        tension: 0.4,
                        borderWidth: 3,
                        pointBackgroundColor: '#fff',
                        pointBorderColor: '#6366f1',
                        pointBorderWidth: 2,
                        pointRadius: 4
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false }
                    },
                    scales: {
                        y: {
                            beginAtZero: false,
                            min: 80,
                            max: 100,
                            grid: { color: 'rgba(0,0,0,0.05)' }
                        },
                        x: {
                            grid: { display: false }
                        }
                    }
                }
            });
        }

        // Fee Distribution Chart (Doughnut)
        const feeCtx = document.getElementById('feeChart');
        if (feeCtx) {
            new Chart(feeCtx, {
                type: 'doughnut',
                data: {
                    labels: ['Collected', 'Pending', 'Overdue'],
                    datasets: [{
                        data: [75, 15, 10],
                        backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                        borderWidth: 0,
                        hoverOffset: 10
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    cutout: '75%',
                    plugins: {
                        legend: { display: false }
                    }
                }
            });
        }
    };

    // 7. Search Functionality
    const studentSearch = document.getElementById('studentSearch');
    if (studentSearch) {
        studentSearch.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const filtered = students.filter(s =>
                s.name.toLowerCase().includes(term) ||
                s.id.toLowerCase().includes(term) ||
                s.class.toLowerCase().includes(term)
            );
            renderStudents(filtered);
        });
    }

    // Initialize everything
    renderStats();
    renderStudents(students);
    initCharts();
});
