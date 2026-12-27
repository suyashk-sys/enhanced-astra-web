// Edit this file to update the website. Put files in the assets folder.
window.ASTRA = {
  heroImage: "",   // e.g. "assets/aircraft.webp" (transparent or white background)
  email: "",       // contact email
  // x, y = hotspot position on the image, in percent
  parts: [
    {name:"Wing", x:25, y:45, text:"The fixed wing provides lift in forward flight, so the lift motors are not needed to hold the aircraft up while cruising."},
    {name:"Vertical lift propulsion", x:35, y:28, text:"Lift rotors provide thrust for vertical take-off, hover and landing, so no runway is required."},
    {name:"Forward propulsion", x:52, y:70, text:"A separate forward-thrust system accelerates the aircraft into wing-borne cruise."},
    {name:"Fuselage", x:50, y:48, text:"The central body carries structure, avionics and provision for a mapping payload."}
  ],
  specs: {"Wingspan":"","Length":"","Take-off weight":"","Payload":"","Endurance":"","Cruise speed":""},
  cad: [],     // {src:"assets/cad/wing.webp", caption:"Wing assembly"}
  flight: [],  // {src:"assets/gallery/hover.webp", caption:"..."} or .mp4
  docs: [],    // {title:"Project report", file:"assets/docs/report.pdf"}
  team: [
    ["Suyash Kshirsagar","Mechanical Engineering",2025,"Aerodynamics & Flight Performance","https://www.linkedin.com/in/suyash-kshirsagar-55488a423/"],
    ["Aditya Giramkar","Mechanical Engineering",2025,"Mechanical Design & Airframe Integration","https://www.linkedin.com/in/aditya-giramkar-75276743b/"],
    ["Poorinima Vidya Yuvraj","ENTC",2023,"Avionics & Electronics Integration"],
    ["Aditi Nikam","ENTC",2024,"Embedded Systems & Communication"]
  ],
  guides: ["Dr. Shrikant Mahadik","Mayur Gawade"]
};
