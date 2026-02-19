const myJourney = new Promise((resolve, reject) => {
  let reached = false;
  const person = {
    name: "Mohan",
    age: 24,
  };
  if (reached === true) {
    resolve(person reched: ${person});
  } else {
    reject("Something went wrong");
  }
});

/*myJourney
  .then((r) => console.log(r))
  .catch((err) => console.log(err))
  .finally(() => console.log("Journey completed"));
*/

async function aboutJourney() {
  try {
    const res = await myJourney;
    console.log(res);
  } catch (error) {
    console.log(error);
  }
}

aboutJourney();
