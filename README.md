# FitFuel Protein Start Page

A responsive start page for a company selling protein supplements for training purposes.

## Features

- Modern, responsive design
- Hero section with call-to-action
- Product showcase with three protein types
- About section highlighting company benefits
- Customer testimonials
- Contact footer with newsletter signup
- Smooth scrolling navigation
- Basic cart functionality (console logging)
- Scroll animations

## Technologies Used

- HTML5
- CSS3 (with Flexbox and Grid)
- JavaScript (ES6+)

## How to Run

### Option 1: Using Python (Recommended)

1. Ensure Python 3 is installed on your system.
2. Open a terminal in the project directory (`/home/benjamin/test-repo`).
3. Run the following command:

   ```bash
   python3 -m http.server 8000
   ```

4. Open your web browser and navigate to `http://localhost:8000`.

### Option 2: Using Node.js (if installed)

1. Install `http-server` globally (if not already installed):

   ```bash
   npm install -g http-server
   ```

2. In the project directory, run:

   ```bash
   http-server -p 8000
   ```

3. Open your web browser and navigate to `http://localhost:8000`.

### Option 3: Direct File Opening

Simply open `index.html` in your web browser. Note that some features (like smooth scrolling) may work, but the site is designed to be served from a web server for full functionality.

## File Structure

- `index.html` - Main HTML file
- `styles.css` - CSS stylesheets
- `script.js` - JavaScript functionality
- `README.md` - This documentation file

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Customization

- Edit `index.html` to change content
- Modify `styles.css` to adjust styling
- Update `script.js` to add or change functionality

## Notes

- Images are currently using placeholder URLs. Replace with actual product images for production.
- The cart functionality is basic and logs to the console. For a real e-commerce site, integrate with a backend system.
- Newsletter subscription is simulated and doesn't send actual emails.