
function createPartOfShip(ship) {
    ship.style.width = "100px";  
    ship.style.height = "100px";
    ship.style.zIndex = '-3';
    ship.style.alignItems= "center";
    ship.setAttribute("draggable", "true");

    ship.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("id", event.target.id);


    });

    ship.addEventListener("dragover", (event) => {
        event.preventDefault();
    });

}

function createShip(ship, width, height) {
    ship.style.width  = width + "px"; 
    ship.style.height = height +"px";
    ship.style.position = "absolute";
    ship.style.zIndex = '10'
    ship.setAttribute("draggable", "true");

    ship.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("id", event.target.id);


    });


    ship.addEventListener("dragover", (event) => {
        event.preventDefault();
    });


}

function placeShip(colPlaceShip, rowPlaceShip, shipSize, directionShip, shipNum, shipID, width, height, numHartom) {
    let ship = document.createElement("span");
    ship.setAttribute("id", shipID);
    ship.setAttribute("row" + shipNum, rowPlaceShip);
    ship.setAttribute("col" + shipNum, colPlaceShip);
    createShip(ship, width, height);
    ship.style.backgroundSize = 'cover';
    
    
    ship.style.display = "flex";                
    if (directionShip == 'U') {
       ship.style.flexDirection = "column";           
       ship.style.paddingTop = "100px";
       ship.style.maxHeight = height-100 + "px";
       ship.style.gridColumn = `${colPlaceShip + 1}`;
     ship.style.gridRow = `${rowPlaceShip + 1} / span ${rowPlaceShip + 1 + height}`;
    } 
    if (directionShip == 'L') {
        ship.style.flexDirection = "row";           
        ship.style.paddingLeft = "100px";
        ship.style.maxWidth = width-100 + "px";
        ship.style.gridRow =   rowPlaceShip;
        ship.style.gridColumn = `${colPlaceShip + 1} / span ${colPlaceShip + width}`;
     }   

    board.appendChild(ship);
    let imageFile = 'images/ship'+ shipNum +'.png';
    ship.style.backgroundImage = "url("+imageFile+")";


    mat[rowPlaceShip][colPlaceShip] = numHartom;
    if(shipNum == 1){
    for (let index = colPlaceShip+1; index < (colPlaceShip+1 + shipSize - 1); index++) {
        mat[rowPlaceShip][colPlaceShip+index] = 1;

    }
    
}

  if(shipNum == 2){
        mat[rowPlaceShip][colPlaceShip + 1] = 3;
}

    if(shipNum == 3){
        for (let index = rowPlaceShip+1; index < (rowPlaceShip+1 + shipSize - 1); index++) {
            mat[index][colPlaceShip] = 5;
    
        }

    }
    return ship;
}


function createMan(rowMan, columnMan, idLetter, valueMat){
    let man = document.createElement("img");
    man.setAttribute("rowMan"+idLetter, rowMan + 2);
    man.setAttribute("colMan"+idLetter, columnMan + 2);
    man.style.gridColumn = `${columnMan} / span ${1}`;
    man.style.gridRow = `${rowMan}`;
    man.setAttribute("id", "man" + idLetter);
    let manFile = 'images/man'+ idLetter +'.png';
    man.setAttribute("src", manFile);   
    mat[rowMan - 1][columnMan - 1] = valueMat;
    man.style.width = "100px";
    man.style.height = "100px";
    man.style.position = "absolute";
    man.style.zIndex = '10';
    man.style.zIndex = '100';
    board.appendChild(man);
    return man;
}
