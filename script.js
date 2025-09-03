// Schedule data
const scheduleData = [
    {
        day: "Mon",
        slots: [
            "24AD2001A-L - S-101 - RoomNo-C007",
            "24AD2001A-L - S-101 - RoomNo-C007",
            "24CS2101R-L - S-103 - RoomNo-C624B",
            "24CS2101R-L - S-103 - RoomNo-C624B",
            "24SDCS01E-S - S-102 - RoomNo-R609",
            "24SDCS01E-S - S-102 - RoomNo-R609",
            "24SC2006-L - S-111 - RoomNo-C321B1",
            "",
            "24SDCS01E-T - S-102 - RoomNo-L302",
            "24EC2106-P - S-106 - RoomNo-R301B",
            "24EC2106-P - S-106 - RoomNo-R301B",
            "",
            "23UC0013-S - S-23 - RoomNo-BASKETBALL COURT",
            "",
            "24UC0022-P - S-101 - RoomNo-A301",
            "24UC0022-P - S-101 - RoomNo-A301"
        ]
    },
    {
        day: "Tue",
        slots: [
            "",
            "",
            "24AD2001A-P - S-101 - RoomNo-C619",
            "24AD2001A-P - S-101 - RoomNo-C619",
            "24MT2019-L - S-108 - RoomNo-C110",
            "24MT2019-L - S-108 - RoomNo-C110",
            "24CS2101R-L - S-103 - RoomNo-C623",
            "",
            "",
            "24SC2006-P - S-111 - RoomNo-C618",
            "24SC2006-P - S-111 - RoomNo-C618",
            "",
            "",
            "",
            "",
            ""
        ]
    },
    {
        day: "Wed",
        slots: [
            "24SDCS01E-L - S-102 - RoomNo-L302",
            "24SDCS01E-L - S-102 - RoomNo-L302",
            "24MT2019-T - S-108 - RoomNo-C210",
            "24MT2019-T - S-108 - RoomNo-C210",
            "24AD2001A-L - S-101 - RoomNo-C122",
            "24AD2001A-L - S-101 - RoomNo-C122",
            "24AD2103R-L - S-107 - RoomNo-C623",
            "",
            "24EC2106-L - S-106 - RoomNo-C321B2",
            "24AD2103R-P - S-107 - RoomNo-R302A",
            "24AD2103R-P - S-107 - RoomNo-R302A",
            "",
            "",
            "",
            "",
            ""
        ]
    },
    {
        day: "Thu",
        slots: [
            "",
            "",
            "24CS2101R-P - S-103 - RoomNo-C617",
            "24CS2101R-P - S-103 - RoomNo-C617",
            "24SC2006-S - S-111 - RoomNo-R307A",
            "24SC2006-S - S-111 - RoomNo-R307A",
            "24EC2106-L - S-106 - RoomNo-M101",
            "",
            "",
            "24SC2006-L - S-111 - RoomNo-C507",
            "24SC2006-L - S-111 - RoomNo-C507",
            "",
            "23UC0013-S - S-23 - RoomNo-BASKETBALL COURT",
            "",
            "",
            ""
        ]
    },
    {
        day: "Fri",
        slots: [
            "",
            "",
            "24SDCS01E-S - S-102 - RoomNo-C111",
            "24SDCS01E-S - S-102 - RoomNo-C111",
            "24AD2103R-L - S-107 - RoomNo-C411",
            "24AD2103R-L - S-107 - RoomNo-C411",
            "24AD2001A-T - S-101 - RoomNo-C623",
            "",
            "24EC2106-L - S-106 - RoomNo-C410",
            "",
            "",
            "",
            "",
            "",
            "",
            ""
        ]
    }
];

// Generate table
function generateTable() {
    const tbody = document.getElementById('scheduleBody');
    tbody.innerHTML = '';

    scheduleData.forEach((dayData, dayIndex) => {
        const row = document.createElement('tr');
        
        // Day cell
        const dayCell = document.createElement('td');
        dayCell.textContent = dayData.day;
        dayCell.className = 'day-cell';
        row.appendChild(dayCell);

        // Schedule cells
        dayData.slots.forEach((slot, slotIndex) => {
            const cell = document.createElement('td');
            cell.className = slot.trim() ? 'schedule-cell' : 'schedule-cell empty-cell';
            
            if (slot.trim()) {
                cell.innerHTML = `<div class="tooltip">${slot}<span class="tooltiptext">${slot}</span></div>`;
                cell.addEventListener('click', () => showDetails(slot, dayData.day, slotIndex + 1));
            }
            
            row.appendChild(cell);
        });

        tbody.appendChild(row);
    });
}

// Show course details
function showDetails(courseInfo, day, period) {
    const parts = courseInfo.split(' - ');
    const course = parts[0] || 'N/A';
    const section = parts[1] || 'N/A';
    const room = parts[2] || 'N/A';

    alert(`Course Details:\n\nCourse: ${course}\nSection: ${section}\nRoom: ${room}\nDay: ${day}\nPeriod: ${period}`);
}

// Search functionality
function setupSearch() {
    const searchBox = document.getElementById('searchBox');
    searchBox.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        const cells = document.querySelectorAll('.schedule-cell:not(.empty-cell)');
        
        clearHighlights();
        
        if (searchTerm) {
            cells.forEach(cell => {
                const text = cell.textContent.toLowerCase();
                if (text.includes(searchTerm)) {
                    cell.classList.add('highlight');
                }
            });
        }
    });
}

// Clear highlights
function clearHighlights() {
    const highlightedCells = document.querySelectorAll('.highlight');
    highlightedCells.forEach(cell => cell.classList.remove('highlight'));
    document.getElementById('searchBox').value = '';
}

// Export to CSV
function exportToCSV() {
    let csv = 'Day,Period 1,Period 2,Period 3,Period 4,Period 5,Period 6,Period 7,Period 8,Period 9,Period 10,Period 11,Period 12,Period 13,Period 14,Period 15,Period 16\n';
    
    scheduleData.forEach(dayData => {
        let row = dayData.day;
        dayData.slots.forEach(slot => {
            row += ',"' + slot.replace(/"/g, '""') + '"';
        });
        csv += row + '\n';
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'weekly_schedule.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Add hover effects and animations
function addInteractivity() {
    const cells = document.querySelectorAll('.schedule-cell');
    cells.forEach(cell => {
        cell.addEventListener('mouseenter', function() {
            if (!this.classList.contains('empty-cell')) {
                this.style.transform = 'scale(1.02)';
            }
        });

        cell.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });
}

// Initialize the table
document.addEventListener('DOMContentLoaded', function() {
    generateTable();
    setupSearch();
    addInteractivity();
});

// Add some dynamic effects
setInterval(() => {
    const emptyCells = document.querySelectorAll('.empty-cell');
    if (emptyCells.length > 0) {
        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        randomCell.style.background = '#e6f2ff';
        setTimeout(() => {
            randomCell.style.background = '#f8f9fa';
        }, 1000);
    }
}, 5000);
