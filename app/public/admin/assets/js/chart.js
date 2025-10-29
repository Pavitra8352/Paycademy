// Charts
// revenue Chart
const ctxRevenue = document.getElementById('revenueChart')?.getContext('2d');
if (ctxRevenue) {
    new Chart(ctxRevenue, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Revenue (₹)',
                data: [25000, 32000, 28000, 35000, 42000, 50000],
                borderColor: '#0d6efd',
                backgroundColor: 'rgba(13, 110, 253, 0.2)',
                fill: true,
                tension: 0.3
            }]
        }
    });
}

// lectures Chart
const ctxLectures = document.getElementById('lecturesChart')?.getContext('2d');
if (ctxLectures) {
    new Chart(ctxLectures, {
        type: 'bar',
        data: {
            labels: ['Math', 'Science', 'English', 'History', 'Art'],
            datasets: [{
                label: 'Lectures',
                data: [15, 20, 12, 18, 10],
                backgroundColor: '#6610f2'
            }]
        }
    });
}

// Revenue Over Time Chart
new Chart(document.getElementById('revenueOverTimeChart'), {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Revenue (₹)',
            data: [30000, 45000, 40000, 50000, 60000, 75000],
            borderColor: '#0d6efd',
            backgroundColor: 'rgba(13, 110, 253, 0.2)',
            fill: true,
            tension: 0.3
        }]
    }
});

// Enrollments Over Time Chart
new Chart(document.getElementById('enrollmentsOverTimeChart'), {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
            label: 'Enrollments',
            data: [120, 150, 140, 160, 180, 200],
            borderColor: '#198754',
            backgroundColor: 'rgba(25, 135, 84, 0.2)',
            fill: true,
            tension: 0.3
        }]
    }
});