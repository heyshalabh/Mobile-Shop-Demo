# MOBIX MOBILE HUB
Static HTML/CSS/JS site. All business details, prices and listings are placeholders.

## Run
Open index.html, or use VS Code Live Server.

## Add images (required)
Photos are NOT included. Put these exact filenames in assets/images; until then a placeholder shows.
Use renders you are permitted to use (brand press/newsroom or dealer kits from Apple, Samsung, OnePlus, Nothing, Xiaomi) and Unsplash for repair and accessory photos.
- cable.jpg
- case.jpg
- charger.jpg
- earbuds.jpg
- gadgets.jpg
- galaxy-s25-ultra.png
- galaxy-s25.png
- headphones.jpg
- iphone-16-pro.png
- iphone-16.png
- nothing-phone-3.png
- og.jpg
- oneplus-13.png
- oneplus-nord-5.png
- owner.jpg
- power-bank.jpg
- protector.jpg
- redmi-note-14-pro-plus.png
- repair.jpg
- smartwatch.jpg
- speaker.jpg
- used-galaxy-s23.jpg
- used-iphone-13.jpg
- used-oneplus-11.jpg

## Edit (js/config.js)
- Business details: CONFIG. Products and prices: PHONES, USED, ACCESSORIES. A price like "49999" shows as ₹49,999.
- To replace an image, keep the filename or change it in the array.
- Also update the name, title and meta tags in index.html if you rename the shop (headings and footer are written there).
- WhatsApp: set whatsapp to country code + number, digits only.
- Maps: set mapQuery to the shop's "lat,lng"; optionally paste an embed URL (Share > Embed a map) into mapEmbed.
- Formspree: create a form at formspree.io and paste its URL into formspree. Send a test enquiry.

## Deploy on Netlify
Unzip, open app.netlify.com/drop and drag the mobix folder in. Then use your full site URL in the og:image tag.
