function before() {
  console.log("before");
}

before();

(() => {
  console.log("I am invoking immediately");
})();

before();