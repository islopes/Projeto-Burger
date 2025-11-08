const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMapAll = document.querySelector('.map-all')
const sumAll = document.querySelector('.sum-all')
const filterAll = document.querySelector('.filter-all')


function formatCurrency(value) {
    const newValue = value.tolocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })
    return newValue
}

function showAll(productArray) {
    let myLi = ''

    productArray.forEach(product => {
        myLi += `
        <li>
            <img src=${product.src}>
            <p>${product.name} </p>
            <p class="item-price">R$ ${(product.price)}</p>
        </li>
     `
    })
    list.innerHTML = myLi

}
function mapAllitens() {
    const newPrices = menuOptions.map((product) => ({
        ...product, // Spread Operator 
        price: product.price * 0.9,// dar 10% de desconto

    }))

    showAll(newPrices)

}

function sumAllitens() {
    const totalValue = menuOptions.reduce((acumulador, valorAtual) => acumulador + valorAtual.price, 0)

    list.innerHTML = `  
<li>

<p> O Valor atual é R$ ${totalValue}</p>

</li>
  `
}

function filterAllitens() {
    const filterJustVegan = menuOptions.filter((product) => product.vegan === true)

    showAll(filterJustVegan)
}


buttonShowAll.addEventListener('click', () => showAll(menuOptions))
buttonMapAll.addEventListener('click', mapAllitens)
sumAll.addEventListener('click', sumAllitens)
filterAll.addEventListener('click', filterAllitens)