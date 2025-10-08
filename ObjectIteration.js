const person = {
    firstName : "Shivam",
    lastName : "Rai"
};
const dup = {};

for (const key in person) {
    dup[key] = person[key];
}
console.log(dup);