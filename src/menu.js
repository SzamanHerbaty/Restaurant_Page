const content = document.querySelector(".content");


function createMenuItem(headingContent, paragraphContent){

    const div = document.createElement("div");
    const heading = document.createElement("h4");
    const paragraph = document.createElement("p");

    div.classList.add("menu_item");

    heading.textContent = headingContent;
    paragraph.textContent = paragraphContent;

    div.append(
        heading,
        paragraph
    )

    return div;
}


function menuDisplay(){
    
    const mainHeading = document.createElement("h2");

    const heading_1 = document.createElement("h3");
    const heading_2 = document.createElement("h3");
    const heading_3 = document.createElement("h3");

    const menu_items_1 = document.createElement("div");
    const menu_items_2 = document.createElement("div");
    const menu_items_3 = document.createElement("div");

    menu_items_1.classList.add("menu_items");
    menu_items_2.classList.add("menu_items");
    menu_items_3.classList.add("menu_items");
    
    mainHeading.textContent = `Nasze Menu`;

    heading_1.textContent = `Antipasti / Przystawki`;
    heading_2.textContent = `Primi Piatti / Makarony ręcznie robione`;
    heading_3.textContent = `Secondi Piatti / Pizza z pieca na drewno`;

    menu_items_1.append(
        createMenuItem(`Bruschetta Classica - 18 PLN`, `Chrupiące grzanki z wiejskiego chleba, świeże pomidory malinowe, czosnek, świeża bazylia i oliwa extra vergine.`),
        createMenuItem(`Focaccia al Rosmarino - 15 PLN`, `Wypiekane na miejscu włoskie pieczywo z solą morską i świeżym rozmarynem, podawane z rzemieślniczą oliwą.`)
    );

    menu_items_2.append(
        createMenuItem(`Pappardelle al Cinghiale - 45 PLN`, `Nasz specjalny, gruby makaron z wolno gotowanym, niezwykle aromatycznym ragù z dzika. Smak prawdziwej Toskanii.`),
        createMenuItem(`Spaghetti Carbonara - 38 PLN`, `Tradycyjny rzymski przepis: chrupiące guanciale, żółtka jaj, ser Pecorino Romano i świeżo mielony czarny pieprz (bez grama śmietany!).`)
    );

    menu_items_3.append(
        createMenuItem(`Margherita Verace - 32 PLN`, `Sos z dojrzewających w słońcu pomidorów San Marzano, oryginalna mozzarella di bufala, świeża bazylia. Prostota w najczystszej postaci.`),
        createMenuItem(`Diavola Piccante - 36 PLN`, `Sos pomidorowy, fior di latte, ostre włoskie salami spianata i papryczki peperoncino dla miłośników mocniejszych wrażeń.`)
    );

    content.append(
        mainHeading, 
        heading_1,
        menu_items_1,
        heading_2,
        menu_items_2,
        heading_3,
        menu_items_3
    );

}

export default menuDisplay;