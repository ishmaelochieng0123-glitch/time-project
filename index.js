let hours = now.getHours();
let ampm = hours >= 12 ? "PM" : "AM";
hours = hours % 12 || 12;