// fetch navBar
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
// fetch details of the page
async function fetchDetails(nameUrl) {
    try {
        const response = await fetch('./data.json');
        const data = await response.json();
        const cleanName = decodeURIComponent(nameUrl).trim().toLowerCase();
        const country = data.find(c => c.name.toLowerCase() === cleanName);
        if (country) {
            displayDetails(country, data)
        }
        else {
            console.error('Country not found in JSON data');
        }
    } catch (error) {
        console.error('the error is :', error)
    }
}
// darkmode of navbar
document.addEventListener('click', (e) => {
    if (e.target.closest('#toggle')
    ) {
        document.body.classList.toggle('dark-theme')
        if (document.body.classList.contains('dark-theme')) {
            localStorage.setItem('theme', 'dark')
        } else {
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
function backBtn() {
    document.addEventListener('click', (e) => {
        if (e.target.closest('#back-btn')) {
            history.back()
        }
    })
}
function displayDetails(country, data) {
    document.getElementById('country-flag').src = country.flags.png;
    document.getElementById('country-flag').alt = `${country.name} flag`;
    document.getElementById('country-name').textContent = `${country.name}`;
    document.getElementById('native-name').textContent = `${country.nativeName}`;
    document.getElementById('population').textContent = `${country.population}`;
    document.getElementById('region').textContent = `${country.region}`;
    document.getElementById('sub-region').textContent = `${country.subregion}`;
    document.getElementById('capital').textContent = `${country.capital}`;
    document.getElementById('top-level-domain').textContent = `${country.topLevelDomain}`;
    document.getElementById('currencies').textContent = country.currencies.map(c => c.name).join(' , ');
    document.getElementById('languages').textContent = country.languages.map(l => l.name).join(' , ');
    const borderCountries = document.getElementById('border-countries');
    borderCountries.innerHTML = '';
    if (country.borders && country.borders.length > 0) {
        const borderNames = country.borders.forEach(borderCode => {
            const findBorder = data.find(c => c.alpha3Code === borderCode);
            const countryName = findBorder ? findBorder.name : borderCode;
            const btn = document.createElement('button');
            btn.classList.add('border-btn');
            btn.textContent = countryName;
            btn.setAttribute('data-code', countryName)
            borderCountries.append(btn);
            btn.style.paddingBlock = '0.8rem';
        })
    } else {
        borderCountries.innerHTML = '<p class="no-borders">There are no Border Countries</p>';
    }
}
document.addEventListener('click', (e) => {
    const clickedBtn = e.target.closest('.border-btn');
    if (clickedBtn) {
        const nextCountry = clickedBtn.getAttribute('data-code')
        fetchDetails(nextCountry)
    }
})
function init() {
    loadingNavBar()
    const urlParams = new URLSearchParams(window.location.search);
    const countryName = urlParams.get('name');
    if (countryName) {
        fetchDetails(countryName)
    }
    backBtn()
}
init()