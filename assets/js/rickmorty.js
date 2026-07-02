const API_BASE= "https://rickandmortyapi.com/api"


const getCharacters = async () => {
    const endPoint= "/character/1,2,3,4,5,6,7,8,9,10,11,12"
    // resultante de linea 7 https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10...
const result = await fetch (API_BASE + endPoint) 
const data = await result.json()

return data

}

const  showCharacters = async () => {
const characters = await getCharacters()
//esto es para que tome el section que imprime todas las cartas
const charactersElement = document.getElementById("characters")

characters.forEach(character => {
        charactersElement.innerHTML += `
        <div class="col">
            <div class="card">
                <img src="${character.image}" class="card-img-top" alt="...">
                <div class="card-body">
                    <h5 class="card-title">${character.name}</h5>
                    <p class="card-text">Some quick example text to build on the card title and make up the bulk of
                        the card’s content.</p>
                    <a href="#" class="btn btn-primary">Go somewhere</a>
                </div>
            </div>
        </div>
            `
        
    })
}

window.toggleResidents = (id) => {
    const list = document.getElementById(id);
    list.classList.toggle("d-none");
}; 

const groupCharacters = async () => {
const characters = await getCharacters()
const group = Object.groupBy(characters, ({ location }) => location.name);
const container = document.getElementById("characters"); 

    Object.entries(group).forEach(([planetName, residents], index) => {
        const planetDiv = document.createElement("div");
        planetDiv.className = "col-12 mt-4";
        
        planetDiv.innerHTML = `
            <div class="card p-3">
                <h4>${planetName}</h4>
                <button class="btn btn-primary" onclick="toggleResidents('list-${index}')">
                    Mostrar residentes
                </button>
                <ul id="list-${index}" class="d-none">
                    ${residents.map(r => `<li>${r.name}</li>`).join('')}
                </ul>
            </div>
        `;
        container.appendChild(planetDiv);
    });

    window.toggleResidents = (id) => {
    const list = document.getElementById(id);
    list.classList.toggle("d-none");
};}

showCharacters()
groupCharacters()
