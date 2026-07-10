let state = {
  coins: 0,
  inventory: [],
  openDo:false,
  items: [
    { id: 1, name: 'P250 | Sand Dune', rarity: 'common', weight: 500 },
    { id: 2, name: 'AK-47 | Redline', rarity: 'rare', weight: 100 },
    { id: 3, name: 'AWP | Asiimov', rarity: 'epic', weight: 30 },
    { id: 4, name: 'Glock | Fade', rarity: 'legendary', weight: 5 },
  ],
};
const app = document.querySelector('#app-div');
const getRandomItemByWeight = ()=>{
    const {items} = state;
    let summWeightItem = items.reduce((acc,item)=>{
        return acc + item.weight
    },0);

    let randomNumberByWeight = Math.floor(Math.random()*summWeightItem);

    for(let item of items){
       randomNumberByWeight -=item.weight

        if (randomNumberByWeight<= 0){
            return item;
        }
    }
};
const updateApp = () =>{
    renderCaseZone();
    renderInventory();
    renderCoinsZone();
}
const plusInventory =((result)=>{
    state = {
        ...state,
        inventory:[...state.inventory,{...result,dropid: crypto.randomUUID()}],
           openDo:true,
        coins:state.coins-5
    }
});

const openCase = () => {
    const {items} = state;
    if (state.coins<5){
         return
    }else{
    let randomItem = getRandomItemByWeight();
    plusInventory(randomItem);
   updateApp();
 }
};

const plusCoin = ()=>{
    state = {
        ...state,
        coins:state.coins+1
    };
    renderPageCaseAtlantica();
};

const renderCaseZone = ()=>{
    const{openDo} = state;

    const caseZone = document.querySelector('#case-zone');

   caseZone.innerHTML = ` <button id="button-open">
     ${openDo ? 'Opening...' : 'Open'}
          </button>
     <p>5 coins to play</p>`;

     const buttonOpen=document. querySelector('#button-open')

     buttonOpen.addEventListener('click',openCase);
};

const renderInventory =()=>{
     const {inventory} = state

    const inventoryZone = document.querySelector("#inventory-zone");



    inventoryZone.innerHTML = `
     <div id = "inventory-list">
      ${inventory.map(item => `
        <div>
         <p>${item.name}</p>
         <p>${item.rarity}</p>
          </div>
        `).join('')} 
      </div>
    `
};
const renderCoinsZone = ()=>{
    const {coins} = state;

    const coinsZone = document.querySelector("#coins-zone");

    coinsZone.innerHTML = `
     <button id="button-plus-coin">click me please</button>
     <p>colvo coinsov ${coins}</p>
    `
    const buttonPlusCoin = document.querySelector('#button-plus-coin');

    buttonPlusCoin.addEventListener('click',plusCoin)
}
const renderPageCaseAtlantica = () => {
   app.innerHTML = `
     <div id = "case-zone"></div>
     <div id = "inventory-zone"></div>
     <div id = 'coins-zone'></div>
   `
   updateApp();
};

renderPageCaseAtlantica();

