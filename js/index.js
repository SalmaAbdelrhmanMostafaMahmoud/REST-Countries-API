const countriesPage = document.getElementById('countries');
  let dataContainer=[];
async function fetchCountriesData() {
          try{
        const response=await fetch('./data.json');
        const data =await response.json();
            dataContainer=data
displayCountries(dataContainer)
    }catch(error){
        console.error('display error',error)
    }
}
async function loadingNavBar() {
    const response = await fetch('navbar.html');
    const navBarHTML = await response.text();
    const navContainer = document.getElementById('navbar-container');
    if (navContainer) {
        navContainer.innerHTML = navBarHTML;
        const darkMode = document.getElementById('toggle');
        if (darkMode) {
            darkMode.addEventListener('click', () => {
            });
        } else {
            console.warn("toggle is not found");
        }
    }
}
loadingNavBar();
document.addEventListener('click',(e)=>{
if(e.target.closest('#toggle')
){
    document.body.classList.toggle('dark-theme')
    if(document.body.classList.contains('dark-theme')){
localStorage.setItem('theme' , 'dark')
    }else{
      localStorage.setItem('theme', 'light')
    }
}
})
window.addEventListener('pageshow', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
});
function displayCountries(arr){
        countriesPage.innerHTML=``;
       arr.forEach(country=>{
        countriesPage.innerHTML+=`
        <div class="country-card" data-name="${country.name}">
        <div class="flag-container">
        <img src="${country.flags.png}" loading="lazy" alt="${country.name}">
        </div>
        <div class="about-country">
        <h2>${country.name}</h2>
        <p><strong>Population:</strong> ${country.population}</p>
        <p><strong>Region:</strong> ${country.region}</p>
        <p><strong>Capital:</strong> ${country.capital}</p>
        </div>
        </div>`;
       })
}
document.addEventListener('click', (e) => {
    const card = e.target.closest('.country-card');
    if (card) {
        const countryName = card.getAttribute('data-name');
        window.location.href = `details.html?name=${countryName}`;
    }
});
 function searchCountries(){
     const seacrhInput= document.getElementById('search-countries');
 seacrhInput.addEventListener('input',(e)=>{
    const userText=e.target.value.toLowerCase();
    const filteredCountries=dataContainer.filter((country)=>{
return country.name.toLowerCase().includes(userText)

    })
  displayCountries(filteredCountries);
 })
 }
  searchCountries()
  function filterCountries(){
    const selectRegion=document.getElementById('filter-regions');
    selectRegion.addEventListener('change',(e)=>{
const regionSelected=e.target.value;
const filteredCountriesRegion=dataContainer.filter((country)=>{
  return country.region.includes(regionSelected)
})
  displayCountries(filteredCountriesRegion)
    })
  }
  filterCountries()

 fetchCountriesData()

