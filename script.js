/**
 * Horse Riding Sessions Calendar
 * Pulls data from Google Sheets and displays it as a calendar
 */

// ============================================
// CONFIGURATION - CUSTOMIZE THIS FOR YOUR SHEET
// ============================================
const CONFIG = {
    // Live Google Sheets CSV export URL - updates in real-time from your sheet
    sheetCsvUrl: 'https://docs.google.com/spreadsheets/d/1RD2wRbGR2qrq6_7eW2p2iMiNlKmWHZ1zZyZiFr5FORc/export?format=csv&gid=1341134581',
    
    // Fallback: a locally maintained JSON file
    jsonDataUrl: 'data.json',
    
    // Choose which data source to use: 'csv', 'json', or 'mock'
    dataSource: 'csv', // Using live CSV from your Google Sheet
};

// ============================================
// MOCK DATA - Remove this when using real data
// ============================================
const MOCK_DATA = [
    {
        date: '2026-04-02', // Thursday
        sessionNumber: 1,
        driver: { name: 'Sarah Johnson', paid: true },
        riders: [
            { name: 'Emma Wilson', paid: true },
            { name: 'Lily Brown', paid: false },
            { name: 'Sophie Davis', paid: true },
            { name: null, paid: null } // Open slot
        ]
    },
    {
        date: '2026-04-06', // Monday
        sessionNumber: 2,
        driver: { name: 'Tom Anderson', paid: true },
        riders: [
            { name: 'Olivia Smith', paid: true },
            { name: 'Ava Taylor', paid: true },
            { name: null, paid: null },
            { name: null, paid: null }
        ]
    },
    {
        date: '2026-04-09', // Thursday
        sessionNumber: 3,
        driver: null,
        riders: [
            { name: 'Ivy Martinez', paid: false },
            { name: 'Grace White', paid: true },
            { name: null, paid: null },
            { name: null, paid: null }
        ]
    },
    {
        date: '2026-04-13', // Monday
        sessionNumber: 4,
        driver: { name: 'James Wilson', paid: true },
        riders: [
            { name: 'Hannah Moore', paid: true },
            { name: 'Charlotte Lee', paid: false },
            { name: 'Mia Anderson', paid: true },
            { name: 'Ella Jackson', paid: true }
        ]
    },
    {
        date: '2026-04-16', // Thursday
        sessionNumber: 5,
        driver: { name: 'Michael Brown', paid: true },
        riders: [
            { name: 'Scarlett Young', paid: true },
            { name: 'Natalie Harris', paid: true },
            { name: null, paid: null },
            { name: null, paid: null }
        ]
    },
    {
        date: '2026-04-20', // Monday
        sessionNumber: 6,
        driver: null,
        riders: [
            { name: 'Riley Perez', paid: true },
            { name: 'Zoe Garcia', paid: false },
            { name: null, paid: null },
            { name: null, paid: null }
        ]
    },
    {
        date: '2026-04-23', // Thursday
        sessionNumber: 7,
        driver: { name: 'David Miller', paid: true },
        riders: [
            { name: 'Lucy Davis', paid: true },
            { name: 'Stella Rodriguez', paid: true },
            { name: 'Violet Martin', paid: false },
            { name: null, paid: null }
        ]
    },
    {
        date: '2026-04-27', // Monday
        sessionNumber: 8,
        driver: { name: 'Christopher Taylor', paid: false },
        riders: [
            { name: 'Audrey Thomas', paid: true },
            { name: null, paid: null },
            { name: null, paid: null },
            { name: null, paid: null }
        ]
    }
];

// ============================================
// DATA FETCHING FUNCTIONS
// ============================================

async function fetchData() {
    try {
        document.getElementById('loading').style.display = 'block';
        document.getElementById('error').style.display = 'none';
        
        // Add loading state to refresh button
        const refreshBtn = document.getElementById('refresh-btn');
        if (refreshBtn) {
            refreshBtn.disabled = true;
            refreshBtn.style.opacity = '0.6';
        }

        let data;

        if (CONFIG.dataSource === 'mock') {
            data = MOCK_DATA;
        } else if (CONFIG.dataSource === 'csv') {
            data = await fetchFromCSV(CONFIG.sheetCsvUrl);
        } else if (CONFIG.dataSource === 'json') {
            data = await fetchFromJSON(CONFIG.jsonDataUrl);
        } else {
            throw new Error('Invalid data source configuration');
        }

        // Sort by date (chronological order - earliest first)
        data.sort((a, b) => new Date(a.date) - new Date(b.date));

        displaySessions(data);
        updateLastUpdated();
    } catch (error) {
        showError(`Error loading sessions: ${error.message}`);
        console.error('Error:', error);
    } finally {
        document.getElementById('loading').style.display = 'none';
        // Reset refresh button
        const refreshBtn = document.getElementById('refresh-btn');
        if (refreshBtn) {
            refreshBtn.disabled = false;
            refreshBtn.style.opacity = '1';
        }
    }
}

async function fetchFromCSV(url) {
    /**
     * Custom parser for the RISD Horse Riding Sign-Up Sheet CSV
     * Sheet layout:
     *   Monday sessions:  "Session" in col B (index 1), date in col C (index 2)
     *   Thursday sessions: "Session" in col J (index 9), date in col K (index 10)
     *   Names start 2 rows below the Session header (row 0 = col header row, skipped)
     *   Slot 1 (first data row) = Van Driver; slots 2-5 = riders
     */

    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const csvText = await response.text();
    const lines = csvText.trim().split('\n');
    const data = lines.map(line => parseCSVLine(line));

    const sessions = [];

    for (let rowIdx = 0; rowIdx < data.length; rowIdx++) {
        const row = data[rowIdx];

        // Monday session: "Session" in col B (index 1), date in col C (index 2)
        if (row[1] && row[1].trim() === 'Session' && row[2]) {
            const dateMatch = row[2].trim().match(/April\s+(\d+)(?:st|nd|rd|th),\s+Monday/i);
            if (dateMatch) {
                const date = `2026-04-${String(parseInt(dateMatch[1])).padStart(2, '0')}`;
                const sessionData = { date, driver: null, riders: [] };

                // Read 5 rows: first is driver slot, next 4 are rider slots
                for (let j = rowIdx + 2; j < rowIdx + 7 && j < data.length; j++) {
                    const name = (data[j][1] || '').trim();
                    if (j === rowIdx + 2) {
                        if (name && name !== 'VAN DRIVER') sessionData.driver = { name };
                    } else {
                        sessionData.riders.push({ name: name || null });
                    }
                }

                while (sessionData.riders.length < 4) sessionData.riders.push({ name: null });
                sessions.push(sessionData);
            }
        }

        // Thursday session: "Session" in col J (index 9), date in col K (index 10)
        if (row[9] && row[9].trim() === 'Session' && row[10]) {
            const dateMatch = row[10].trim().match(/April\s+(\d+)(?:st|nd|rd|th),\s+Thursday/i);
            if (dateMatch) {
                const date = `2026-04-${String(parseInt(dateMatch[1])).padStart(2, '0')}`;
                const sessionData = { date, driver: null, riders: [] };

                // Read 5 rows: first is driver slot, next 4 are rider slots
                for (let j = rowIdx + 2; j < rowIdx + 7 && j < data.length; j++) {
                    const name = (data[j][9] || '').trim();
                    if (j === rowIdx + 2) {
                        if (name && name !== 'VAN DRIVER') sessionData.driver = { name };
                    } else {
                        sessionData.riders.push({ name: name || null });
                    }
                }

                while (sessionData.riders.length < 4) sessionData.riders.push({ name: null });
                sessions.push(sessionData);
            }
        }
    }

    return sessions;
}

function parseCSVLine(line) {
    /**
     * Parse a CSV line handling quoted values
     */
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    
    result.push(current.trim());
    return result;
}

async function fetchFromJSON(url) {
    /**
     * Expected JSON format:
     * [
     *   {
     *     "date": "2026-04-02",
     *     "sessionNumber": 1,
     *     "driver": { "name": "Sarah Johnson", "paid": true } or null,
     *     "riders": [
     *       { "name": "Emma Wilson", "paid": true },
     *       { "name": null, "paid": null }
     *     ]
     *   }
     * ]
     */
    
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    return await response.json();
}

// ============================================
// DISPLAY FUNCTIONS
// ============================================

function displaySessions(sessions) {
    const container = document.getElementById('sessions-container');
    container.innerHTML = '';

    if (sessions.length === 0) {
        container.innerHTML = '<p class="open-slot">No sessions found for April 2026</p>';
        return;
    }

    sessions.forEach((session, index) => {
        const sessionElement = createSessionElement(session, index);
        container.appendChild(sessionElement);
    });
}

function createSessionElement(session, index) {
    // Parse date string YYYY-MM-DD without timezone conversion
    const [year, month, day] = session.date.split('-').map(Number);
    const date = new Date(year, month - 1, day); // Month is 0-indexed
    
    const dateStr = date.toLocaleDateString('en-US', { 
        weekday: 'long', 
        month: 'short', 
        day: 'numeric' 
    });

    const sessionDiv = document.createElement('div');
    sessionDiv.className = 'session-item';
    sessionDiv.innerHTML = `
        <div class="session-header" onclick="toggleSession(this)">
            <div class="session-date">${dateStr}</div>
            <div class="toggle-icon">▼</div>
        </div>
        <div class="session-content">
            <div class="session-details">
                ${createDriverSection(session.driver)}
                ${createRidersSection(session.riders)}
            </div>
        </div>
    `;

    return sessionDiv;
}

function createDriverSection(driver) {
    if (!driver) {
        return `
            <div class="section">
                <div class="section-title">Van Driver</div>
                <div class="open-slot">Open slot</div>
            </div>
        `;
    }

    return `
        <div class="section van-driver">
            <div class="section-title">Van Driver</div>
            <div class="person-item">
                <span class="person-name">${escapeHtml(driver.name)}</span>
            </div>
        </div>
    `;
}

function createRidersSection(riders) {
    let ridersHtml = '<div class="section"><div class="section-title">Riders</div>';

    let hasRiders = false;
    riders.forEach(rider => {
        if (rider.name) {
            hasRiders = true;
            ridersHtml += `
                <div class="person-item">
                    <span class="person-name">${escapeHtml(rider.name)}</span>
                </div>
            `;
        } else {
            ridersHtml += '<div class="open-slot">Open slot</div>';
        }
    });

    if (!hasRiders) {
        ridersHtml += '<div class="open-slot">No riders registered yet</div>';
    }

    ridersHtml += '</div>';
    return ridersHtml;
}

function toggleSession(headerElement) {
    const sessionItem = headerElement.closest('.session-item');
    sessionItem.classList.toggle('open');
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.style.display = 'block';
}

function updateLastUpdated() {
    const now = new Date();
    const timeStr = now.toLocaleString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
    document.getElementById('last-updated').textContent = timeStr;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// INITIALIZATION
// ============================================

// Load data when page loads
document.addEventListener('DOMContentLoaded', () => {
    fetchData();
    
    // Auto-refresh every 5 minutes (300000 milliseconds)
    setInterval(fetchData, 5 * 60 * 1000);
});
