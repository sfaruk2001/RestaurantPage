import './home.css'

export function homePage() {

    let contentContainer = document.querySelector('#content');
    let homePageContainer = document.createElement('div');
    homePageContainer.classList.add('homePage');

    let descContainer = document.createElement('div');
    descContainer.classList.add('description-container');

    let captionTitle = document.createElement('div');
    captionTitle.classList.add('caption-title');
    captionTitle.textContent = 'Authentic Japanese Cuisine!';

    let flavorText = document.createElement('div');
    flavorText.classList.add('flavor-text');
    flavorText.textContent = "Jiro's Kitchen prides itself on providing high quality and fresh meals for our valued customers. Our chiefs are trained in Tokyo for over 10 years and have the diligence to create high quality meals for every customer. Visiting Jiro's Kitchen is not just a place to eat, but it's an experience that you'll treasure!";

    let restButton = document.createElement('button');
    restButton.classList.add('res-button');
    restButton.textContent = 'Reserve Now';

    let restImgCover = document.createElement('div');
    restImgCover.classList.add('res-cover');

    descContainer.appendChild(captionTitle);
    descContainer.appendChild(flavorText);
    descContainer.appendChild(restButton);

    homePageContainer.appendChild(descContainer);
    homePageContainer.appendChild(restImgCover);

    contentContainer.appendChild(homePageContainer);
}