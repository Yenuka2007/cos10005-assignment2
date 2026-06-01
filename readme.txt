Name: Yenuka Bimsara Jayathunga Geekiyanage
Assignment 2: ReserveBite Platform

Website Structure:
- index.html: Introduces the platform
- restaurants.html: Lists six restaurant options
- recommend.html: User preference forms and JS rule-based logic
- register.html: Registration form with front-end validation
- reservation.html: Dynamic reservation form posting to Mercury
- css/style.css: External CSS file for global styling and responsive layouts
- js/script.js: External JS file housing validation, dynamic display, and DOM logic
- images/: Contains site logo and restaurant placeholders

GitHub Repository: 
[Insert your GitHub link here]

JavaScript Validation Logic:
- The Registration form listens for the submit event. It uses regular expressions to check if the username contains only valid characters, the email is properly formatted, and the password meets complexity requirements (uppercase, lowercase, number, special char). If criteria fail, an array collects error strings and injects them into the DOM, halting submission using e.preventDefault().
- The Reservation form executes similar length and format checks for contact info, verifies dates are mathematically in the future using the Date object, and conditionally assesses the length of the credit card string (15 or 16) based on the chosen dropdown type.

Known Issues:
None. Tested and validated properly.

References:
Images: 
https://www.hiddencitysecrets.com.au/sydney/dining-room-restaurant-cbd-restaurants-sydney/
https://www.dreamstime.com/photos-images/gourmet-pastry-latte-art-coffee-rustic-plate.html
https://www.yelp.com/search?find_desc=Pool+Table&find_near=link-and-pin-northcross-huntersville
https://nomoneynotime.com.au/healthy-easy-recipes/chicken-burrito
https://en.wikipedia.org/wiki/Coffee
https://food52.com/recipes/85640-best-kathi-kabab-roll-recipe