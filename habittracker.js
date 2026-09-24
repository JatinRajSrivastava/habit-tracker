document.addEventListener('DOMContentLoaded', () => {
    const habitForm = document.getElementById('add-habit-form');
    const habitInput = document.getElementById('habit-name');
    const habitTableBody = document.getElementById('habit-table-body');

    // Load saved habits from localStorage
    let habits = JSON.parse(localStorage.getItem('habits')) || [];

    // Save and re-render helper
    function saveAndRender() {
        localStorage.setItem('habits', JSON.stringify(habits));
        renderHabits();
    }

    function renderHabits() {
        // Clear all existing rows in tbody cleanly
        habitTableBody.innerHTML = '';

        habits.forEach((habit, index) => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${habit.name}</td>
                <td>${habit.streak} days</td>
                <td>${habit.lastDone || 'Never'}</td>
                <td>
                    <button class="btn btn-done" data-index="${index}">Done Today</button>
                    <button class="btn btn-delete" data-index="${index}">Delete</button>
                </td>
            `;
            habitTableBody.appendChild(row);
        });
    }

    // Add new habit event handler
    habitForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const habitName = habitInput.value.trim();

        if (habitName === '') return;

        habits.push({
            name: habitName,
            streak: 0,
            lastDone: null
        });

        habitInput.value = '';
        saveAndRender();
    });

    // Event Delegation for table buttons (Done Today / Delete)
    habitTableBody.addEventListener('click', (e) => {
        const target = e.target;
        const index = target.dataset.index;

        if (index === undefined) return;

        // Mark Done Click
        if (target.classList.contains('btn-done')) {
            const today = new Date().toLocaleDateString();
            
            // Prevent incrementing streak multiple times on the same day
            if (habits[index].lastDone === today) {
                alert('You already marked this habit as done today!');
                return;
            }

            habits[index].streak += 1;
            habits[index].lastDone = today;
            saveAndRender();
        }

        // Delete Click
        if (target.classList.contains('btn-delete')) {
            habits.splice(index, 1);
            saveAndRender();
        }
    });

    // Initial render
    renderHabits();
});