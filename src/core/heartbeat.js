// Beats beside the page. A page nobody sees gets no pictures and its own clocks are held back to one beat a second or a minute; a helper's clock is not. core/heart.js starts and stops it.
let id = 0;
onmessage = (e) => { clearInterval(id); id = e.data ? setInterval(() => postMessage(0), e.data) : 0; };
