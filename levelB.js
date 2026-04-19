

const mat = [];


function createboard() {

    var rows = 6, columns = 6;
    var ship1_1, ship1_2;
    var shipWidth, ship3Height;

    const board = document.getElementById("board");

    for (let i = 0; i < rows; i++) {
        mat[i] = []; 
        for (let j = 0; j < columns; j++) {
            let sp = document.createElement("span");
            sp.classList.add("cell");
            sp.setAttribute("id", (i + "_" + j));
            sp.style.width = "100px";
            sp.style.height = "100px";      
            sp.style.alignItems= "center";
            sp.addEventListener("dragover", (event) => {
                event.preventDefault();
            });
            mat[i][j] = 0;


            var isAble = true, flagFull1 = 0, flagFull2 = 0, flagFull3 = 0, flagFalse = 0;

            sp.addEventListener("drop", (event) => {
                event.preventDefault();
                isAble = true;
                flag = 0;
                let id = event.dataTransfer.getData("id");
                let nextId = event.currentTarget.id;
                let next_r = nextId.split("_")[0];
                let next_c = nextId.split("_")[1];
                
                var arrPlaces1 = [];
                var arrPlaces2 = [];
                var arrPlaces3 = [];
                var flag=0;

                let col1 = document.getElementById("ship").getAttribute("col1");
                let row1 = document.getElementById("ship").getAttribute("row1");
                let k = 0;
                shipWidth =3;
                for(let p = parseInt(col1); p < parseInt(col1) + shipWidth; p++){
                    arrPlaces1[k++] = mat[row1][p];
                }

                k = 0;
                ship3Height = 3;
                let col3 = document.getElementById("ship3").getAttribute("col3");
                let row3 = document.getElementById("ship3").getAttribute("row3");

                for (let p = parseInt(row3); p < parseInt(row3) + ship3Height; p++) {
                    arrPlaces3[k++] = mat[p][col3];
                }

                if (id == "ship") {
                   if(col1 == next_c && row1==next_r){
                   next_c++;
                   nextId = next_r + "_" + next_c;
                   isAble=true;
                   flag=1;
                 }
                else if(col1 - 1 == next_c && row1==next_r){
                nextId = next_r + "_" + next_c;
                isAble=true;
                flag=1;
            }
                
                  if(next_r - row1 > 1 || row1 - next_r > 1 || next_c - col1 > 1 || col1 - next_c > 1
                    || (next_r != row1 && next_c != col1))
                        isAble = false;

                        
                        for (let m = next_c; m < parseInt(next_c) + shipWidth && flag == 1; m++) {
                            if (mat[next_r][m] == 5 || mat[next_r][m] == 6 || mat[next_r][m] == 7 || mat[next_r][m] == 8 || mat[next_r][m] == 9 || mat[next_r][m] == 10) { 
                                flagFalse = 1;
                                isAble = false;
                            }
                        }

                        for (let m = next_c; m < parseInt(next_c) + shipWidth && flag == 0; m++) {
                            if (mat[next_r][m] == 5 || mat[next_r][m] == 6 || mat[next_r][m] == 7 || mat[next_r][m] == 8 || mat[next_r][m] == 9 || mat[next_r][m] == 10) { 
                                flagFalse = 1;
                                isAble = false;
                            }
                        }
                     if((next_c == col1 && (row1 - next_r == 1 || next_r - row1 == 1) && flagFalse == 0))
                         isAble = true;
                    if(next_r == row1 && (col1 - next_c == 1 || next_c - col1 == 1 && flagFalse == 0))
                     isAble = true;
      
                    if(flagFull1 == 1)
                        isAble = false;
                    if (parseInt(next_c) > parseInt(columns) - shipWidth )
                        isAble = false;
                } 

                else if (id == "ship3") {
                   if(col3 == next_c && row3==parseInt(next_r)){
                    next_r++;
                    nextId = next_r + "_" + next_c;
                    isAble=true;
                    flag=1;
                  }

                 if (parseInt(next_c) >= columns || next_r >= rows || parseInt(next_r) + ship3Height > rows || parseInt(next_c) + 1 > columns 
                 || next_r - row3 > 1 || row3 - next_r > 1 || next_c - col3 > 1 || col3 - next_c > 1
                 || (next_r != row3 && next_c != col3 )) {
                        isAble = false;
                    } 
                    else {
                        isAble = true;
                        for (let m = next_r; m <parseInt(next_r) + ship3Height && flag == 0; m++) {

                            if (mat[m][next_c] == 1 || mat[m][next_c] == 2 || mat[m][next_c] == 3 || mat[m][next_c] == 4 
                                || mat[m][next_c] == 7 || mat[m][next_c] == 8 || mat[m][next_c] == 9 || mat[m][next_c] == 10) {
                                isAble = false;
                            }
                        }

                        for (let m = next_r; m <parseInt(next_r) + ship3Height && flag == 0; m++) {
                              if (mat[m][next_c] == 1 || mat[m][next_c] == 2 || mat[m][next_c] == 3 || mat[m][next_c] == 4 
                                || mat[m][next_c] == 7 || mat[m][next_c] == 8 || mat[m][next_c] == 9 || mat[m][next_c] == 10) {
                                  isAble = false; 
                              }
                          }

                    }
                    if(flagFull3 == 1)
                        isAble = false;
                }
                
                if (isAble) {
                    if (id == "ship") {
                        for (let b = parseInt(col1); b < parseInt(col1) + shipWidth; b++) {
                            mat[row1][b] = 0;
                        }

                        document.getElementById(nextId).appendChild(document.getElementById(id));

                        ship.setAttribute("row1", next_r);
                        ship.setAttribute("col1", next_c);

                        col1 = document.getElementById("ship").getAttribute("col1");
                        row1 = document.getElementById("ship").getAttribute("row1");

                        let k = 0;
                        for (let d = parseInt(col1); d < parseInt(col1) + shipWidth; d++) {
                            mat[row1][d] = arrPlaces1[k++];
                        }
                    } 

                    else if (id == "ship3") {
                        for (let m = parseInt(row3); m < parseInt(row3) + ship3Height; m++) {
                            mat[m][col3] = 0; 
                        }

                        k = 0;
                        for (let m = next_r; m < parseInt(next_r) + ship3Height; m++) {
                            mat[m][next_c] = arrPlaces3[k++]; 
                        }
                
                        document.getElementById(nextId).appendChild(document.getElementById(id));

                        ship3.setAttribute("row3", next_r);
                        ship3.setAttribute("col3", next_c);
                    }
                    appendMan();
                    setTimeout(win, 1000);

                    isAble = true;
                    flag = 0;
                    flagFalse = 0;
                }

            });

            board.appendChild(sp);
        }
    }

    let ship=placeShip(0, 0, 3, 'L', 1, "ship", 300, 100, 2) ;
    ship1_1 = document.createElement("span");
    ship1_2 = document.createElement("span");
    createPartOfShip(ship1_1);
    createPartOfShip(ship1_2);
    ship.appendChild(ship1_1);
    ship.appendChild(ship1_2);

    let ship3=placeShip( 3, 0, 3, 'U', 3, "ship3", 100, 300, 6) ;
    let ship3_1 = document.createElement("span");
    let ship3_2 = document.createElement("span");
    createPartOfShip(ship3_1);
    createPartOfShip(ship3_2);
    ship3.appendChild(ship3_1);
    ship3.appendChild(ship3_2);


    let manA = createMan(4, 2, 'A', 7);
    let manB = createMan(4, 3, 'B', 8);
    let manC = createMan(6, 2, 'C', 9);
    let manD = createMan(6, 3, 'D', 10);

    function appendMan() {
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                if (mat[i][j] == 7) { 

                    if ((j > 0 && mat[i][j - 1] == 1) || (j < 5 && mat[i][j + 1] == 1) ||
                        (i > 0 && mat[i - 1][j] == 1) || (i < 5 && mat[i + 1][j] == 1)) {
                        if (j > 0 && mat[i][j - 1] == 1) {
                                ship1_2.appendChild(manA);
                            mat[i][j - 1] = 2;
                            if(mat[i][j - 2] == 2)
                                flagFull1 = 1;
                        }
    
                        if (i > 0 && mat[i - 1][j] == 1) {
                            if(mat[i - 1][j + 1] == 1 || mat[i - 1][j + 1] == 2){
                            ship1_1.appendChild(manA);
                            mat[i - 1][j] = 2;
                            if(mat[i - 1][j + 1] == 2)
                                flagFull1 = 1;
                            }
                            else{
                                ship1_2.appendChild(manA);
                                mat[i - 1][j] = 2;
                                if(mat[i - 1][j - 1] == 2)
                                    flagFull1 = 1;
                            }
                        }
                        if (j < 5 && mat[i + 1][j] == 1) {
                            if(mat[i + 1][j + 1] == 1 || mat[i + 1][j + 1] == 2){
                                ship1_1.appendChild(manA);
                                mat[i + 1][j] = 2;
                                if(mat[i + 1][j + 1] == 2)
                                    flagFull1 = 1;
                                }
                                else{
                                    ship1_2.appendChild(manA);
                                    mat[i + 1][j] = 2;
                                    if(mat[i + 1][j - 1] == 2)
                                        flagFull1 = 1;
                                }
                        }
    
                        mat[i][j] = 0;
                    }


                    if ((j > 0 && mat[i][j - 1] == 5) || (j < 5 && mat[i][j + 1] == 5) ||
                        (i > 0 && mat[i - 1][j] == 5) || (i < 5 && mat[i + 1][j] == 5)) {
                        if (j > 0 && mat[i][j - 1] == 5) {
                            if (i < 5 && mat[i + 1][j - 1] == 6 || mat[i + 1][j - 1] == 5){
                                ship3_1.appendChild(manA);
                                mat[i][j - 1] = 6;
                                if(mat[i + 1][j - 1] == 6)
                                    flagFull3 = 1;
                                }
                            else{
                                ship3_2.appendChild(manA);
                            mat[i][j - 1] = 6;
                            if(mat[i - 1][j - 1] == 6)
                                flagFull3 = 1;
                            }
                        }
    
                        if (i > 0 && mat[i - 1][j] == 5) {
                            ship3_2.appendChild(manA);
                            mat[i - 1][j] = 6;
                            if(mat[i - 2][j] == 6)
                                flagFull3 = 1;
                        }
                        if (j < 5 && mat[i][j + 1] == 5) {
                            if (i < 5 && mat[i + 1][j + 1] == 6 || mat[i + 1][j + 1] == 5){
                                ship3_1.appendChild(manA);
                                mat[i][j + 1] = 6;
                                if(mat[i + 1][j + 1] == 6)
                                    flagFull3 = 1;
                            }
                            else{
                                ship3_2.appendChild(manA);
                                mat[i][j + 1] = 6;
                                if(mat[i - 1][j + 1] == 6)
                                    flagFull3 = 1;
                            }
                        }
    
                        mat[i][j] = 0;
                    }
                }

                else if (mat[i][j] == 8) {

                    if ((j > 0 && mat[i][j - 1] == 1) || (j < 5 && mat[i][j + 1] == 1) ||
                    (i > 0 && mat[i - 1][j] == 1) || (i < 5 && mat[i + 1][j] == 1)) {
                    if (j > 0 && mat[i][j - 1] == 1) {
                            ship1_2.appendChild(manB);
                        mat[i][j - 1] = 2;
                        if(mat[i][j - 2] == 2)
                            flagFull1 = 1;
                    }

                    if (i > 0 && mat[i - 1][j] == 1) {
                        if(mat[i - 1][j + 1] == 1 || mat[i - 1][j + 1] == 2){
                        ship1_1.appendChild(manB);
                        mat[i - 1][j] = 2;
                        if(mat[i - 1][j + 1] == 2)
                            flagFull1 = 1;
                        }
                        else{
                            ship1_2.appendChild(manB);
                            mat[i - 1][j] = 2;
                            if(mat[i - 1][j - 1] == 2)
                                flagFull1 = 1;
                        }
                    }
                    if (j < 5 && mat[i + 1][j] == 1) {
                        if(mat[i + 1][j + 1] == 1 || mat[i + 1][j + 1] == 2){
                            ship1_1.appendChild(manB);
                            mat[i + 1][j] = 2;
                            if(mat[i + 1][j + 1] == 2)
                                flagFull1 = 1;
                            }
                            else{
                                ship1_2.appendChild(manB);
                                mat[i + 1][j] = 2;
                                if(mat[i + 1][j - 1] == 2)
                                    flagFull1 = 1;
                            }
                    }

                    mat[i][j] = 0;
                }


                if ((j > 0 && mat[i][j - 1] == 5) || (j < 5 && mat[i][j + 1] == 5) ||
                (i > 0 && mat[i - 1][j] == 5) || (i < 5 && mat[i + 1][j] == 5)) {
                if (j > 0 && mat[i][j - 1] == 5) {
                    if (i < 5 && mat[i + 1][j - 1] == 6 || mat[i + 1][j - 1] == 5){
                        ship3_1.appendChild(manB);
                        mat[i][j - 1] = 6;
                        if(mat[i + 1][j - 1] == 6)
                            flagFull3 = 1;
                        }
                    else{
                        ship3_2.appendChild(manB);
                    mat[i][j - 1] = 6;
                    if(mat[i - 1][j - 1] == 6)
                        flagFull3 = 1;
                    }
                }

                if (i > 0 && mat[i - 1][j] == 5) {
                    ship3_2.appendChild(manB);
                    mat[i - 1][j] = 6;
                    if(mat[i - 2][j] == 6)
                        flagFull3 = 1;
                }
                if (j < 5 && mat[i][j + 1] == 5) {
                    if (i < 5 && mat[i + 1][j + 1] == 6 || mat[i + 1][j + 1] == 5){
                        ship3_1.appendChild(manB);
                        mat[i][j + 1] = 6;
                        if(mat[i + 1][j + 1] == 6)
                            flagFull3 = 1;
                    }
                    else{
                        ship3_2.appendChild(manB);
                        mat[i][j + 1] = 6;
                        if(mat[i - 1][j + 1] == 6)
                            flagFull3 = 1;
                    }
                }

                mat[i][j] = 0; 
            }
                }

                else if (mat[i][j] == 9) {
                    if ((j > 0 && mat[i][j - 1] == 1) || (j < 5 && mat[i][j + 1] == 1) ||
                    (i > 0 && mat[i - 1][j] == 1) || (i < 5 && mat[i + 1][j] == 1)) {
                    if (j > 0 && mat[i][j - 1] == 1) {
                            ship1_2.appendChild(manC);
                        mat[i][j - 1] = 2;
                        if(mat[i][j - 2] == 2)
                            flagFull1 = 1;
                    }

                    if (i > 0 && mat[i - 1][j] == 1) {
                        if(mat[i - 1][j + 1] == 1 || mat[i - 1][j + 1] == 2){
                        ship1_1.appendChild(manC);
                        mat[i - 1][j] = 2;
                        if(mat[i - 1][j + 1] == 2)
                            flagFull1 = 1;
                        }
                        else{
                            ship1_2.appendChild(manC);
                            mat[i - 1][j] = 2;
                            if(mat[i - 1][j - 1] == 2)
                                flagFull1 = 1;
                        }
                    }

                    mat[i][j] = 0;
                }

                    if ((j > 0 && mat[i][j - 1] == 5) || (j < 5 && mat[i][j + 1] == 5) ||
                    (i > 0 && mat[i - 1][j] == 5) || (i < 5 && mat[i + 1][j] == 5)) {
                    if (j > 0 && mat[i][j - 1] == 5) {
                        if (i < 5 && mat[i + 1][j - 1] == 6 || mat[i + 1][j - 1] == 5){
                            ship3_1.appendChild(manC);
                            mat[i][j - 1] = 6;
                            if(mat[i + 1][j - 1] == 6)
                                flagFull3 = 1;
                            }
                        else{
                            ship3_2.appendChild(manC);
                        mat[i][j - 1] = 6;
                        if(mat[i - 1][j - 1] == 6)
                            flagFull3 = 1;
                        }
                    }
    
                    if (i > 0 && mat[i - 1][j] == 5) {
                        ship3_2.appendChild(manC);
                        mat[i - 1][j] = 6;
                        if(mat[i - 2][j] == 6)
                            flagFull3 = 1;
                    }
                    if (j < 5 && mat[i][j + 1] == 5) {
                        if (i < 5 && mat[i + 1][j + 1] == 6 || mat[i + 1][j + 1] == 5){
                            ship3_1.appendChild(manC);
                            mat[i][j + 1] = 6;
                            if(mat[i + 1][j + 1] == 6)
                                flagFull3 = 1;
                        }
                        else{
                            ship3_2.appendChild(manC);
                            mat[i][j + 1] = 6;
                            if(mat[i - 1][j + 1] == 6)
                                flagFull3 = 1;
                        }
                    }
    
                    mat[i][j] = 0; 
                }
                }

                else if (mat[i][j] == 10) {
                    if ((j > 0 && mat[i][j - 1] == 1) || (j < 5 && mat[i][j + 1] == 1) ||
                    (i > 0 && mat[i - 1][j] == 1) || (i < 5 && mat[i + 1][j] == 1)) {
                    if (j > 0 && mat[i][j - 1] == 1) {
                            ship1_2.appendChild(manD);
                        mat[i][j - 1] = 2;
                        if(mat[i][j - 2] == 2)
                            flagFull1 = 1;
                    }

                    if (i > 0 && mat[i - 1][j] == 1) {
                        if(mat[i - 1][j + 1] == 1 || mat[i - 1][j + 1] == 3){
                        ship1_1.appendChild(manD);
                        mat[i - 1][j] = 2;
                        if(mat[i - 1][j + 1] == 2)
                            flagFull1 = 1;
                        }
                        else{
                            ship1_2.appendChild(manD);
                            mat[i - 1][j] = 2;
                            if(mat[i - 1][j - 1] == 2)
                                flagFull1 = 1;
                        }
                    }

                    mat[i][j] = 0; 
                }

                    if ((j > 0 && mat[i][j - 1] == 5) || (j < 5 && mat[i][j + 1] == 5) ||
                    (i > 0 && mat[i - 1][j] == 5) || (i < 5 && mat[i + 1][j] == 5)) {
                    if (j > 0 && mat[i][j - 1] == 5) {
                        if (i < 5 && mat[i + 1][j - 1] == 6 || mat[i + 1][j - 1] == 5){
                            ship3_1.appendChild(manD);
                            mat[i][j - 1] = 6;
                            }
                        else{
                            ship3_2.appendChild(manD);
                        mat[i][j - 1] = 6;
                        if(mat[i - 1][j - 1] == 6)
                            flagFull3 = 1;
                        }
                    }
    
                    if (i > 0 && mat[i - 1][j] == 5) {
                        ship3_2.appendChild(manD);
                        mat[i - 1][j] = 6;
                        if(mat[i - 2][j] == 6)
                            flagFull3 = 1;
                    }
                    if (j < 5 && mat[i][j + 1] == 5) {
                            ship3_2.appendChild(manD);
                            mat[i][j + 1] = 6;
                            if(mat[i - 1][j + 1] == 6)
                                flagFull3 = 1;
                        }
                    
    
                    mat[i][j] = 0; 
                    }
                }
            }
        }
       debugger;
    }


    function win() {
        let flagWin = 1;
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                if (mat[i][j] == 7 || mat[i][j] == 8 || mat[i][j] == 9 || mat[i][j] == 10)
                    flagWin = 0;
            }

        }
        if (flagWin == 1) {

            let divWin = document.createElement("img");
            divWin.setAttribute("src", "images/כל הכבוד.jpg");
           divWin.style.position="absolute";
           divWin.style.top = "50%"; 
           divWin.style.left = "50%"; 
           divWin.style.transform= "translate(-50%, -50%)"; 
            divWin.style.width = "300px";
            divWin.style.height = "300px";
            document.body.appendChild(divWin);
        }
    }
 
}






