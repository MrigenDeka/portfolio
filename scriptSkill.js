// const container = document.getElementById("stack-container");

// // Tilt Effect logic
// document.addEventListener("mousemove", (e) => {
//   let x = (window.innerWidth / 2 - e.pageX) / 50;
//   let y = (window.innerHeight / 2 - e.pageY) / 850;

//   // This adjusts the base rotation slightly based on mouse position
//   container.style.transform = `rotateX(${25 - y}deg) rotateY(${-25 + x}deg) rotateZ(2deg)`;
//   console.log(x, y);
// });

// // Reset position when mouse leaves
// document.addEventListener("mouseleave", () => {
//   container.style.transform = `rotateX(0deg) rotateY(0deg) rotateZ(0deg)`;
// });




















// ----------------------------
// const container = document.getElementById("stack-container");

// // We use the container itself as the "sensor" 
// // Or you can use a parent div if you want the effect to start earlier
// container.addEventListener("mousemove", (e) => {
//   const rect = container.getBoundingClientRect();
  
//   // Calculate mouse position relative to the center of the container
//   // x and y will range from roughly -0.5 to 0.5
//   let x = (e.clientX - rect.left) / rect.width - 0.5;
//   let y = (e.clientY - rect.top) / rect.height - 0.5;

//   // Multipliers (the "little bit"): 
//   // Increase these numbers (e.g., 10 or 15) for more tilt
//   const tiltX = y * -10; 
//   const tiltY = x * 10;

//   // 25 and -25 are your "base" isometric angles from the design
//   container.style.transform = `rotateX(${25 + tiltX}deg) rotateY(${-25 + tiltY}deg) rotateZ(2deg)`;
// });

// // Reset position gracefully when mouse leaves the section
// container.addEventListener("mouseleave", () => {
//   // Returns to the original design angle
//   container.style.transition = "transform 0.5s ease"; 
//   container.style.transform = `rotateX(25deg) rotateY(-25deg) rotateZ(2deg)`;
// });

// // Remove transition when entering so movement feels snappy/real-time
// container.addEventListener("mouseenter", () => {
//   container.style.transition = "none";
// });





// --------------------------------------------------------------
// const trigger = document.getElementById('trigger');
//         const stack = document.getElementById('stack-container');

//         trigger.addEventListener('mousemove', (e) => {
//             // Pause the floating animation when interacting
//             stack.style.animation = 'none';

//             const rect = trigger.getBoundingClientRect();
//             const x = e.clientX - rect.left; // x position within element
//             const y = e.clientY - rect.top;  // y position within element
            
//             // Calculate rotation based on mouse position within the trigger area
//             const rotX = ((y / rect.height) - 0.5) * -15 + 25; 
//             const rotY = ((x / rect.width) - 0.5) * 15 - 20;

//             stack.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(5deg)`;
//         });

//         trigger.addEventListener('mouseleave', () => {
//             // Resume floating animation and reset position
//             stack.style.animation = 'float 4s ease-in-out infinite';
//             stack.style.transform = `rotateX(25deg) rotateY(-20deg) rotateZ(5deg)`;
//         });