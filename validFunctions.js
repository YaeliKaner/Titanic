function check(mat, id, i, j, size, next_c, next_r) {
    //console.log('we are here');
    var arrPlaces = [];
    //מערך כיוונים לבדיקת מיקום האוניה
    let dirI = [-1, 1, 0, 0];
    let dirJ = [0, 0, -1, 1];
    let dI, dJ;
    let k = 0;
    arrPlaces[k] = mat[i][j];
    let isAble = true;
    // שם את המיקומים של האוניה בתוך מערך בגודל האוניה
    for (let d = 0; d < dirI.length; d++) {
        if (mat[i + dirI[d]][j + dirJ[d]] == (mat[i][j] - 1)) {
            //שומר את כיוון האוניה
            dI = dirI[d];
            dJ = dirJ[d];
            arrPlaces[++k] = mat[i][j] - 1;
            break;
        }
    }
    //אם הספינה היא ספינה גדולה אז תוסיף למערך 
    if (size == 3) {
        arrPlaces[++k] = mat[i][j] - 1;
    }
    // בדיקת גבולות
    if (parseInt(next_r) + size > 6 || parseInt(next_c) + size > 6) {
        isAble = false;
    }
    // לא לפסוע יותר מצעד אחד
    if ((i - parseInt(next_r)) > 1 || (parseInt(next_r) - i) > 1 || (j - parseInt(next_c)) > 1 || (parseInt(next_c) - j) > 1) {
        isAble = false;
    }
    //  לולאה לבדיקת הנחה האוניה
    for (let m = 0; m < size; m++) {
        // בדיקת המיקומים 1 ו2
        if (m == 0 || m == 1) {
            if (mat[parseInt(next_r) + dI][parseInt(next_c) + dJ] != 0 || mat[parseInt(next_r) + dI][parseInt(next_c) + dJ] != mat[i][j] - 1) {
                isAble = false;
            }
        }
        // בדיקת המיקום השני שנמצא רק באוניה הגדולה
        if (m == 2) {
            if (mat[parseInt(next_r) + 2 * dI][parseInt(next_c) + 2 * dJ] != 0 || mat[parseInt(next_r) + 2 * dI][parseInt(next_c) + 2 * dJ] != mat[i][j] - 1) {
                isAble = false;
            }
        }
        
        // לא משנה מה הוא isAble  תחזיר את המשתנה 
        return isAble;
    }
}

