import spaghettiImg from './assets/spaghetii.jpg';

const content = document.querySelector(".content");

function displayHome(){
    
    /* TEXTS CONTENT */

    const paragraph_1_content = `Poczuj ciepło domowej trattorii, nie opuszczając miasta. W Trattoria Sole serwujemy ręcznie robiony makaron,
                    pizzę z pieca opalanego drewnem i wina z najlepszych toskańskich winnic. Rozgość się, u nas jesteś częścią
                    rodziny.`;

    const paragraph_2_content = `W Trattoria Sole wierzymy, że najlepsze jedzenie rodzi się z pasji, a nie z pośpiechu. Nasza przygoda zaczęła się od
                    pożółkłego notesu z przepisami naszej babci, przywiezionego prosto z małej, słonecznej wioski w sercu Toskanii. To
                    właśnie tam nauczyliśmy się, że sekret doskonałej kuchni tkwi w szacunku do składników.`;
    const paragraph_3_content = `Każdego poranka sami wyrabiamy ciasto na makaron, nasz sos gotuje się godzinami, a oliwa, której używamy, pochodzi od
                    małych, zaprzyjaźnionych tłoczni. Nie jesteśmy tylko miejscem, w którym można coś zjeść. Jesteśmy domem, w którym
                    celebruje się życie, śmiech i dobre chwile przy wspólnym stole. La dolce vita!`;

    /* HEADINGS */

    const heading_1 = document.createElement("h2");
    const heading_2 = document.createElement("h2");
    
    /* PARAGRAPHS */

    const paragraph_1 = document.createElement("p");
    const paragraph_2 = document.createElement("p");
    const paragraph_3 = document.createElement("p");

    /* IMAGES */

    const image = document.createElement("img");

    /* ADDING TEXTS */

    heading_1.textContent = "Prawdziwy smak Włoch na Twoim talerzu";
    heading_2.textContent = "Nasza historia. Z miłości do tradycji i prostoty.";

    paragraph_1.textContent = paragraph_1_content;
    paragraph_2.textContent = paragraph_2_content;
    paragraph_3.textContent = paragraph_3_content;

    image.src = spaghettiImg;

    content.append(
        heading_1, 
        paragraph_1,
        heading_2,
        paragraph_2,
        image,
        paragraph_3
    );
    

}

export default displayHome;