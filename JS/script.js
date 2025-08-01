fetch('http://localhost:3000/', {
    method: "POST",
    body:"my name is prem"
})
    .then((res) => res.text())
    .then((data) => console.log(data))