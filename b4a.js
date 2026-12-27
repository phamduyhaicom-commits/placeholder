let person = {
    name: "Ben",
    age: 17,
    class: "11A",
}
console.log(Object.keys(person))
console.log(Object.values(person))
console.log(Object.entries(person))
console.log("Name:", person.name)
console.log("Age:", person.age)
console.log("Class:", person.class)
for (let key in person) {
    console.log(key + ":", person[key])
}
person.gender = "Male"
console.log("Gender:", person.gender)
person["country"] = "USA"
if (person.name in person) {
    console.log("Name exists in the object")
}
else {
    console.log("Name does not exist in the object")
}