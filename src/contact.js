const content = document.querySelector(".content");

function contactDisplay(){
    
    const heading = document.createElement("h2");
    const email = document.createElement("p");
    const phoneNumber = document.createElement("p");
    const address = document.createElement("p");

    heading.textContent = "Contact US";
    email.textContent = "E-mail: example@vp.pl";
    phoneNumber.textContent = "Phone: +12 345 678 900";
    address.textContent = "Address: Warszawa ul. Elo Żelo 28 08-848";

    content.append(
        heading,
        email,
        phoneNumber,
        address
    );

}

export default contactDisplay;