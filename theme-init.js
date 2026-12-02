/* Sets the saved theme before the page paints (moved out of the HTML so a strict CSP can be used). */
try{var t=localStorage.getItem('offpack_theme');if(t==='dark'||t==='light')document.documentElement.setAttribute('data-theme',t)}catch(e){}
