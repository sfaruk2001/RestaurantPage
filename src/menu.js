import './menu.css';
import edaImage from "./Img/edamame.jpg";
import karImage from "./Img/karaage.jpg";
import gyoImage from "./Img/gyoza.jpg"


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

    //Dessert
    let dessertContainer = document.createElement('div');
    dessertContainer.classList.add('desContainer');

    
    menuPageContainer.appendChild(header);
    menuPageContainer.appendChild(appetizerContainer);
    menuPageContainer.appendChild(mainContainer);
    menuPageContainer.appendChild(dessertContainer);
    contentContainer.appendChild(menuPageContainer);
}