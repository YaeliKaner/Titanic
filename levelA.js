

const mat = [];


function createboard() {

    var rows = 6, columns = 6;
    var ship1_1, ship1_2;
    var ship2Width, ship3Height;

    const board = document.getElementById("board");

    for (let i = 0; i < rows; i++) {
        mat[i] = [];
        for (let j = 0; j < columns; j++) {
            let sp = document.createElement("span");
            sp.classList.add("cell");
            sp.setAttribute("id", (i + "_" + j));
            sp.style.width = "100px";
            sp.style.height = "100px";
            sp.style.alignItems = "center";
            sp.addEventListener("dragover", (event) => {
                event.preventDefault();
            });
            mat[i][j] = 0;


            var isAble = true, flagFull2 = 0, flagFull3 = 0;

            sp.addEventListener("drop", (event) => {
                event.preventDefault();
                
                
                flag = 0;
                let id = event.dataTransfer.getData("id");
                let nextId = event.currentTarget.id;
                let next_r = nextId.split("_")[0];
                let next_c = nextId.split("_")[1];

                var arrPlaces1 = [];
                var arrPlaces2 = [];
                var arrPlaces3 = [];
                var flag = 0;


                k = 0;
                ship2Width = 2;
                let col2 = document.getElementById("ship2").getAttribute("col2");
                let row2 = document.getElementById("ship2").getAttribute("row2");

                for (let p = parseInt(col2); p < parseInt(col2) + ship2Width; p++) {
                    arrPlaces2[k++] = mat[row2][p];
                }

                k = 0;
                ship3Height = 3;
                let col3 = document.getElementById("ship3").getAttribute("col3");
                let row3 = document.getElementById("ship3").getAttribute("row3");

                for (let p = parseInt(row3); p < parseInt(row3) + ship3Height; p++) {
                    arrPlaces3[k++] = mat[p][col3];
                }
     
                isAble = true;
                // let i, j, size;
                // if(id == "ship2"){
                //     i = document.getElementById("ship2").getAttribute("row2");
                //     j = document.getElementById("ship2").getAttribute("col2");
                //     size = 2;
                // }
                // else if(id == "ship3"){
                //     i = document.getElementById("ship3").getAttribute("row3");
                //     j = document.getElementById("ship3").getAttribute("col3");
                //     size = 3;
                // }
                // isAble = check(mat, id, i, j, size, next_c, next_r);
                

                if (id == "ship2") {
                    if (col2 == next_c && row2 == next_r) {
                        next_c++;
                        nextId = next_r + "_" + next_c;
                        isAble = true;
                        flag = 1;
                    }
                    else if (col2 - 1 == next_c && row2 == next_r && mat[next_r][next_c] == 0) {
                        nextId = next_r + "_" + next_c;
                        isAble = true;
                        flag = 1;
                    }
                    if (parseInt(next_c) > columns - ship2Width
                        || next_r - row2 > 1 || row2 - next_r > 1 || next_c - col2 > 1 || col2 - next_c > 1
                        || (next_r != row2 && next_c != col2))
                        isAble = false;
                    for (let m = next_c; m < parseInt(next_c) + ship2Width && flag == 1; m++) {
                        if (mat[next_r][m] == 1 || mat[next_r][m] == 5 || mat[next_r][m] == 6 ||
                            mat[next_r][m] == 7 || mat[next_r][m] == 8 || mat[next_r][m] == 9) {
                            isAble = false;
                        }
                    }

                    for (let m = next_c; m < parseInt(next_c) + ship2Width && flag == 0; m++) {
                        if (mat[next_r][m] == 5 || mat[next_r][m] == 6 ||
                            mat[next_r][m] == 7 || mat[next_r][m] == 8 || mat[next_r][m] == 9) {
                            isAble = false;
                        }
                    }

                    if (next_c == col2 && (row2 - next_r == 1 || next_r - row2 == 1) && col2 == 1)
                        isAble = true;
                    if (flagFull2 == 1)
                        isAble = false;
                    if (mat[next_r][next_c] == 5 || mat[next_r][parseInt(next_c) + 1] == 5)
                        isAble = false;
                }


               else 
                if (id == "ship3") {
                    if (col3 == next_c && row3 == parseInt(next_r)) {
                        next_r++;
                        nextId = next_r + "_" + next_c;
                        isAble = true;
                        flag = 1;
                    }

                    if (parseInt(next_c) >= columns || next_r >= rows || parseInt(next_r) + ship3Height > rows || parseInt(next_c) + 1 > columns
                        || next_r - row3 > 1 || row3 - next_r > 1 || next_c - col3 > 1 || col3 - next_c > 1
                        || (next_r != row3 && next_c != col3)) {
                        isAble = false;
                    } else {
                        isAble = true;

                        for (let m = next_r; m < parseInt(next_r) + ship3Height && flag == 0; m++) {
                            if (mat[m][next_c] == 1 || mat[m][next_c] == 2 || mat[m][next_c] == 3 || mat[m][next_c] == 4
                                || mat[m][next_c] == 7 || mat[m][next_c] == 8 || mat[m][next_c] == 9) {
                                isAble = false;
                            }
                        }

                        for (let m = next_r; m < parseInt(next_r) + ship3Height && flag == 0; m++) {
                            if (mat[m][next_c] == 1 || mat[m][next_c] == 2 || mat[m][next_c] == 3 || mat[m][next_c] == 4
                                || mat[m][next_c] == 7 || mat[m][next_c] == 8 || mat[m][next_c] == 9) {
                                isAble = false;
                            }
                        }
                        if (flagFull3 == 1)
                            isAble = false;
                    }

                }

                if (isAble) {

                    if (id == "ship2") {

                        for (let b = parseInt(col2); b < parseInt(col2) + ship2Width; b++) {
                            mat[row2][b] = 0;
                        }


                        document.getElementById(nextId).appendChild(document.getElementById(id));

                        ship2.setAttribute("row2", next_r);
                        ship2.setAttribute("col2", next_c);

                        col2 = document.getElementById("ship2").getAttribute("col2");
                        row2 = document.getElementById("ship2").getAttribute("row2");

                        let k = 0;
                        for (let d = parseInt(col2); d < parseInt(col2) + ship2Width; d++) {
                            mat[row2][d] = arrPlaces2[k++];
                        }
                    } if (id == "ship3") {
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
                    setTimeout(win, 400);
                }
                isAble = true;
                flag = 0;
            });

            board.appendChild(sp);
        }
    }

    let ship2 = placeShip(1, 0, 2, 'L', 2, "ship2", 200, 100, 4);
    let ship2_1 = document.createElement("span");
    let ship2_2 = document.createElement("span");
    createPartOfShip(ship2_1);
    createPartOfShip(ship2_2);
    ship2.appendChild(ship2_1);
    ship2.appendChild(ship2_2);

    let ship3 = placeShip(1, 1, 3, 'U', 3, "ship3", 100, 300, 6);
    let ship3_1 = document.createElement("span");
    let ship3_2 = document.createElement("span");
    createPartOfShip(ship3_1);
    createPartOfShip(ship3_2);
    ship3.appendChild(ship3_1);
    ship3.appendChild(ship3_2);


    let manA = createMan(2, 1, 'A', 7);
    let manB = createMan(2, 4, 'B', 8);
    let manC = createMan(3, 5, 'C', 9);

    function appendMan() {
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                if (mat[i][j] == 7) {


                    if (mat[i][j - 1] == 3 || mat[i][j + 1] == 3 || mat[i - 1][j] == 3 || mat[i + 1][j] == 3) {
                        if (mat[i][j - 1] == 3) {
                            ship2_1.appendChild(manA);
                            mat[i][j - 1] = 4;
                            flagFull2 = 1;
                        }
                        if (mat[i + 1][j] == 3) {
                            ship2_1.appendChild(manA);
                            mat[i + 1][j] = 4;
                            flagFull2 = 1;
                        }
                        if (mat[i - 1][j] == 3) {
                            ship2_1.appendChild(manA);
                            mat[i - 1][j] = 4;
                            flagFull2 = 1;
                        }

                        mat[i][j] = 0;
                    }

                    if (mat[i][j - 1] == 5 || mat[i][j + 1] == 5 || mat[i - 1][j] == 5 || mat[i + 1][j] == 5) {
                        if (mat[i][j - 1] == 5) {
                            if (mat[i + 1][j - 1] == 6 || mat[i + 1][j - 1] == 5)
                                ship3_1.appendChild(manA);

                            else
                                ship3_2.appendChild(manA);
                            mat[i][j - 1] = 6;
                        }

                        if (mat[i - 1][j] == 5) {
                            ship3_2.appendChild(manA);
                            mat[i - 1][j] = 6;
                        }
                        if (mat[i][j + 1] == 5) {
                            if (mat[i + 1][j + 1] == 6 || mat[i + 1][j + 1] == 5)
                                ship3_1.appendChild(manA);
                            else
                                ship3_2.appendChild(manA);
                            mat[i][j + 1] = 6;
                        }

                        mat[i][j] = 0;
                    }
                }

                else if (mat[i][j] == 8) {
                    if (mat[i][j - 1] == 3 || mat[i][j + 1] == 3 || mat[i - 1][j] == 3 || mat[i + 1][j] == 3) {
                        if (mat[i][j - 1] == 3) {
                            ship2_1.appendChild(manB);

                            mat[i][j - 1] = 4;
                            flagFull2 = 1;
                        }
                        if (mat[i + 1][j] == 3) {
                            ship2_1.appendChild(manB);
                            mat[i + 1][j] = 4;
                            flagFull2 = 1;
                        }
                        if (mat[i - 1][j] == 3) {
                            ship2_1.appendChild(manB);
                            mat[i - 1][j] = 4;
                            flagFull2 = 1;
                        }

                        mat[i][j] = 0;
                    }

                    if (mat[i][j - 1] == 5 || mat[i][j + 1] == 5 || mat[i - 1][j] == 5 || mat[i + 1][j] == 5) {
                        if (mat[i][j - 1] == 5) {
                            if (mat[i + 1][j - 1] == 6 || mat[i + 1][j - 1] == 5)
                                ship3_1.appendChild(manB);
                            else
                                ship3_2.appendChild(manB);
                            mat[i][j - 1] = 6;
                        }

                        if (mat[i - 1][j] == 5) {
                            ship3_2.appendChild(manB);
                            mat[i - 1][j] = 6;
                        }
                        if (mat[i][j + 1] == 5) {
                            if (mat[i + 1][j + 1] == 6 || mat[i + 1][j + 1] == 5)
                                ship3_1.appendChild(manB);
                            else
                                ship3_2.appendChild(manB);
                            mat[i][j + 1] = 6;
                        }

                        mat[i][j] = 0;
                    }
                }
                else if (mat[i][j] == 9) {
                    if (mat[i][j - 1] == 3 || mat[i][j + 1] == 3 || mat[i - 1][j] == 3 || mat[i + 1][j] == 3) {
                        if (mat[i][j - 1] == 3) {
                            ship2_1.appendChild(manC);
                            mat[i][j - 1] = 4;
                            flagFull2 = 1;
                        }
                        if (mat[i + 1][j] == 3) {
                            ship2_1.appendChild(manC);
                            mat[i + 1][j] = 4;
                            flagFull2 = 1;
                        }
                        if (mat[i - 1][j] == 3) {
                            ship2_1.appendChild(manC);
                            mat[i - 1][j] = 4;
                            flagFull2 = 1;
                        }

                        mat[i][j] = 0;
                    }

                    if (mat[i][j - 1] == 5 || mat[i][j + 1] == 5 || mat[i - 1][j] == 5 || mat[i + 1][j] == 5) {
                        if (mat[i][j - 1] == 5) {
                            if (mat[i + 1][j - 1] == 6 || mat[i + 1][j - 1] == 5) {
                                ship3_1.appendChild(manC);
                                mat[i][j - 1] = 6;
                                if (mat[i + 1][j - 1] == 6)
                                    flagFull3 = 1;
                            }
                            else {
                                ship3_2.appendChild(manC);

                                mat[i][j - 1] = 6;
                                if (mat[i - 1][j - 1] == 6)
                                    flagFull3 = 1;
                            }
                        }

                        if (mat[i - 1][j] == 5) {
                            ship3_2.appendChild(manC);
                            mat[i - 1][j] = 6;
                            if (mat[i - 2][j] == 6)
                                flagFull3 = 1;
                        }
                        if (mat[i][j + 1] == 5) {
                            if (mat[i + 1][j + 1] == 6 || mat[i + 1][j + 1] == 5) {
                                ship3_1.appendChild(manC);
                                mat[i][j + 1] = 6;
                                if (mat[i + 1][j + 1] == 6)
                                    flagFull3 = 1;
                            }
                            else {
                                ship3_2.appendChild(manC);
                                mat[i][j + 1] = 6;
                                if (mat[i - 1][j + 1] == 6)
                                    flagFull3 = 1;
                            }
                        }

                        mat[i][j] = 0;
                    }
                }
            }
        }

    }

    function win() {
        let flagWin = 1;
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                if (mat[i][j] == 7 || mat[i][j] == 8 || mat[i][j] == 9)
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

