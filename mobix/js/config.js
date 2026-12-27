/* ===== EDIT YOUR SHOP HERE. All details below are PLACEHOLDERS. ===== */
const CONFIG = {
  store: "MOBIX MOBILE HUB", tagline: "Your Next Phone. Your Best Deal.",
  owner: "Rahul Verma (placeholder)", ownerPhoto: "assets/images/owner.jpg",
  phone: "+91 98765 43210", whatsapp: "919876543210",
  email: "hello@mobixmobile.in",
  address: "Shop No. 12, Shankar Nagar, Raipur, Chhattisgarh (placeholder)",
  hours: "Mon to Sun, 10:30 AM to 9:00 PM (placeholder)",
  mapQuery: "Shankar Nagar, Raipur, Chhattisgarh",   // or "lat,lng" of the shop
  mapEmbed: "",        // paste the Google Maps "Embed a map" src URL (optional)
  instagram: "#", facebook: "#", reviews: "#",
  kre8iq: "#",         // KRE8IQ website URL
  formspree: ""        // https://formspree.io/f/xxxxxxx
};

/* [brand, model, description, price ("" = Ask for price), image file, availability] */
const PHONES = [
 ["Apple","iPhone 16 Pro","Pro cameras in a titanium body.","","iphone-16-pro.png"],
 ["Apple","iPhone 16","A18 chip with Camera Control.","","iphone-16.png"],
 ["Samsung","Galaxy S25 Ultra","Large screen, S Pen and 200 MP camera.","","galaxy-s25-ultra.png"],
 ["Samsung","Galaxy S25","A compact flagship with Galaxy AI.","","galaxy-s25.png"],
 ["OnePlus","OnePlus 13","Flagship speed and a big battery.","","oneplus-13.png"],
 ["OnePlus","OnePlus Nord 5","Strong performance in the mid-range.","","oneplus-nord-5.png"],
 ["Nothing","Phone (3)","A distinctive design with Glyph Matrix.","","nothing-phone-3.png"],
 ["Redmi","Note 14 Pro+","200 MP camera and fast charging.","","redmi-note-14-pro-plus.png"]
];
/* [model, storage, condition, battery, price, image] - sample listings, replace with real stock */
const USED = [
 ["iPhone 13","128 GB","Excellent","__%","","used-iphone-13.jpg"],
 ["Galaxy S23","256 GB","Good","__%","","used-galaxy-s23.jpg"],
 ["OnePlus 11","128 GB","Good","__%","","used-oneplus-11.jpg"]
];
/* [name, description, price, image] */
const ACCESSORIES = [
 ["Wireless Earbuds","Music and calls without wires.","","earbuds.jpg"],
 ["Headphones","Over-ear comfort for long listening.","","headphones.jpg"],
 ["Bluetooth Speakers","Portable sound for home and travel.","","speaker.jpg"],
 ["Smartwatches","Notifications and fitness on your wrist.","","smartwatch.jpg"],
 ["Power Banks","Keep charging on the move.","","power-bank.jpg"],
 ["Fast Chargers","Matched to your phone's charging standard.","","charger.jpg"],
 ["USB Cables","Type-C, Lightning and more.","","cable.jpg"],
 ["Phone Cases","Everyday protection and style.","","case.jpg"],
 ["Screen Protectors","Guard your display from scratches.","","protector.jpg"],
 ["Other Gadgets","Ask us for what you need.","","gadgets.jpg"]
];
