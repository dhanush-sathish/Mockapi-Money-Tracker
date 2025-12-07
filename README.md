# Money Tracker

A simple yet powerful expense tracking application built with vanilla JavaScript and integrated with MockAPI for data persistence.

## Features

- ✅ **Add Expenses** - Create new expense entries with item name and amount
- ✅ **View All Expenses** - Display all tracked expenses in a clean list format
- ✅ **Edit Expenses** - Modify existing expense details
- ✅ **Delete Expenses** - Remove individual expense records
- ✅ **Clear All** - Delete all expenses with a confirmation dialog
- ✅ **Total Calculation** - Real-time total expense calculation
- ✅ **Data Persistence** - All data is saved to MockAPI server
- ✅ **Responsive UI** - Built with Materialize CSS for mobile-friendly design

## Technologies Used

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Materialize CSS 1.0.0
- **Icons**: Font Awesome 6.7.2
- **Backend**: MockAPI.io
- **API Endpoint**: `https://69358b68fa8e704dafbe28a1.mockapi.io/moneytracker/expenses/items`

## Project Structure

```
├── index.html          # Main HTML file
├── css
│   └── styles.css      # Custom styles
├── js
│   ├── app.js          # Main JavaScript file
│   ├── ui.js           # UI related JavaScript
│   └── api.js          # API communication
└── README.md           # Project documentation
```

## Architecture

The application follows the **MVC (Model-View-Controller)** pattern with three main controllers:

### 1. **Item Controller** (Model)
Manages all data operations and API communications:
- `fetchItems()` - Get all expenses from API
- `addItem()` - Create new expense
- `updateItem()` - Modify existing expense
- `deleteItem()` - Remove single expense
- `clearAllItems()` - Delete all expenses

### 2. **UI Controller** (View)
Handles all UI rendering and user interactions:
- `populateItemList()` - Render expenses list
- `addItemToList()` - Add item to DOM
- `updateItemInList()` - Update item in DOM
- `deleteItemFromList()` - Remove item from DOM
- `showEditMode()` / `showAddMode()` - Toggle button states

### 3. **App Controller** (Controller)
Manages event listeners and application flow:
- `itemAddSubmit()` - Handle add expense
- `editItem()` - Handle edit button click
- `updateItem()` - Handle update submission
- `deleteItem()` - Handle delete operation
- `clearAll()` - Handle clear all operation
- `updateTotal()` - Calculate and display total

## How to Use

### 1. **Adding an Expense**
   - Enter item name in the first input field
   - Enter amount in the second input field
   - Click **"Add Task"** button
   - Item will be added to the list and saved to server

### 2. **Editing an Expense**
   - Click the **pencil icon** next to any expense
   - Fields will populate with current values
   - Three buttons appear: Update, Delete, Back
   - Modify the values as needed
   - Click **"Update Task"** to save changes

### 3. **Deleting an Expense**
   - Click the **pencil icon** to enter edit mode
   - Click the **"Delete Task"** button
   - Item will be removed from list and server

### 4. **Going Back**
   - Click the **"Back"** button to cancel editing
   - Form returns to "Add" mode
   - Fields are cleared

### 5. **Clear All Expenses**
   - Click **"Clear All"** button in navbar
   - Confirm the action in dialog
   - All expenses will be deleted from list and server

## CRUD Operations

| Operation | Method | Endpoint | Description |
|-----------|--------|----------|-------------|
| **Create** | POST | `/items` | Add new expense |
| **Read** | GET | `/items` | Fetch all expenses |
| **Update** | PUT | `/items/{id}` | Modify existing expense |
| **Delete** | DELETE | `/items/{id}` | Remove expense |

## Installation & Setup

1. Clone the repository:
   ```bash
   git clone https://github.com/dhanush-sathish/Money_Tracker.git
   ```
2. Open `index.html` in your browser to view the app.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Made with ❤️ by Dhanush Sathish
