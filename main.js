const people =[
    { name: "Hermione Granger", actor: "Emma Watson", gender: "female", house: "Gryffindor", wand: "dragon heartstring", alive: "yes", image: "img/hermione.jpg" },
    { name: "Draco Malfoy", actor: "Tom Felton", gender: "male", house: "Slytherin", wand: "unicorn tail-hair", alive: "yes", image: "img/draco.jpg" },
    { name: "Harry Potter", actor: "Daniel Radcliffe", gender: "male", house: "Gryffindor", wand: "phoenix feather", alive: "yes", image: "img/hermione.jpg" },
    { name: "Ron Weasley", actor: "Rupert Grint", gender: "male", house: "Gryffindor", wand: "unicorn tail-hair", alive: "yes", image: "img/hermione.jpg" },
    { name: "Cedric Diggory", actor: "Robert Pattinson", gender: "male", house: "Hufflepuff", wand: "unicorn tail-hair", alive: "no", image: "img/hermione.jpg" },
    { name: "Albus Dumbledore", actor: "Michael Gambon", gender: "male", house: "Gryffindor",  wand: "elder", alive: "no", image: "img/hermione.jpg" }
];

const container = document.querySelector('main');
const input = document.querySelector('input');
const filter = document.querySelector('#school_select');

printPers(people);

function printPers(people) {
    if(people.length < 1) {
        container.innerHTML  = '<h2>Пусто</h2>';
        return
    }
    container.innerHTML = '';

    for(let i=0; i < people.length; i++)  
    {
        container.innerHTML += 
        `

            <div class="card">
                <img src="${people[i].image}">
                <h2>${people[i].name}</h2>
                <p>Actor: ${people[i].actor}</p>
                <p>Gender: ${people[i].gender}</p>
                <p>House: ${people[i].house}</p>
                <p>Wand core: ${people[i].wand}</p>
                <p>Alive: ${people[i].alive}</p>
            </div>
        
        `
    }
}

function filterPers() {
    const newPers = [];
    const searchText = input.value.toLowerCase();
    const selectedHouse = filter.value;

    for(let i=0; i < people.length; i++) {
        if(people[i].name.toLowerCase().includes(searchText) && (selectedHouse === "" || people[i].house === selectedHouse)) {
            newPers.push(people[i]);
        }
    }
    printPers(newPers);
}

input.oninput = filterPers;
filter.onchange = filterPers;
