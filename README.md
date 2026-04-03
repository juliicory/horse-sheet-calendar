# Horse Riding Sessions Calendar

A responsive web calendar that displays horse riding sessions pulled from a data source (Google Sheet, CSV, or JSON).

## Features

- 📅 Displays riding sessions in chronological order (upcoming first)
- 🔽 Expandable dropdown sections for each session
- 👤 Van driver displayed in blue at the top when present
- 🏇 Rider names listed below the driver
- 💰 Payment status indicated with color dots:
  - 🟢 Green = Paid
  - 🔴 Red = Not paid
- 📍 Open slots clearly marked when no one is assigned
- 📱 Fully responsive design (works on mobile and desktop)
- 🔄 Easy data source switching (CSV, JSON, or mock data)

## File Structure

```
horse-sheet-calendar/
├── index.html       # Main HTML file
├── styles.css       # Styling and layout
├── script.js        # JavaScript logic and data loading
├── data.json        # Sample JSON data (optional)
├── data.csv         # Sample CSV data (optional)
└── README.md        # This file
```

## Quick Start

1. **Download/clone the project**
2. **Open `index.html` in a web browser**
3. **See sample data displayed**

That's it! The project currently uses mock data that's embedded in `script.js`.

## Connecting to Your Google Sheet

There are three ways to use real data:

### Option 1: CSV Export (Simplest - No Authentication)

**Steps:**

1. Open your Google Sheet
2. Go to **File → Download → Comma-separated values (.csv)**
3. Save the file as `data.csv` in the project folder
4. In `script.js`, change: `dataSource: 'mock'` to `dataSource: 'csv'`

**Required CSV Format:**

```
Date,Session Number,Driver Name,Driver Paid,Rider 1 Name,Rider 1 Paid,Rider 2 Name,Rider 2 Paid,Rider 3 Name,Rider 3 Paid,Rider 4 Name,Rider 4 Paid
2026-04-02,1,Sarah Johnson,Yes,Emma Wilson,Yes,Lily Brown,No,Sophie Davis,Yes,
2026-04-06,2,Tom Anderson,Yes,Olivia Smith,Yes,Ava Taylor,Yes,,,,
```

**Headers:**
- `Date` - Format as YYYY-MM-DD (e.g., 2026-04-02)
- `Session Number` - Sequential number (1, 2, 3...)
- `Driver Name` - Leave blank for open slot
- `Driver Paid` - Yes or No
- Repeat pairs: `Rider X Name`, `Rider X Paid` for as many riders as needed

### Option 2: JSON File (Recommended)

**Steps:**

1. In `script.js`, change: `dataSource: 'mock'` to `dataSource: 'json'`
2. Edit `data.json` to match your sessions
3. The file will be automatically loaded

**JSON Format:**

```json
[
    {
        "date": "2026-04-02",
        "sessionNumber": 1,
        "driver": {
            "name": "Sarah Johnson",
            "paid": true
        },
        "riders": [
            {
                "name": "Emma Wilson",
                "paid": true
            },
            {
                "name": "Lily Brown",
                "paid": false
            },
            {
                "name": null,
                "paid": null
            }
        ]
    }
]
```

**Fields:**
- `date` (string, YYYY-MM-DD format) - The session date
- `sessionNumber` (number) - Sequential session identifier
- `driver` (object or null) - `{name: string, paid: boolean}` or `null` for open
- `riders` (array) - Array of `{name: string|null, paid: boolean|null}`

### Option 3: Google Sheets API (Advanced - Requires Authentication)

For live updates without manual exports, you can use the Google Sheets API:

1. Create a Google Cloud Project
2. Enable Google Sheets API
3. Create OAuth 2.0 credentials
4. Modify `script.js` to integrate the API

*(More detailed instructions can be provided if needed)*

## Customization

### Change Colors

Edit the hex colors in `styles.css`:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Change Title

In `index.html`:

```html
<h1>🐴 Horse Riding Sessions</h1>
```

### Add Auto-Refresh

In `script.js`, uncomment this line (bottom of file):

```javascript
// Refresh every 5 minutes (300000 milliseconds)
setInterval(fetchData, 5 * 60 * 1000);
```

### Change Sort Order

In `script.js`, find the sorting section:

```javascript
// For latest sessions first, use:
data.sort((a, b) => new Date(b.date) - new Date(a.date));

// For chronological (earliest first), use:
data.sort((a, b) => new Date(a.date) - new Date(b.date));
```

## Deployment

### Option A: GitHub Pages (Free)

1. Push to GitHub
2. Go to **Settings → Pages**
3. Select **Deploy from branch** and choose main/master
4. Your site will be live at `yourname.github.io/horse-sheet-calendar`

### Option B: Any Static Host

- **Netlify** - Drag and drop your folder
- **Vercel** - Connect GitHub repository
- **Firebase Hosting** - Follow Firebase documentation
- **Any web server** - Upload HTML, CSS, JS files

## Browser Support

Works on all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers (iOS Safari, Chrome Mobile)

## Troubleshooting

**Sessions not loading?**
- Check browser console for errors (F12)
- Verify CSV/JSON file path is correct
- Make sure data format matches requirements

**Payment status dots not appearing?**
- Ensure `paid` field is a boolean (true/false), not "Yes"/"No"
- Check JSON formatting is valid

**Styling looks broken?**
- Verify `styles.css` is in same folder as `index.html`
- Check file paths in `index.html`

## Data Source Comparison

| Feature | CSV | JSON | Google Sheets API |
|---------|-----|------|-------------------|
| Setup Time | ~2 min | ~2 min | ~15 min |
| Authentication | None | None | Requires OAuth |
| Live Updates | Manual | Manual | Automatic |
| File Size | Compact | Slightly larger | N/A |
| Best For | Quick setup | Production | Dynamic apps |

## License

Free to use and modify for personal projects.

## Questions?

Refer to the comments in `script.js` for detailed API information.
