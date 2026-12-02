HONEYBUN WEBSITE
=================

FILES
-----
index.html          Homepage
shop.html           Product catalogue, cart and order-request email handoff
custom-orders.html  Custom order enquiry
about.html          Bakery story
contact.html        Contact, hours and delivery information
faq.html            Frequently asked questions
style.css           Shared website styling
script.js           Mobile navigation and shop/cart interactions
images/             Add your approved bakery photographs here

HOW TO PREVIEW
--------------
1. Extract the ZIP into a folder.
2. Open the folder in Visual Studio Code.
3. Install/enable the Live Server extension.
4. Right-click index.html and choose "Open with Live Server".
5. Use the navigation to visit the other pages.

IMAGES TO ADD
-------------
The site uses local image paths. Add your own Honeybun photographs with these exact names:
- honeybun-hero.jpg
- honeybuns.jpg
- donut-box.jpg
- banana-bread.jpg
- bakery-kitchen.jpg
- about-baking.jpg

The original ZIP did not include bakery/product photography. Until you add these images,
the browser will show the image alt text or an empty image area. Product cards currently
use a simple decorative placeholder mark rather than unrelated stock images.

SPOTIFY PLAYLIST
----------------
The homepage has a decorative record-player illustration. Its label displays:
ABBA — HONEY, HONEY
This is a visual design detail only; no recording is played or hosted by the website.
The "Listen on Spotify" link opens the Honeybun's Sweet Jams playlist:
https://open.spotify.com/playlist/0jlI3gEYWQ5N07FkfqUQYR

SHOP AND ORDER REQUESTS
-----------------------
The cart works in the current shop page session. It is intentionally not saved when the
page is refreshed or left, because this version has no database or storage backend.

"Prepare My Order" opens the visitor's default email application with the cart contents,
contact details, fulfilment choice and payment preference prefilled. The visitor must send
the email. Honeybun must then confirm availability, delivery and payment manually.
This website does not process payments, reserve stock, or automatically confirm orders.

The custom-order form also uses a mailto handoff. It opens the visitor's email application
with the enquiry fields. A live form endpoint (for example, a configured Google Form or
form service) can replace this later if you want submissions without an email client.

BUSINESS DETAILS USED
---------------------
Honeybun
Belvedere Towers, Gurgaon, Haryana, India
Phone: +91 85950 61020
WhatsApp: +91 78273 00723
Email: hey.honeyhoneybun@gmail.com
Weekdays: 8 AM - 8 PM
Weekends: 9 AM - 11 PM

TECHNICAL NOTES
---------------
- Plain HTML, CSS and JavaScript; no framework or external JavaScript library.
- One shared stylesheet and one shared script file.
- Google Fonts are loaded online; system fallbacks are included.
- External links open in a new tab where appropriate.
- Test at 360px, 768px and 1200px widths before submission.
- Confirm all image files, contact details, prices and business policies before publishing.
- The product prices and catalogue should be reviewed by the business before accepting orders.
