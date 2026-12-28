import './menu.css';
import edaImage from "./Img/edamame.jpg";
import karImage from "./Img/karaage.jpg";
import gyoImage from "./Img/gyoza.jpg";
import tonkImage from "./Img/tonkotsu.jpg";
import udonImage from "./Img/udon.jpg";
import gyuImage from "./Img/gyudon.jpg";
import mochiImage from "./Img/mochi.jpg";
import dangoImage from "./Img/dango.jpg";
import purinImage from "./Img/purin.jpg";




export function menuPage() {
    let contentContainer = document.querySelector('#content');

    let menuPageContainer = document.createElement('div');
    menuPageContainer.classList.add('menuPage');

    let header = document.createElement('h1');
    header.textContent = "Menu";

    //Appetizers
    let appetizerContainer = document.createElement('div');
    appetizerContainer.classList.add('appContainer');

    let appetizerTitle = document.createElement('div');
    appetizerTitle.textContent = "Appetizer";
    appetizerTitle.classList.add('appTitle');

    let appetizerItems = document.createElement('div');
    appetizerItems.classList.add('appItems');

    //App item 1
    let appOne = document.createElement('div');
    appOne.classList.add('item');
    let appOneImg = document.createElement('img');
    appOneImg.src = edaImage;
    let appOneInfo = document.createElement('div');
    appOneInfo.classList.add('info');
    let appOneName = document.createElement('div');
    appOneName.textContent = 'Edamame';
    let appOneDesc = document.createElement('div');
    appOneDesc.textContent = 'a dish of young green soybeans';
    let appOnePrice = document.createElement('div');
    appOnePrice.textContent = '$7.00';

    appOne.appendChild(appOneImg);
    appOne.appendChild(appOneInfo);
    appOneInfo.appendChild(appOneName);
    appOneInfo.appendChild(appOneDesc);
    appOneInfo.appendChild(appOnePrice);

    //App Item 2
    let appTwo = document.createElement('div');
    appTwo.classList.add('item');
    let appTwoImg = document.createElement('img');
    appTwoImg.src = karImage;
    let appTwoInfo = document.createElement('div');
    appTwoInfo.classList.add('info');
    let appTwoName = document.createElement('div');
    appTwoName.textContent = 'Karaage';
    let appTwoDesc = document.createElement('div');
    appTwoDesc.textContent = 'a dish of fried chicken';
    let appTwoPrice = document.createElement('div');
    appTwoPrice.textContent = '$9.50';

    appTwo.appendChild(appTwoImg);
    appTwo.appendChild(appTwoInfo);
    appTwoInfo.appendChild(appTwoName);
    appTwoInfo.appendChild(appTwoDesc);
    appTwoInfo.appendChild(appTwoPrice);

    //App Item 3
    let appThree = document.createElement('div');
    appThree.classList.add('item');
    let appThreeImg = document.createElement('img');
    appThreeImg.src = gyoImage;
    let appThreeInfo = document.createElement('div');
    appThreeInfo.classList.add('info');
    let appThreeName = document.createElement('div');
    appThreeName.textContent = 'Gyoza';
    let appThreeDesc = document.createElement('div');
    appThreeDesc.textContent = 'steamed chicken dumplings';
    let appThreePrice = document.createElement('div');
    appThreePrice.textContent = '$10.50';

    appThree.appendChild(appThreeImg);
    appThree.appendChild(appThreeInfo);
    appThreeInfo.appendChild(appThreeName);
    appThreeInfo.appendChild(appThreeDesc);
    appThreeInfo.appendChild(appThreePrice);


    appetizerItems.appendChild(appOne);
    appetizerItems.appendChild(appTwo);
    appetizerItems.appendChild(appThree);
    appetizerContainer.appendChild(appetizerTitle);
    appetizerContainer.appendChild(appetizerItems);

    //Mains
    let mainContainer = document.createElement('div');
    mainContainer.classList.add('mainContainer');

    let mainTitle = document.createElement('div');
    mainTitle.textContent = "Main";
    mainTitle.classList.add('mainTitle');

    let mainItems = document.createElement('div');
    mainItems.classList.add('mainItems');


    //Main item 1
    let mainOne = document.createElement('div');
    mainOne.classList.add('item');
    let mainOneImg = document.createElement('img');
    mainOneImg.src = tonkImage;
    let mainOneInfo = document.createElement('div');
    mainOneInfo.classList.add('info');
    let mainOneName = document.createElement('div');
    mainOneName.textContent = 'Tonkotsu';
    let mainOneDesc = document.createElement('div');
    mainOneDesc.textContent = 'Japanese pork ramen';
    let mainOnePrice = document.createElement('div');
    mainOnePrice.textContent = '$12.50';

    mainOne.appendChild(mainOneImg);
    mainOne.appendChild(mainOneInfo);
    mainOneInfo.appendChild(mainOneName);
    mainOneInfo.appendChild(mainOneDesc);
    mainOneInfo.appendChild(mainOnePrice);

    //Main Item 2
    let mainTwo = document.createElement('div');
    mainTwo.classList.add('item');
    let mainTwoImg = document.createElement('img');
    mainTwoImg.src = gyuImage;
    let mainTwoInfo = document.createElement('div');
    mainTwoInfo.classList.add('info');
    let mainTwoName = document.createElement('div');
    mainTwoName.textContent = 'Gyudon';
    let mainTwoDesc = document.createElement('div');
    mainTwoDesc.textContent = 'Beef and Onion rice bowl';
    let mainTwoPrice = document.createElement('div');
    mainTwoPrice.textContent = '$14.50';

    mainTwo.appendChild(mainTwoImg);
    mainTwo.appendChild(mainTwoInfo);
    mainTwoInfo.appendChild(mainTwoName);
    mainTwoInfo.appendChild(mainTwoDesc);
    mainTwoInfo.appendChild(mainTwoPrice);

    //Main Item 3
    let mainThree = document.createElement('div');
    mainThree.classList.add('item');
    let mainThreeImg = document.createElement('img');
    mainThreeImg.src = udonImage;
    let mainThreeInfo = document.createElement('div');
    mainThreeInfo.classList.add('info');
    let mainThreeName = document.createElement('div');
    mainThreeName.textContent = 'Udon';
    let mainThreeDesc = document.createElement('div');
    mainThreeDesc.textContent = 'Thick wheat noodles';
    let mainThreePrice = document.createElement('div');
    mainThreePrice.textContent = '$13.75';

    mainThree.appendChild(mainThreeImg);
    mainThree.appendChild(mainThreeInfo);
    mainThreeInfo.appendChild(mainThreeName);
    mainThreeInfo.appendChild(mainThreeDesc);
    mainThreeInfo.appendChild(mainThreePrice);


    mainItems.appendChild(mainOne);
    mainItems.appendChild(mainTwo);
    mainItems.appendChild(mainThree);
    mainContainer.appendChild(mainTitle);
    mainContainer.appendChild(mainItems);


    //Dessert
    let dessertContainer = document.createElement('div');
    dessertContainer.classList.add('desContainer');

    let desTitle = document.createElement('div');
    desTitle.textContent = "Dessert";
    desTitle.classList.add('desTitle');

    let desItems = document.createElement('div');
    desItems.classList.add('desItems');

    //Dessert item 1
    let desOne = document.createElement('div');
    desOne.classList.add('item');
    let desOneImg = document.createElement('img');
    desOneImg.src = mochiImage;
    let desOneInfo = document.createElement('div');
    desOneInfo.classList.add('info');
    let desOneName = document.createElement('div');
    desOneName.textContent = 'Mochi';
    let desOneDesc = document.createElement('div');
    desOneDesc.textContent = 'Chewy rice cake';
    let desOnePrice = document.createElement('div');
    desOnePrice.textContent = '$5.50';

    desOne.appendChild(desOneImg);
    desOne.appendChild(desOneInfo);
    desOneInfo.appendChild(desOneName);
    desOneInfo.appendChild(desOneDesc);
    desOneInfo.appendChild(desOnePrice);

    //Dessert Item 2
    let desTwo = document.createElement('div');
    desTwo.classList.add('item');
    let desTwoImg = document.createElement('img');
    desTwoImg.src = dangoImage;
    let desTwoInfo = document.createElement('div');
    desTwoInfo.classList.add('info');
    let desTwoName = document.createElement('div');
    desTwoName.textContent = 'Dango';
    let desTwoDesc = document.createElement('div');
    desTwoDesc.textContent = 'Skewered rice-flower dumplings';
    let desTwoPrice = document.createElement('div');
    desTwoPrice.textContent = '$4.50';

    desTwo.appendChild(desTwoImg);
    desTwo.appendChild(desTwoInfo);
    desTwoInfo.appendChild(desTwoName);
    desTwoInfo.appendChild(desTwoDesc);
    desTwoInfo.appendChild(desTwoPrice);

    //Dessert Item 3
    let desThree = document.createElement('div');
    desThree.classList.add('item');
    let desThreeImg = document.createElement('img');
    desThreeImg.src = purinImage;
    let desThreeInfo = document.createElement('div');
    desThreeInfo.classList.add('info');
    let desThreeName = document.createElement('div');
    desThreeName.textContent = 'Purin';
    let desThreeDesc = document.createElement('div');
    desThreeDesc.textContent = 'Custard pudding';
    let desThreePrice = document.createElement('div');
    desThreePrice.textContent = '$6.75';

    desThree.appendChild(desThreeImg);
    desThree.appendChild(desThreeInfo);
    desThreeInfo.appendChild(desThreeName);
    desThreeInfo.appendChild(desThreeDesc);
    desThreeInfo.appendChild(desThreePrice);


    desItems.appendChild(desOne);
    desItems.appendChild(desTwo);
    desItems.appendChild(desThree);
    dessertContainer.appendChild(desTitle);
    dessertContainer.appendChild(desItems);





    menuPageContainer.appendChild(header);
    menuPageContainer.appendChild(appetizerContainer);
    menuPageContainer.appendChild(mainContainer);
    menuPageContainer.appendChild(dessertContainer);
    contentContainer.appendChild(menuPageContainer);
}