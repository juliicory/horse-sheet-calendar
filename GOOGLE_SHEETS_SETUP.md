# Google Sheets Setup Guide

This guide walks you through setting up your Google Sheet for use with the Horse Riding Calendar website.

## Step 1: Create or Open Your Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet or open an existing one
3. Rename it to something like "Horse Riding Sessions April"

## Step 2: Set Up the Column Headers

Create columns in this exact order:

| Column A | Column B | Column C | Column D | Column E | Column F | Column G | Column H | Column I | Column J | Column K | Column L |
|----------|----------|----------|----------|----------|----------|----------|----------|----------|----------|----------|----------|
| Date | Session Number | Driver Name | Driver Paid | Rider 1 Name | Rider 1 Paid | Rider 2 Name | Rider 2 Paid | Rider 3 Name | Rider 3 Paid | Rider 4 Name | Rider 4 Paid |

**Important:** Headers are case-sensitive and must match exactly!

## Step 3: Fill in Your Data

### Date Column (Column A)
- Format: `YYYY-MM-DD` (e.g., `2026-04-02`)
- Must be a valid date
- Sessions will be sorted chronologically

### Session Number (Column B)
- Sequential number (1, 2, 3, 4...)
- Displayed as "Session 1", "Session 2", etc.

### Driver Name (Column C)
- Driver's full name
- **Leave blank** if no driver assigned (will show "Open slot")
- Only names are exported, NOT emails

### Driver Paid (Column D)
- Enter exactly `Yes` or `No`
- Case-insensitive
- Determines the color dot:
  - `Yes` = 🟢 Green dot
  - `No` = 🔴 Red dot

### Rider Names & Paid (Columns E-L)
- Repeat pattern: Name, Paid, Name, Paid...
- You can add more rider columns as needed
- **Leave blank** for open slots
- Rider 1: Columns E-F
- Rider 2: Columns G-H
- Rider 3: Columns I-J
- Rider 4: Columns K-L
- To add Rider 5: Columns M-N, etc.

## Step 4: Example Data

Here's a filled-in example:

```
Date            | Session # | Driver Name      | Driver Paid | Rider 1 Name    | Rider 1 Paid | Rider 2 Name  | Rider 2 Paid | Rider 3 Name    | Rider 3 Paid | Rider 4 Name | Rider 4 Paid
2026-04-02      | 1         | Sarah Johnson    | Yes         | Emma Wilson     | Yes          | Lily Brown    | No           | Sophie Davis    | Yes          |              |
2026-04-06      | 2         | Tom Anderson     | Yes         | Olivia Smith    | Yes          | Ava Taylor    | Yes          |                 |              |              |
2026-04-09      | 3         |                  |             | Ivy Martinez    | No           | Grace White   | Yes          |                 |              |              |
```

## Step 5: Export as CSV

Once your data is entered:

1. Click **File** → **Download** → **Comma-separated values (.csv)**
2. A file named something like "Horse Riding Sessions April.csv" will download
3. Save it as `data.csv` in your project folder (replace the sample file)

## Step 6: Update the Website Configuration

In the `script.js` file, change this line:

```javascript
dataSource: 'mock',  // Change this to 'csv'
```

to:

```javascript
dataSource: 'csv',
```

Done! Refresh your website in the browser and your data should appear.

## Option: Use JSON Instead (Recommended for Frequent Updates)

If you plan to update data often:

1. After exporting CSV, upload to a JSON converter
2. Or manually edit `data.json` to match your sessions
3. In `script.js`, change `dataSource: 'csv'` to `dataSource: 'json'`

### JSON Format Quick Reference

```json
{
    "date": "2026-04-02",           // YYYY-MM-DD format
    "sessionNumber": 1,              // Integer
    "driver": {
        "name": "Sarah Johnson",
        "paid": true                 // true or false
    },
    // or "driver": null for open slot
    "riders": [
        {
            "name": "Emma Wilson",
            "paid": true
        },
        {
            "name": null,            // Open slot
            "paid": null
        }
    ]
}
```

## Tips & Tricks

### Only Show Names, Not Emails
The website automatically extracts just the name from any text, so you can safely copy names with emails and only the name will display.

### Formatting in Google Sheets
- Use **Data Validation** for Driver Paid and Rider Paid columns
  - Options: Yes, No
  - This prevents typos!

### Hide Extra Columns
If you only need 2-3 riders per session, you can still have columns for 4 riders in your sheet. Leave them blank—they'll be hidden automatically.

### Color Code Your Sheet (Optional)
In Google Sheets, you can add formatting to make it easier to read:
- Green background for "Yes" (paid)
- Red background for "No" (unpaid)
- This doesn't affect the website, just helps you work in Sheets

## Troubleshooting

**Sessions not appearing after updating CSV?**
- Clear your browser cache (Ctrl+Shift+Delete)
- Make sure CSV filename is exactly `data.csv`
- Check that headers match exactly (case-sensitive!)

**Dates with wrong format?**
- Ensure all dates are `YYYY-MM-DD` (April 2 = 2026-04-02)
- Don't use 4/2/26 or other formats

**Payment dots not showing?**
- Check that Driver Paid and Rider Paid columns contain exactly "Yes" or "No"
- No extra spaces or different capitalizations

## Need More Riders?

To add Rider 5 or beyond:

1. In Google Sheets: Add columns `Rider 5 Name` and `Rider 5 Paid` (after Rider 4)
2. When you export as CSV, these will be included automatically
3. The website will display all riders you add

## Making It Live

Once you're happy with the setup:

1. **GitHub Pages** (Free): Push your project to GitHub, enable Pages in settings
2. **Netlify** (Free): Drag and drop your project folder
3. **Your Own Server**: Upload the HTML/CSS/JS files

Then share the URL with riders to check their session details!

---

**Quick Reference: What Goes Where**

| Sheet Location | Website Display |
|---|---|
| Column A: Date | "Thursday, Apr 02" |
| Column B: Session # | "Session 1" |
| Column C: Driver Name | Blue name at top |
| Column D: Driver Paid | Green/red dot |
| Columns E-L: Riders | Listed below driver |
| Rider Paid | Green/red dot for each |
| Blank cells | "Open slot" |
