function printing() {
  let i = 0;
  const inter = setInterval(() => {
    i++;
    console.log("Hello");
    if (i === 5) {
    clearInterval(inter)
  }
  }, 2000);
  
}

printing();

