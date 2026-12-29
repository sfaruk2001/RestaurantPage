import "./contact.css";

export function contactPage() {
    let container = document.querySelector('#content');

    let contactContainer = document.createElement('div');
    contactContainer.classList.add('contContainer');

    let contactTitle = document.createElement('div');
    contactTitle.classList.add('cTitle');
    contactTitle.textContent = 'Contact Us';

    let contactPhone = document.createElement('div');
    contactPhone.classList.add('cPhone');
    contactPhone.textContent = 'Phone: 917-333-7756';

    let contactEmail = document.createElement('div');
    contactEmail.classList.add('cEmail');
    contactEmail.textContent = 'Email: jiro123@gmail.com';

    //Contact Form
    let contactForm = document.createElement('form');
    contactForm.classList.add('cForm');
    contactForm.setAttribute("action", "#");
    contactForm.setAttribute("method", "post");
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();
    });

    //Name input
    let nameDiv = document.createElement('div');
    nameDiv.classList.add('formDiv');

    let nameLabel = document.createElement('label');
    nameLabel.htmlFor = 'name';
    nameLabel.textContent = 'Name:';

    let nameInput = document.createElement('input');
    nameInput.type = 'text';
    nameInput.id = 'name';
    nameInput.name = 'name';
    nameInput.required = true;

    nameDiv.appendChild(nameLabel);
    nameDiv.appendChild(nameInput);

    //Phone input
    let phoneDiv = document.createElement('div');
    phoneDiv.classList.add('formDiv');

    let phoneLabel = document.createElement('label');
    phoneLabel.htmlFor = 'phone';
    phoneLabel.textContent = 'Phone:';

    let phoneInput = document.createElement('input');
    phoneInput.type = 'tel';
    phoneInput.id = 'phone';
    phoneInput.name = 'phone';
    phoneInput.placeholder = '123-456-7890';
    phoneInput.required = true;

    phoneDiv.appendChild(phoneLabel);
    phoneDiv.appendChild(phoneInput);

    //Msg input
    let emailDiv = document.createElement('div');
    emailDiv.classList.add('formDiv');

    let emailLabel = document.createElement('label');
    emailLabel.htmlFor = 'email';
    emailLabel.textContent = 'Email:';

    let emailInput = document.createElement('input');
    emailInput.type = 'email';
    emailInput.id = 'email';
    emailInput.name = 'email';
    emailInput.placeholder = 'you@example.com';
    emailInput.required = true;

    emailDiv.appendChild(emailLabel);
    emailDiv.appendChild(emailInput);
    
    //Message input
    let mesDiv = document.createElement('div');
    mesDiv.classList.add('formDiv');

    let mesLabel = document.createElement('label');
    mesLabel.htmlFor = 'message';
    mesLabel.textContent = 'Message:';

    let mesInput = document.createElement('textarea');
    mesInput.id = 'message';
    mesInput.name = 'message';
    mesInput.placeholder = "Hello Jiro I'd like to...";
    mesInput.required = true;
    mesInput.rows = 5;
    mesInput.cols = 30;

    mesDiv.appendChild(mesLabel);
    mesDiv.appendChild(mesInput);

    //submit form button
    let submit = document.createElement('input');
    submit.type = 'submit';
    submit.classList.add('subInfo');
    submit.value = 'Submit';
   

    contactForm.appendChild(nameDiv);
    contactForm.appendChild(phoneDiv);
    contactForm.appendChild(emailDiv);
    contactForm.appendChild(mesDiv);
    contactForm.appendChild(submit);


  
    contactContainer.appendChild(contactTitle);
    contactContainer.appendChild(contactPhone);
    contactContainer.appendChild(contactEmail);
    contactContainer.appendChild(contactForm);
    container.appendChild(contactContainer);
    

}