# User Directory Application

## Overview
This is a modern web application that fetches and displays user data from the JSONPlaceholder API. The application features a clean, responsive UI with search functionality, detailed user cards, and company information modals.

## Features

### UI Features
- **Modern Design**: Clean, professional layout with a gradient header and card-based user display
- **Responsive Layout**: Fully responsive design that works well on all device sizes
- **Animated Elements**: Smooth animations for loading cards and modals
- **Improved Typography**: Better font choices and text hierarchy

### Functional Features
- **Real-time Search**: Filter users as you type with debounced search functionality
- **Detailed User Cards**: Comprehensive user information with icons and structured layout
- **Company Information Modal**: Click "View Company" to see additional company details in a modal
- **Improved Error Handling**: Clear visual indicators for loading, errors, and empty results
- **Status Messages**: User-friendly messages for different application states

## Technical Implementation
- **Fetch API**: Uses JavaScript's native Fetch API to retrieve data from JSONPlaceholder
- **Vanilla JavaScript**: Built with pure JavaScript without any frameworks
- **CSS Grid & Flexbox**: Modern layout techniques for responsive design
- **Error Handling**: Comprehensive error states with clear user feedback
- **Data Caching**: Stores fetched data to enable filtering without refetching

## How to Run
1. Clone or download this repository
2. Navigate to the project directory
3. Start a local server (e.g., `python -m http.server 8000`)
4. Open your browser and navigate to `http://localhost:8000`

## Testing Error Handling
To test the error handling functionality:
1. Open the application in your browser
2. Disconnect from the internet or disable your network connection
3. Click the "Reload" button
4. Observe the error message displayed
5. Reconnect to the internet and click "Reload" again to restore functionality

## Files
- **index.html**: Main HTML structure
- **styles.css**: All styling for the application
- **script.js**: JavaScript functionality including API calls and DOM manipulation

## API
This application uses the [JSONPlaceholder](https://jsonplaceholder.typicode.com/) API, specifically the `/users` endpoint to fetch user data.