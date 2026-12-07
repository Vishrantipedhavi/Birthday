# A Little Love Note For You — Birthday Website

A responsive, romantic birthday surprise website built with plain HTML, CSS and JavaScript.

## Run it
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. For the best experience, use a local development server such as VS Code Live Server.

No build tools or package installation are required. Google Fonts are loaded online; the rest of the project is local.

## Personalise it
- Edit the letter in `index.html` inside `#letterCard`.
- Change the birthday wishes and the four cards in `#reasons`.
- Add your own photos using the photo upload boxes when the page is open.
- To permanently include photos for sharing, put image files in a folder such as `images/`, then replace the photo-slot upload placeholders in `index.html` with `<img src="images/your-photo.jpg" alt="...">` and remove the corresponding upload input and placeholder text.
- Change colours and spacing in `style.css`.

## Share it online
Upload the extracted project folder to a static hosting service such as GitHub Pages, Netlify, or Vercel. If you want the recipient to see your selected photos, include those image files in the project before publishing.

## Notes
- The music button creates a soft generated tone using the browser Audio API; it is not a song recording.
- The photo picker previews images in the current browser session. Selected local photos are not automatically uploaded or shared.
