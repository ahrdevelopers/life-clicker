"use strict";
// Event listener click on main window **************************************************************************************************
clickAreaMainWind.addEventListener(clickDownEvent, clickMainWindFunc);
clickAreaMainWind.addEventListener(clickUpEvent, endClickMainWindFunc);
function clickMainWindFunc() { 
    if (!clickFlag && !dataChangeFlag) {
        clickFlag = true;
        // Increase money with click
        showElemClickNum += menuCharIncreaseNum[openWindow[2]][1];
        quantShowElemClick.innerHTML = Math.round(showElemClickNum);
        // Увеличение скорости действий от кликов
        if (speedFlag) clickJobsMove();
        // Отмена функции спокойных действий и запуск действий по кликам
        else {
            countMoveChar = 0; // Обнуление счетчика до перехода на стандартные действия
            if (posChar == 1 || posChar == 4) {
                cancelAnimationFrame(charMoveIntrvl);  
                movePos2Func();
            }
        }
    } 
}
function endClickMainWindFunc() {
    clickFlag = false;
}
// Функция клика в clickMainWindFunc 
function clickJobsMove() {
    // Show mouthTwo
    if (!(openWindow[0] == 1 && openWindow[1] == 1)) {
        mouthsStart.style.display = 'none'; mouthTwo.style.display = 'block'; 
    } // Отмена таймера действий по кликам
    if (doubleMoveCharTimer) clearTimeout(doubleMoveCharTimer);
    // Doubling coef double speed job   
    speedK = 2;
    // Включение таймера отмены действий по кликам 
    doubleMoveCharTimer = setTimeout(function() {
        doubleMoveCharTimer = false;
        // Hide mouthTwo
        if (!(openWindow[0] == 1 && openWindow[1] == 1)) {
            mouthsStart.style.display = 'block'; mouthTwo.style.display = 'none';
        } // The former value of the coef double speed job
        speedK = 1;
    }, 500);
}



// FUNCTIONS CHANGE DATA ####################################################################################################################
let mesTimer = 0;
// Jobs dataChange ************************************************************************************************************************
let dataChange_0 = function() { 
    let last = performance.now(), now, step = 1000, dt = 0, getExp;
    function rafDataChange() { 
        dataChangeIntrvl = requestAnimationFrame(rafDataChange); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            dt -= step; 
            timeLocCount += 1; //console.log('timeLocCount ' + timeLocCount);
            if (timeLocCount >= 5) { 
                timeLocCount = 0;
                // Change money *************************************************
                moneyNum += (jobMoney + showElemClickNum); 
                window.localStorage.setItem("moneyKey4", moneyNum);
                moneyMainQuant.innerHTML = numFormat.format(Math.round(moneyNum)); // Display char money
                showInfoElemQuant[1].innerHTML = '+' + Math.round(jobMoney); // Display money in info elem
                showInfoElemClick.innerHTML = '+' + Math.round(showElemClickNum); // Display money in info elem per clicks
                // Display money in click elem main wind
                showElemClickNum = 0;
                quantShowElemClick.innerHTML = Math.round(showElemClickNum); 
                // Change job exp ***********************************************
                if (joyNum == 30) getExp = getExpJobNum[openWindow[0]][openWindow[1]] * 2; 
                else getExp = (Math.floor(joyNum / 6) / 2) * getExpJobNum[openWindow[0]][openWindow[1]];
                jobExpNum[openWindow[0]][openWindow[1]] += getExp; 
                if (jobExpNum[openWindow[0]][openWindow[1]] >= jobExpMaxNum[openWindow[0]][openWindow[1]]) {
                    jobLvlUp(openWindow[0],openWindow[1]);
                } window.localStorage.setItem("jobExpNumKey4", JSON.stringify(jobExpNum));
                // progressExp.value = jobExpNum[openWindow[0]][openWindow[1]];
                progressExp.style.width = jobExpNum[openWindow[0]][openWindow[1]] * 33.5 / jobExpMaxNum[openWindow[0]][openWindow[1]] + '%';
                // Books info wind job exp
                infoJobExpElem[openWindow[0]][openWindow[1]].innerHTML = Math.round(jobExpNum[openWindow[0]][openWindow[1]]) + ' / ' + Math.round(jobExpMaxNum[openWindow[0]][openWindow[1]]);
                // Display and change color exp quant in info elem 
                if (getExp > 0) { 
                    showInfoElemQuant[0].style.fill = '#25A800';
                    showInfoElemQuant[0].innerHTML = '+' + Math.round(getExp); 
                } else {
                    showInfoElemQuant[0].style.fill = '#C66767';
                    showInfoElemQuant[0].innerHTML = Math.round(getExp); 
                } // Change joy ***************************************************
                joyNum -= jobJoy * (30 / joyMaxNum); if (joyNum <= 0) joyNum = 0;
                window.localStorage.setItem("joyNumKey4", joyNum); 
                showInfoElemQuant[2].innerHTML = '-' + jobJoy;
                changeJoyBar();
                // Change stm ***************************************************
                stmNum -= jobStm; if (stmNum <= 0) stmNum = 0;
                window.localStorage.setItem("stmNumKey4", stmNum);
                // progressStm.value = stmNum;
                progressStm.style.width = stmNum * 30 / stmMaxNum + '%';
                showInfoElemQuant[3].innerHTML = '-' + jobStm;
                // Start anim info elem *****************************************
                animShowInfoElem();
                // Show messages ************************************************
                if (stmNum < jobStm) {
                    dataChangeFlag = true; dataChangeIntrvl = false;
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#D68674', '#874D36', 0); //alert('Нехватает энергии :(');
                    }, 2010); 
                } 
            }
        } 
    } rafDataChange();
} 

// Houses dataChange **********************************************************************************************************************
let dataChange_1 = function() { 
    let last = performance.now(), now, step = 1000, dt = 0;
    function rafDataChange() { 
        dataChangeIntrvl = requestAnimationFrame(rafDataChange); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            dt -= step; 
            // Taking away stamina, joy and adding money *********************************************************
            timeLocCount += 1; //console.log('timeLocCount ' + timeLocCount);
            if (timeLocCount >= 5) { 
                timeLocCount = 0;
                // Change money ************************************************
                moneyNum -= houseData[openWindow[1]][0]; if (moneyNum <= 0) moneyNum = 0;
                window.localStorage.setItem("moneyKey4", moneyNum);
                moneyMainQuant.innerHTML = numFormat.format(Math.round(moneyNum)); // Display char money
                showInfoElemQuant[1].innerHTML = '-' + houseData[openWindow[1]][0]; 
                // Change joy **************************************************
                if (openWindow[1] > 0) {
                    joyNum += houseData[openWindow[1]][1] * (30 / joyMaxNum); 
                    if (joyNum >= 30) joyNum = 30;
                    showInfoElemQuant[2].innerHTML = '+' + houseData[openWindow[1]][1];
                } else {
                    joyNum -= houseData[openWindow[1]][1] * (30 / joyMaxNum); 
                    if (joyNum <= 0) joyNum = 0;
                    showInfoElemQuant[2].innerHTML = '-' + houseData[openWindow[1]][1];
                } window.localStorage.setItem("joyNumKey4", joyNum); // Save in LS - joyNum
                changeJoyBar(); // Display joy in info elem
                // Change stm ***************************************************
                stmNum += (houseData[openWindow[1]][2] + showElemClickNum); 
                if (stmNum >= stmMaxNum) stmNum = stmMaxNum;    
                window.localStorage.setItem("stmNumKey4", stmNum);
                // progressStm.value = stmNum;
                progressStm.style.width = stmNum * 30 / stmMaxNum + '%';
                showInfoElemQuant[3].innerHTML = '+' + houseData[openWindow[1]][2];
                // Display stm in info elem for clicks **************************
                showInfoElemClick.innerHTML = '+' + Math.round(showElemClickNum); 
                // Display stm in click elem 
                showElemClickNum = 0;
                quantShowElemClick.innerHTML = Math.round(showElemClickNum); 
                // Start anim info elem *****************************************
                animShowInfoElem();
                // Show messages ************************************************
                if (stmNum >= stmMaxNum) {
                    dataChangeFlag = true; dataChangeIntrvl = false; 
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#8CD375', '#418435', 0); //alert('У вас полный заряд энергии');
                    }, 2010); 
                } else if (moneyNum < houseData[openWindow[1]][0]) {
                    dataChangeFlag = true; dataChangeIntrvl = false; 
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#D68674', '#874D36', 2); //alert('Нехватает денег');
                    }, 2010); 
                }
            }
        } 
    } rafDataChange();
} 

// Entert dataChange *********************************************************************************************************************
let dataChange_2 = function() { 
    let last = performance.now(), now, step = 1000, dt = 0;
    function rafDataChange() { 
        dataChangeIntrvl = requestAnimationFrame(rafDataChange); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            dt -= step; 
            timeLocCount += 1; //console.log('timeLocCount ' + timeLocCount);
            if (timeLocCount >= 5) { 
                timeLocCount = 0;
                // Change money ************************************************
                moneyNum -= entertData[openWindow[1]][0]; 
                if (moneyNum <= 0) moneyNum = 0;
                window.localStorage.setItem("moneyKey4", moneyNum);
                moneyMainQuant.innerHTML = numFormat.format(Math.round(moneyNum)); // Display char money
                showInfoElemQuant[1].innerHTML = '-' + entertData[openWindow[1]][0]; 
                // Change joy **************************************************
                joyNum += (entertData[openWindow[1]][1] + showElemClickNum) * (30 / joyMaxNum); 
                showInfoElemQuant[2].innerHTML = '+' + entertData[openWindow[1]][1];
                if (joyNum >= 30) joyNum = 30;
                window.localStorage.setItem("joyNumKey4", joyNum); 
                // Display joy in info elem
                changeJoyBar();
                // Change stm ****************************************************
                stmNum -= (entertData[openWindow[1]][2]); 
                if (stmNum < 0) stmNum = 0;
                window.localStorage.setItem("stmNumKey4", stmNum);
                // progressStm.value = stmNum;
                progressStm.style.width = stmNum * 30 / stmMaxNum + '%';
                showInfoElemQuant[3].innerHTML = '-' + entertData[openWindow[1]][2];
                // Display joy in info elem for clicks ****************************
                showInfoElemClick.innerHTML = '+' + Math.round(showElemClickNum); 
                // Display joy in click elem 
                showElemClickNum = 0;
                quantShowElemClick.innerHTML = Math.round(showElemClickNum); 
                // Start anim info elem *******************************************
                animShowInfoElem();
                // Show messages **************************************************
                if (joyNum >= 30) {
                    dataChangeFlag = true; dataChangeIntrvl = false; 
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#8CD375', '#418435', 1); //alert('Вы максимально радостны');
                    }, 2010); 
                } else if (stmNum < entertData[openWindow[1]][2]) {
                    dataChangeFlag = true; dataChangeIntrvl = false; 
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#D68674', '#874D36', 0); //alert('Нехватает энергии');
                    }, 2010);
                } else if (moneyNum < entertData[openWindow[1]][0]) {
                    dataChangeFlag = true; dataChangeIntrvl = false; 
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#D68674', '#874D36', 2); //alert('Нехватает денег');
                    }, 2010); 
                } 
            }
        } 
    } rafDataChange();
} 

// Study dataChange **********************************************************************************************************************
let dataChange_3 = function() { 
    let last = performance.now(), now, step = 1000, dt = 0, getExp;
    function rafDataChange() { 
        dataChangeIntrvl = requestAnimationFrame(rafDataChange); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            dt -= step; 
            timeLocCount += 1; //console.log('timeLocCount ' + timeLocCount);
            if (timeLocCount >= 5) { 
                timeLocCount = 0;
                // Change money ***********************************************************
                moneyNum -= studyData[openWindow[1]][0]; 
                if (moneyNum <= 0) moneyNum = 0;
                window.localStorage.setItem("moneyKey4", moneyNum);
                moneyMainQuant.innerHTML = numFormat.format(Math.round(moneyNum)); // Display char money
                showInfoElemQuant[1].innerHTML = '-' + studyData[openWindow[1]][0]; // Display money in info elem
                // Change study exp *******************************************************
                if (joyNum == 30) getExp = 80;
                else getExp = (Math.floor(joyNum / 6) / 2) * 40;
                // Increased learning experience
                studyExpNum[openWindow[0]-4][openWindow[1]] += (getExp + showElemClickNum); 
                window.localStorage.setItem("studyExpNumKey4", JSON.stringify(studyExpNum));
                // Exp element in study menu
                studyExpElem[openWindow[0]-4][openWindow[1]].innerHTML = Math.round(studyExpNum[openWindow[0]-4][openWindow[1]]) + ' / ' + studyExpMaxNum[openWindow[0]-4][openWindow[1]];
                // Competion of studies
                if (studyExpNum[openWindow[0]-4][openWindow[1]] >= studyExpMaxNum[openWindow[0]-4][openWindow[1]]) {
                    studyComplete([openWindow[0]-4], [openWindow[1]]);
                    infoJobLvlElem[openWindow[0]-4][openWindow[1]+1].style.display = 'block'; 
                } else if (studyExpNum[openWindow[0]-4][openWindow[1]] <= 0) studyExpNum[openWindow[0]-4][openWindow[1]] = 0;
                progressExp.style.width = studyExpNum[openWindow[0]-4][openWindow[1]] * 33.5 / studyExpMaxNum[openWindow[0]-4][openWindow[1]] + '%'; //progressExp.value = studyExpNum[openWindow[0]-4][openWindow[1]];
                // Books info wind study exp
                infoJobExpElem[openWindow[0]-4][openWindow[1]+1].innerHTML = Math.round(studyExpNum[openWindow[0]-4][openWindow[1]]) + ' / ' + Math.round(studyExpMaxNum[openWindow[0]-4][openWindow[1]]);
                // Display exp in info elem ***********************************************
                if (getExp > 0) showInfoElemQuant[0].innerHTML = '+' + getExp;
                else showInfoElemQuant[0].innerHTML = getExp;
                // Display money in info elem for clicks
                showInfoElemClick.innerHTML = '+' + Math.round(showElemClickNum); 
                showElemClickNum = 0;
                // Display exp in click elem 
                quantShowElemClick.innerHTML = Math.round(showElemClickNum); 
                // Change joy *************************************************************
                joyNum -= studyData[openWindow[1]][1] * (30 / joyMaxNum); 
                if (joyNum <= 0) joyNum = 0;
                window.localStorage.setItem("joyNumKey4", joyNum); 
                showInfoElemQuant[2].innerHTML = '-' + studyData[openWindow[1]][1];
                changeJoyBar();
                // Change stm *************************************************************
                stmNum -= studyData[openWindow[1]][2]; 
                if (stmNum <= 0) stmNum = 0;
                window.localStorage.setItem("stmNumKey4", stmNum);
                // progressStm.value = stmNum;
                progressStm.style.width = stmNum * 30 / stmMaxNum + '%';
                showInfoElemQuant[3].innerHTML = '-' + studyData[openWindow[1]][2];
                // Start anim info elem ***************************************************
                animShowInfoElem();
                // Show messages **************************************************
                if (completeStudy[openWindow[0]-4][openWindow[1]]) {
                    dataChangeFlag = true; dataChangeIntrvl = false;
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#8CD375', '#418435', 3); //alert('Обучение пройдено');
                    }, 2500); 
                } else if (joyNum < studyData[openWindow[1]][1] * (30 / joyMaxNum)) {
                    dataChangeFlag = true; dataChangeIntrvl = false;
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#D68674', '#874D36', 1); //alert('Нехватает радости');
                    }, 2010); 
                } else if (stmNum < studyData[openWindow[1]][2]) {
                    dataChangeFlag = true; dataChangeIntrvl = false;
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#D68674', '#874D36', 0); //alert('Нехватает энергии');
                    }, 2010); 
                } else if (moneyNum < studyData[openWindow[1]][0]) {
                    dataChangeFlag = true; dataChangeIntrvl = false; 
                    mesTimer = setTimeout(function() {
                        stopCharMove();
                        showMesMainWind('#D68674', '#874D36', 2); //alert('Нехватает денег');
                    }, 2010);
                }  
            }
        } 
    } rafDataChange();
} 

// Animation info stars elem in main window ***********************************************
let showInfoElemIntrvl = false;
function animShowInfoElem() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, 
    x1 = 0, y1 = 0, x2 = 0, y2 = 0, x3 = 0, y3 = 0, x4 = 0, y4 = 0, //elemScale = 1, 
    elemOpacity = 1;
    // Start position elements
    showInfoElemGroup.style.opacity = '1';
    if (openWindow[2] == 0 || openWindow[2] == 3) showInfoElem[0].style.opacity = '0';
    showInfoElem[1].style.opacity = '0';
    showInfoElem[2].style.opacity = '0';
    showInfoElem[3].style.opacity = '0';  
    function rafAnimShowInfoExp() {
        showInfoElemIntrvl = requestAnimationFrame(rafAnimShowInfoExp);
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Change opacity elements and scale elements
            elemOpacity -= 0.003 * k;
            // elemScale += 0.005 * k;
            x1 -= 1.5; y1 -= 1.75;
            x2 += 3.1; y2 -= 1.5;
            x3 -= 3.33; y3 -= 1.75;
            x4 += 0.6; y4 -= 1.75;
            if (openWindow[2] == 0 || openWindow[2] == 3) {
                showInfoElem[0].style.opacity = elemOpacity + '';
                showInfoElem[0].style.transform = 'translate(' + x1 + 'px, ' + y1 + 'px)'; // 'scale(' + elemScale + ')'
            } 
            showInfoElem[1].style.opacity = elemOpacity + '';
            showInfoElem[2].style.opacity = elemOpacity + '';
            showInfoElem[3].style.opacity = elemOpacity + '';        
            showInfoElem[1].style.transform = 'translate(' + x2 + 'px, ' + y2 + 'px)'; // 'scale(' + elemScale + ')'
            showInfoElem[2].style.transform = 'translate(' + x3 + 'px, ' + y3 + 'px)'; // 'scale(' + elemScale + ')'
            showInfoElem[3].style.transform = 'translate(' + x4 + 'px, ' + y4 + 'px)'; // 'scale(' + elemScale + ')'
            // Stop anim info elem
            if (x1 < -180) { // elemScale >= 1.6
                cancelAnimationFrame(showInfoElemIntrvl);
                showInfoElemIntrvl = false;
                showInfoElemGroup.style.opacity = '0';
                // showInfoElem[0].style.transform = ; //'scale(1)'
                // showInfoElem[1].style.transform = ; //'scale(1)'
                // showInfoElem[2].style.transform = ; //'scale(1)'
                // showInfoElem[3].style.transform = ; //'scale(1)'
            } k = 0;
        } //console.log('showInfoElemExpIntrvl');
    } rafAnimShowInfoExp();
}

// Stop char move func ********************************************************************
function stopCharMove() {  
    mesTimer = false;
    cancelAnimationFrame(dataChangeIntrvl); 
    cancelAnimationFrame(charMoveIntrvl);
    // Stop anim info stars
    if (showInfoElemIntrvl) cancelAnimationFrame(showInfoElemIntrvl);
    showInfoElemGroup.style.opacity = '0';
    // Stop char position
    r_low_eyelid.style.transform = "translate(0px, 0px)"; r_up_eyelid.style.transform = 'translate(0px, 0px)';
    l_low_eyelid.style.transform = 'translate(0px, 0px)'; l_up_eyelid.style.transform = 'translate(0px, 0px)';
    r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
    char.style.transform = 'rotate(0deg) translate(0px, 0px)'; head.style.transform = 'rotate(0deg)'; 
    r_arm.style.transform = 'rotate(0deg)'; f_r_arm.style.transform = 'rotate(0deg)'; r_palm.style.transform = 'rotate(0deg)';
    l_arm.style.transform = 'rotate(0deg)'; f_l_arm.style.transform = 'rotate(0deg)'; l_palm.style.transform = 'rotate(0deg)';
    r_leg.style.transform = 'rotate(0deg)'; r_f_leg.style.transform = 'rotate(0deg)'; r_foot.style.transform = 'rotate(0deg)';
    l_leg.style.transform = 'rotate(0deg)'; l_f_leg.style.transform = 'rotate(0deg)'; l_foot.style.transform = 'rotate(0deg)';
    // Mouthes
    if (openWindow[0] == 2) mouthTwo.forEach(function(item) {item.style.display = 'none'});
    else mouthTwo.style.display = 'none';  
    mouthsStart.style.display = 'block'; 
    // Location features
    if (openWindow[0] == 1 && openWindow[1] == 1) {
        l_arm.style.transform = 'rotate(55deg)'; f_l_arm.style.transform = 'rotate(55deg)';
    } else if (openWindow[0] == 1 && openWindow[1] == 2) {
        fryingPanChar.style.display = 'none'; fryingPan2.style.display = 'block';
        l_arm.style.transform = 'rotate(-7deg)'; f_l_arm.style.transform = 'rotate(-50deg)';
        meat.style.transform = 'translateY(0px) rotate(0deg)';
        f_r_arm2.style.transform = 'rotate(0deg)';
    } else if (openWindow[0] == 3 && openWindow[1] == 1) {
        hba.style.transform = 'rotate(0deg)'; 
    } // Message
}





// FACTORY JOB LOCATIONS ########################################################################################################################
// Location_0_0 Helper *************************************************************************************************************
const boxes = document.getElementById('boxes');
let posElem_0_0 = 0, posMove_0_0 = 0;

let movePos4_0_0 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    r_arm_rotNum = 15; r_leg_rotNum = -15; r_foot_rotNum = 15; l_leg_rotNum = 15;
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Движение ног и рук
            if (!posElem_0_0) {
                r_arm_rotNum -= 1 * speedK * k; 
                l_leg_rotNum -= 1 * speedK * k; f_l_leg_rotNum += 0 * speedK * k; l_foot_rotNum += 0.5 * speedK * k;
                if (r_arm_rotNum > -5) {
                    r_leg_rotNum += 1.57 * speedK * k; f_r_leg_rotNum -= 1 * speedK * k; r_foot_rotNum += 0.5 * speedK * k;
                } else { 
                    r_leg_rotNum += 0.5 * speedK * k; f_r_leg_rotNum += 1 * speedK * k; r_foot_rotNum -= 1 * speedK * k;
                    if (r_arm_rotNum <= -25) posElem_0_0 = 1;
                }
            } else if (posElem_0_0) {
                r_arm_rotNum += 1 * speedK * k; 
                r_leg_rotNum -= 1 * speedK * k; f_r_leg_rotNum += 0 * speedK * k; r_foot_rotNum += 0.275 * speedK * k;
                if (r_arm_rotNum <= -5) {
                    l_leg_rotNum += 1.5 * speedK * k; f_l_leg_rotNum -= 1 * speedK * k; l_foot_rotNum += 0.5 * speedK * k;
                } else {
                    l_leg_rotNum += 0.5 * speedK * k; f_l_leg_rotNum += 1 * speedK * k; l_foot_rotNum -= 1.45 * speedK * k;
                    if (r_arm_rotNum >= 15) { 
                        posElem_0_0 = 0;
                        r_arm_rotNum = 15;
                        r_leg_rotNum = -15; f_r_leg_rotNum = 0; r_foot_rotNum = 15;
                        l_leg_rotNum = 15; f_l_leg_rotNum = 0; l_foot_rotNum = 0;
                    }
                }
            } // Движение чара
            if (!posMove_0_0) {
                char_x -= 3 * speedK * k;
                if (char_x <= -1200) {
                    char_x = -1200; 
                    posMove_0_0 = 1;
                    boxes.style.display = 'none';
                } char.style.transform = 'translateX(' + char_x + 'px)';
            } else {
                char_x += 3 * speedK * k;
                if (char_x >= 1500) {
                    char_x = 1500;
                    posMove_0_0 = 0;
                    boxes.style.display = 'block';
                } char.style.transform = 'translateX(' + char_x + 'px) scale(-1, 1)';
            } // Перезапись свойств transform
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
            r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            // console.log('char_x ' + char_x);
        }
    } rafMovePos4Func();
}


// Location_0_1 *************************************************************************************************************************
const boxesGroup_0_1 = document.getElementById('boxes_0_1'),
check_box = document.getElementById('check_box_2'),
l_pistol = document.getElementById('l_pistol'), r_pistol = document.getElementById('r_pistol');
let boxX, posBox, posArm_0_1, moveArmFlag;
// char.classList.toggle("turn");
let movePos4_0_1 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;
    char.style.transform = 'scale(' + moveArmFlag + ', 1)';
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func);
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Движение коробок 
            boxX -= 3.58 * speedK * k;      
            if (posBox == 0 && boxX <= -208) {
                posBox = 1;
                check_box.style.display = 'block'; 
            } else if (posBox == 1 && boxX <= -643) {
                posBox = 0;
                boxX = 185;
                check_box.style.display = 'none'; 
            } boxesGroup_0_1.style.transform = 'translateX(' + boxX + 'px)'; 
            // Движения чара
            if (!posArm_0_1 && l_arm_rotNum > -57) {
                l_arm_rotNum -= 1 * speedK * k; f_l_arm_rotNum -= 1 * speedK * k; 
                if (l_arm_rotNum <= -57) {
                    l_arm_rotNum = -57; f_l_arm_rotNum = -57;
                    posArm_0_1 = true;
                } 
            } else if (posArm_0_1 && l_arm_rotNum < 0) {
                l_arm_rotNum += 1 * speedK * k; f_l_arm_rotNum += 1 * speedK * k; 
                if (l_arm_rotNum >= 0) {
                    l_arm_rotNum = 0; f_l_arm_rotNum = 0;
                    moveArmFlag *= -1;
                    posArm_0_1 = false;
                    char.style.transform = 'scale(' + moveArmFlag + ', 1)';
                    if (moveArmFlag < 0) {
                        l_pistol.style.display = 'block'; r_pistol.style.display = 'none'; 
                    } else if (moveArmFlag > 0) {
                        l_pistol.style.display = 'none'; r_pistol.style.display = 'block'; 
                    } 
                } 
            } l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4_0_1 ' + movePos4_0_1);
        }
    } rafMovePos4Func();
}


// Location_0_2 *************************************************************************************************************************
let posElem_0_2 = 0, posMove_0_2 = 0;

let movePos4_0_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    r_arm_rotNum = -25; r_leg_rotNum = 15; r_foot_rotNum = -15; l_leg_rotNum = -15;
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Движение ног и рук
            if (!posElem_0_2) {
                r_arm_rotNum += 1 * speedK * k; 
                l_leg_rotNum += 1 * speedK * k; f_l_leg_rotNum -= 0 * speedK * k; l_foot_rotNum -= 0.5 * speedK * k;
                if (r_arm_rotNum < -5) { 
                    r_leg_rotNum -= 1.57 * speedK * k; f_r_leg_rotNum += 1 * speedK * k; r_foot_rotNum -= 0.5 * speedK * k;
                    f_l_arm_rotNum -= 2; if (f_l_arm_rotNum < -40) f_l_arm_rotNum = -40;
                } else { 
                    r_leg_rotNum -= 0.5 * speedK * k; f_r_leg_rotNum -= 1 * speedK * k; r_foot_rotNum += 1 * speedK * k;
                    if (r_arm_rotNum >= 15) posElem_0_2 = 1;
                    f_l_arm_rotNum += 2; if (f_l_arm_rotNum > 0) f_l_arm_rotNum = 0;
                }
            } else if (posElem_0_2) {
                r_arm_rotNum -= 1 * speedK * k; 
                r_leg_rotNum += 1 * speedK * k; f_r_leg_rotNum += 0 * speedK * k; r_foot_rotNum -= 0.275 * speedK * k;
                if (r_arm_rotNum > -5) { 
                    l_leg_rotNum -= 1.5 * speedK * k; f_l_leg_rotNum += 1 * speedK * k; l_foot_rotNum -= 0.5 * speedK * k;
                    f_l_arm_rotNum -= 2; if (f_l_arm_rotNum < -40) f_l_arm_rotNum = -40;
                } else { 
                    l_leg_rotNum -= 0.5 * speedK * k; f_l_leg_rotNum -= 1 * speedK * k; l_foot_rotNum += 1.45 * speedK * k;
                    f_l_arm_rotNum += 2; if (f_l_arm_rotNum > 0) f_l_arm_rotNum = 0;
                    if (r_arm_rotNum <= -25) { 
                        posElem_0_2 = 0;
                        r_arm_rotNum = -25;
                        r_leg_rotNum = 15; f_r_leg_rotNum = 0; r_foot_rotNum = -15;
                        l_leg_rotNum = -15; f_l_leg_rotNum = 0; l_foot_rotNum = 0;
                    }
                }
            } // Движение чара
            if (!posMove_0_2) {
                char_x += 3 * speedK * k;
                if (char_x >= 400) {
                    char_x = 400; 
                    posMove_0_2 = 1;
                } char.style.transform = 'translateX(' + char_x + 'px)';
            } else {
                char_x -= 3 * speedK * k;
                if (char_x <= -450) {
                    char_x = -450;
                    posMove_0_2 = 0;
                } char.style.transform = 'translateX(' + char_x + 'px) scale(-1, 1)';
            } // Перезапись свойств transform
            f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
            r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
}


// Location_0_3 *************************************************************************************************************************
let posJob = 1;

let movePos1_0_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, count = 0;    
    //f_l_arm_rotNum = 16; f_r_arm_rotNum = 0;
    posChar = 1;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } if (posJob == 1) {
                if (f_l_arm_rotNum > 0) f_l_arm_rotNum -= 1 * k;
                if (f_r_arm_rotNum < 16) f_r_arm_rotNum += 1 * k;
                else posJob = 2;
            } else if (posJob == 2) {
                if (f_l_arm_rotNum < 16) f_l_arm_rotNum += 1 * k;
                if (f_r_arm_rotNum > 0) f_r_arm_rotNum -= 1 * k;
                else posJob = 1;
            } // Change styles char elements 
            f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            k = 0;
            //console.log('movePos1Func');
        }
    } rafMovePos1Func();
} 
let movePos2_0_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 2;
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1; // Увеличение счетчика остановки действий по кликам
            // Печатание на компе
            if (posJob == 1) {
                if (f_l_arm_rotNum > 16) f_l_arm_rotNum -= 1 * k;
                if (f_r_arm_rotNum < 25) f_r_arm_rotNum += 1 * k;
                else posJob = 2;
            } else if (posJob == 2) {
                if (f_l_arm_rotNum < 32) f_l_arm_rotNum += 1 * k;
                if (f_r_arm_rotNum > 10) f_r_arm_rotNum -= 1 * k;
                else posJob = 1;
            } f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            // Поворот чара
            char_rotNum -= 1 * k; head_rotNum += 0.5 * k;
            if (char_rotNum <= -20) {
                cancelAnimationFrame(charMoveIntrvl);
                if (countMoveChar > 19) movePos4Func(); // Остановка действий по кликам и переход к спокойным действиям            
                else movePos3Func(); // Завершения перехода к активным действиям
            } char.style.transform = 'rotate(' + char_rotNum + 'deg)'; head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
}
let movePos3_0_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0; 
    posChar = 3;
    mouthsStart.style.display = 'none'; mouthTwo.style.display = 'block'; 
    function rafMovePos3Func() { 
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1; // Увеличение счетчика остановки действий по кликам
            // Печатание на компе
            if (posJob == 1) {
                if (f_l_arm_rotNum > 16) f_l_arm_rotNum -= 2 * k;
                if (f_r_arm_rotNum < 25) f_r_arm_rotNum += 2 * k;
                else posJob = 2;
            } else if (posJob == 2) {
                if (f_l_arm_rotNum < 32) f_l_arm_rotNum += 2 * k;
                if (f_r_arm_rotNum > 10) f_r_arm_rotNum -= 2 * k;
                else {
                    posJob = 1;
                    if (countMoveChar >= 26) {
                        cancelAnimationFrame(charMoveIntrvl);
                        movePos4Func(); // Остановка действий по кликам и переход к спокойным действиям            
                    }
                }
            } f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            k = 0;
            //console.log('movePos3Func');
        }
    } rafMovePos3Func();
}
let movePos4_0_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    mouthsStart.style.display = 'block'; mouthTwo.style.display = 'none'; 
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Печатание на компе
            if (posJob == 1) {
                if (f_l_arm_rotNum > 16) f_l_arm_rotNum -= 1 * k;
                if (f_r_arm_rotNum < 25) f_r_arm_rotNum += 1 * k;
                else posJob = 2;
            } else if (posJob == 2) {
                if (f_l_arm_rotNum < 32) f_l_arm_rotNum += 1 * k;
                if (f_r_arm_rotNum > 10) f_r_arm_rotNum -= 1 * k;
                else posJob = 1;
            } f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            // Поворот чара
            char_rotNum += 1 * k; head_rotNum -= 0.5 * k;
            if (char_rotNum >= 0) {
                cancelAnimationFrame(charMoveIntrvl);
                movePos1Func(); // Завершения перехода к спокойным действиям           
            } char.style.transform = 'rotate(' + char_rotNum + 'deg)'; head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
}


// Location_0_4 *************************************************************************************************************************
let eyesCount_0_4 = 0, eyesPos_0_4 = 0, eyesTime_0_4 = 60, posMove_0_4 = 0, countTalk_0_4 = 0, posCount_0_4 = 0;

let movePos1_0_4 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    posChar = 4;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } eyesCount_0_4 += 1;
            if (eyesCount_0_4 >= eyesTime_0_4) {
                eyesCount_0_4 = 0;
                eyesPos_0_4 = Math.floor(Math.random() * 3); 
                eyesTime_0_4 = Math.floor(Math.random() * (150 - 30)) + 30;
                // Смещение зрачков чара
                if (eyesPos_0_4 == 0) {
                    r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
                } else if (eyesPos_0_4 == 1) {
                    r_pupil.style.transform = "translate(-1.7px, 0px)"; l_pupil.style.transform = "translate(-1.7px, 0px)";
                } else if (eyesPos_0_4 == 2) {
                    r_pupil.style.transform = "translate(1.1px, 0px)"; l_pupil.style.transform = "translate(1.1px, 0px)";
                }
            } // Анимация разговора
            talkFunc_0_4();
            k = 0; 
            //console.log('movePos2Func');
        }
    } rafMovePos1Func();
} 
let movePos2_0_4 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    posChar = 2;
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Cчетчик действий по кликам
            countMoveChar += 1; 
            if (countMoveChar > 27) {
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func(); 
            } // Движения указкой
            if (posMove_0_4 == 0) {
                l_arm_rotNum += 0.25 * k; f_l_arm_rotNum += 0.5 * k; l_palm_rotNum += 1 * k;
                if (l_arm_rotNum >= 7.5) {
                    l_arm_rotNum = 7.5; f_l_arm_rotNum = 15; l_palm_rotNum = 30;
                    posMove_0_4 = 1;
                    r_pupil.style.transform = "translate(-3px, 0.6px)"; l_pupil.style.transform = "translate(-3px, 0.6px)";
                }
            } else if (posMove_0_4 == 1) { 
                posCount_0_4 += 1;
                if (posCount_0_4 >= 60) {
                    posCount_0_4 = 0; posMove_0_4 = 2;
                    r_pupil.style.transform = "translate(-3px, -1.8px)"; l_pupil.style.transform = "translate(-3px, -1.8px)";
                }
            } else if (posMove_0_4 == 2) {
                l_arm_rotNum += 0.5 * k; f_l_arm_rotNum += 0.5 * k; l_palm_rotNum -= 0.75 * k;
                if (l_arm_rotNum >= 40) {
                    posMove_0_4 = 3;
                    l_arm_rotNum = 40; f_l_arm_rotNum = 47.5; l_palm_rotNum = -17.75;
                } 
            } else if (posMove_0_4 == 3) {
                posCount_0_4 += 1;
                if (posCount_0_4 >= 60) {
                    posCount_0_4 = 0; posMove_0_4 = 4;
                    r_pupil.style.transform = "translate(-4.2px, -1.8px)"; l_pupil.style.transform = "translate(-4.2px, -1.8px)";
                }
            } else if (posMove_0_4 == 4) {
                l_arm_rotNum += 0.25 * k; f_l_arm_rotNum -= 0.5 * k; l_palm_rotNum -= 0.5 * k;
                if (l_arm_rotNum >= 55) {
                    posMove_0_4 = 5;
                    l_arm_rotNum = 55; f_l_arm_rotNum = 17.5; l_palm_rotNum = -47.75;
                }
            } else if (posMove_0_4 == 5) {
                posCount_0_4 += 1;
                if (posCount_0_4 >= 60) {
                    posCount_0_4 = 0; posMove_0_4 = 6;
                    r_pupil.style.transform = "translate(-4.2px, 0.6px)"; l_pupil.style.transform = "translate(-4.2px, 0.6px)";
                }
            } else if (posMove_0_4 == 6) {
                l_arm_rotNum -= 0.5 * k; 
                if (l_arm_rotNum <= 30) {
                    posMove_0_4 = 7;
                    l_arm_rotNum = 30; 
                }
            } else if (posMove_0_4 == 7) {
                posCount_0_4 += 1;
                if (posCount_0_4 >= 60) {
                    posCount_0_4 = 0; posMove_0_4 = 8;
                    r_pupil.style.transform = "translate(-3px, 0.6px)"; l_pupil.style.transform = "translate(-3px, 0.6px)";
                }
            } else if (posMove_0_4 == 8) {
                l_arm_rotNum -= 0.5 * k; f_l_arm_rotNum -= 0.056 * k; l_palm_rotNum += 1.73 * k;
                if (l_arm_rotNum <= 7.5) {
                    posMove_0_4 = 1;
                    l_arm_rotNum = 7.5; f_l_arm_rotNum = 15; l_palm_rotNum = 30;
                }
            } // Перезапись свойств
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            l_palm.style.transform = 'rotate(' + l_palm_rotNum + 'deg)';
            // Анимация разговора
            talkFunc_0_4();
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
} 
function movePos4_0_4() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Back l_arm
            if (l_arm_rotNum > 0) {
                l_arm_rotNum -= 1 * k; if (l_arm_rotNum < 0) l_arm_rotNum = 0;
            } else {
                l_arm_rotNum += 1 * k; if (l_arm_rotNum > 0) l_arm_rotNum = 0;
            } // Back f_l_arm
            if (f_l_arm_rotNum > 0) {
                f_l_arm_rotNum -= 1 * k; if (f_l_arm_rotNum < 0) f_l_arm_rotNum = 0;
            } else {
                f_l_arm_rotNum += 1 * k; if (f_l_arm_rotNum > 0) f_l_arm_rotNum = 0;
            } // Back l_palm
            if (l_palm_rotNum > 0) {
                l_palm_rotNum -= 1 * k; if (l_palm_rotNum < 0) l_palm_rotNum = 0;
            } else {
                l_palm_rotNum += 1 * k; if (l_palm_rotNum > 0) l_palm_rotNum = 0;
            } // Back all arm
            if (l_arm_rotNum == 0 && f_l_arm_rotNum == 0 && l_palm_rotNum == 0) {
                posMove_0_4 = 0;
                cancelAnimationFrame(charMoveIntrvl);
                movePos1Func();
            } // Перезапись свойств
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
                l_palm.style.transform = 'rotate(' + l_palm_rotNum + 'deg)';
            // Анимация разговора
            talkFunc_0_4();
            //console.log('movePos2Func');
            k = 0;
        }
    } rafMovePos4Func();
}
function talkFunc_0_4() {
    countTalk_0_4 += 1;
    if (countTalk_0_4 >= 20) {
        countTalk_0_4 = 0;
        if (mouthsStart.style.display == 'block') {
            mouthsStart.style.display = 'none'; mouthTwo.style.display = 'block';
        } else {
            mouthsStart.style.display = 'block'; mouthTwo.style.display = 'none';
        }
    }
}




// CAFE JOB LOCATIONS #####################################################################################################################
// Location_1_0 ***************************************************************************************************************************
const foodTray = [document.getElementById('food1'),document.getElementById('food2'),document.getElementById('food3'),document.getElementById('food4')];
foodTray[0].style.display = 'block';
let foodNum = 0, posElem_1_0 = 0, posMove_1_0 = 0;

let movePos4_1_0 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    r_arm_rotNum = 15; r_leg_rotNum = -15; r_foot_rotNum = 15; l_leg_rotNum = 15;
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Движение ног и рук
            if (!posElem_1_0) {
                r_arm_rotNum -= 1 * speedK * k; 
                l_leg_rotNum -= 1 * speedK * k; f_l_leg_rotNum += 0 * speedK * k; l_foot_rotNum += 0.5 * speedK * k;
                if (r_arm_rotNum > -5) {
                    r_leg_rotNum += 1.57 * speedK * k; f_r_leg_rotNum -= 1 * speedK * k; r_foot_rotNum += 0.5 * speedK * k;
                } else { 
                    r_leg_rotNum += 0.5 * speedK * k; f_r_leg_rotNum += 1 * speedK * k; r_foot_rotNum -= 1 * speedK * k;
                    if (r_arm_rotNum <= -25) posElem_1_0 = 1;
                }
            } else if (posElem_1_0) {
                r_arm_rotNum += 1 * speedK * k; 
                r_leg_rotNum -= 1 * speedK * k; f_r_leg_rotNum += 0 * speedK * k; r_foot_rotNum += 0.275 * speedK * k;
                if (r_arm_rotNum <= -5) {
                    l_leg_rotNum += 1.5 * speedK * k; f_l_leg_rotNum -= 1 * speedK * k; l_foot_rotNum += 0.5 * speedK * k;
                } else {
                    l_leg_rotNum += 0.5 * speedK * k; f_l_leg_rotNum += 1 * speedK * k; l_foot_rotNum -= 1.45 * speedK * k;
                    if (r_arm_rotNum >= 15) {
                        posElem_1_0 = 0;
                        r_arm_rotNum = 15;
                        r_leg_rotNum = -15; f_r_leg_rotNum = 0; r_foot_rotNum = 15;
                        l_leg_rotNum = 15; f_l_leg_rotNum = 0; l_foot_rotNum = 0;
                    }
                }
            } // Движение чара
            if (!posMove_1_0) {
                char_x -= 3 * speedK * k;
                if (char_x <= -1150) {
                    char_x = -1150; 
                    posMove_1_0 = 1;
                    foodTray[foodNum].style.display = 'none';
                    foodNum += 1; if (foodNum > 3) foodNum = 0;
                } char.style.transform = 'translateX(' + char_x + 'px)';
            } else {
                char_x += 3 * speedK * k;
                if (char_x >= 1150) {
                    char_x = 1150;
                    posMove_1_0 = 0;
                    foodTray[foodNum].style.display = 'block';                
                } char.style.transform = 'translateX(' + char_x + 'px) scale(-1, 1)';
            } // Перезапись свойств transform
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; 
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
            r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
}


// Location_1_1 ***************************************************************************************************************************
// Girls elements
const arm_girl = [document.getElementById('arm_girl_1'),document.getElementById('arm_girl_2')],
f_arm_girl = [document.getElementById('f_arm_girl_1'),document.getElementById('f_arm_girl_2')],
glass_girl = [document.getElementById('glass_1-girl'),document.getElementById('glass_2-girl')],
cofee_girl = [document.getElementById('cofee_1-girl'),document.getElementById('cofee_2-girl')],
foam_girl = [document.getElementById('foam_1-girl'),document.getElementById('foam_2-girl')],
// Glasses in coffee-machine
glass_machine = [document.getElementById('glass_1-machine'),document.getElementById('glass_2-machine')],
cofee_machine = [document.getElementById('cofee_1-machine'),document.getElementById('cofee_2-machine')],
foam_machine = [document.getElementById('foam_1-machine'),document.getElementById('foam_2-machine')],
// Char elements
glass_char = document.getElementById('glass-char'), cofee_char = document.getElementById('cofee-char'), 
    foam_char = document.getElementById('foam-char'); 
// Tr.-or. girls elements
arm_girl[0].style.transformOrigin = "759.19px 703.15px"; f_arm_girl[0].style.transformOrigin = "807.32px 764.61px";
    glass_girl[0].style.transformOrigin = "787.45px 662.73px"; 
arm_girl[1].style.transformOrigin = "597.19px 601.18px"; f_arm_girl[1].style.transformOrigin = "606.82px 678.63px";
    glass_girl[1].style.transformOrigin = "601.82px 571.45px";
// Start position elements
cofee_machine[1].style.fill = '#F4F8F9'; foam_machine[1].style.display = 'none';
// Girls elements rotate values
let arm_girl_rotNum = [0, 0], f_arm_girl_rotNum = [0, 0], glass_girl_rotNum = [0, 0], 
// Cofee number
cofeeNum = 0;

let movePos4_1_1 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;
        glass_machine[cofeeNum].style.display = 'none';
        cofee_girl[cofeeNum].style.fill = '#F4F8F9'; foam_girl[cofeeNum].style.display = 'none';
        l_arm_rotNum = 0; f_l_arm_rotNum = 0;
        l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)'; 
        head.style.transform = 'scale(1, 1)';
        char.style.transform = 'translateX(' + char_x + 'px) scale(-1, 1)';
        glass_char.style.display = 'block'; cofee_char.style.fill = '#C9B38F'; foam_char.style.display = 'block';
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Move elements girl
            if (cofeeNum == 0) { 
                arm_girl_rotNum[cofeeNum] -= 0.705 * speedK * k;
                f_arm_girl_rotNum[cofeeNum] += 0.621 * speedK * k;
                glass_girl_rotNum[cofeeNum] += 0.147 * speedK * k;
            } else {
                arm_girl_rotNum[cofeeNum] -= 0.842 * speedK * k;
                f_arm_girl_rotNum[cofeeNum] += 1.684 * speedK * k;
                glass_girl_rotNum[cofeeNum] -= 0.758 * speedK * k;
            } 
            arm_girl[cofeeNum].style.transform = 'rotate(' + arm_girl_rotNum[cofeeNum] + 'deg)';
            f_arm_girl[cofeeNum].style.transform = 'rotate(' + f_arm_girl_rotNum[cofeeNum] + 'deg)';
            glass_girl[cofeeNum].style.transform = 'rotate(' + glass_girl_rotNum[cofeeNum] + 'deg)';
            // Move elements char
            f_l_arm_rotNum += 0.316 * speedK * k; l_palm_rotNum -= 0.284 * speedK * k; 
            char_x -= 2 * speedK * k;
            if (char_x >= -95) r_arm_rotNum -= 0.5 * speedK * k;
            else r_arm_rotNum += 0.5 * speedK * k;
            if (char_x <= -190) {
                char_x = -190;
                if (cofeeNum == 0) { 
                    arm_girl_rotNum[cofeeNum] = -67; f_arm_girl_rotNum[cofeeNum] = 59; glass_girl_rotNum[cofeeNum] = 14;
                } else {
                    arm_girl_rotNum[cofeeNum] = -80; f_arm_girl_rotNum[cofeeNum] = 160; glass_girl_rotNum[cofeeNum] = -72;
                } r_arm_rotNum = 0;
                f_l_arm_rotNum = 30; l_palm_rotNum = -27;
                cancelAnimationFrame(charMoveIntrvl);
                movePos2Func();
            } 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)';
            f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)'; l_palm.style.transform = 'rotate(' + l_palm_rotNum + 'deg)';
            char.style.transform = 'translateX(' + char_x + 'px) scale(-1, 1)';
            k = 0;
            //console.log('movePos1Func');
        }
    } rafMovePos1Func();
} 
let movePos2_1_1 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    cofee_char.style.fill = '#F4F8F9'; foam_char.style.display = 'none';
    cofee_girl[cofeeNum].style.fill = '#C9B38F'; foam_girl[cofeeNum].style.display = 'block';
    cofee_machine[Math.abs(cofeeNum - 1)].style.fill = '#C9B38F'; foam_machine[Math.abs(cofeeNum - 1)].style.display = 'block';
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } if (char_x < 0) {
                // Move elements girl
                if (cofeeNum == 0) { 
                    arm_girl_rotNum[cofeeNum] += 0.705 * speedK * k;
                    f_arm_girl_rotNum[cofeeNum] -= 0.621 * speedK * k;
                    glass_girl_rotNum[cofeeNum] -= 0.147 * speedK * k;
                } else {
                    arm_girl_rotNum[cofeeNum] += 0.842 * speedK * k;
                    f_arm_girl_rotNum[cofeeNum] -= 1.684 * speedK * k;
                    glass_girl_rotNum[cofeeNum] += 0.758 * speedK * k;
                } 
                arm_girl[cofeeNum].style.transform = 'rotate(' + arm_girl_rotNum[cofeeNum] + 'deg)';
                f_arm_girl[cofeeNum].style.transform = 'rotate(' + f_arm_girl_rotNum[cofeeNum] + 'deg)';
                glass_girl[cofeeNum].style.transform = 'rotate(' + glass_girl_rotNum[cofeeNum] + 'deg)';
                // Move elements char
                f_l_arm_rotNum -= 0.316 * speedK * k; l_palm_rotNum += 0.284 * speedK * k; 
                char_x += 2 * speedK * k;
                if (char_x >= -95) r_arm_rotNum -= 0.5 * speedK * k;
                else r_arm_rotNum += 0.5 * speedK * k;
            } else if (char_x >= 0) {
                char_x = 0;
                if (cofeeNum == 0) { 
                    arm_girl_rotNum[cofeeNum] = 0; f_arm_girl_rotNum[cofeeNum] = 0; glass_girl_rotNum[cofeeNum] = 0;
                } else {
                    arm_girl_rotNum[cofeeNum] = 0; f_arm_girl_rotNum[cofeeNum] = 0; glass_girl_rotNum[cofeeNum] = 0;
                } r_arm_rotNum = 0;
                f_l_arm_rotNum = 0; l_palm_rotNum = 0;
                cancelAnimationFrame(charMoveIntrvl);
                glass_char.style.display = 'none';
                glass_machine[cofeeNum].style.display = 'block';
                cofee_machine[cofeeNum].style.fill = '#F4F8F9'; foam_machine[cofeeNum].style.display = 'none';
                cofeeNum = Math.abs(cofeeNum - 1);
                baristaMove1();
            } 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)';
            f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)'; l_palm.style.transform = 'rotate(' + l_palm_rotNum + 'deg)';
            char.style.transform = 'translateX(' + char_x + 'px)';
            k = 0;
            //console.log('movePos1Func');
        }
    } rafMovePos2Func();
}
function baristaMove1() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, count = 0, posMove = 0; 
    r_pupil.style.transform = "translate(-1px, 2px)"; l_pupil.style.transform = "translate(-1px, 2px)";
    function rafMovePos3Func() { 
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Move elements char
            if (!posMove) {
                l_arm_rotNum += 1.2 * speedK * k; f_l_arm_rotNum += 0.9 * speedK * k; 
                if (l_arm_rotNum > 60) {
                    l_arm_rotNum = 60;
                    f_l_arm_rotNum = 45;
                    head.style.transform = 'scale(-1, 1)';
                    posMove = 1;
                }
            } else {
                count += 1 * speedK * k;
                if (count >= 120) {
                    cancelAnimationFrame(charMoveIntrvl);
                    baristaMove2();
                }
            } l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos3Func');
        }
    } rafMovePos3Func();
} 
function baristaMove2() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0; 
    head.style.transform = 'scale(1, 1)';
    function rafMovePos3Func() { 
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Move elements char
            l_arm_rotNum -= 1.2 * speedK * k; f_l_arm_rotNum -= 1 * speedK * k; 
            if (l_arm_rotNum < 0) {
                cancelAnimationFrame(charMoveIntrvl);
                movePos4Func();
            } l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos3Func');
        }
    } rafMovePos3Func();
} 


// Location_1_2 ***************************************************************************************************************************
// Правая рука2, сковородка и нож
const r_arm2 = document.getElementById('r_arm2'), f_r_arm2 = document.getElementById('f_r_arm2'),
fryingPanChar = document.getElementById('frying-pan'), fryingPan2 = document.getElementById('frying-pan2'),
meat = document.getElementById('meat');
// Данные поворота и высоты мяса на сковороде
let meatRotNum = 0, meetY = 0, count3 = 0;

let movePos1_1_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, count = 0, posJob = 1;    
    r_pupil.style.transform = "translate(-1px, 2px)"; l_pupil.style.transform = "translate(-1px, 2px)";
    r_arm.style.display = 'none'; r_arm2.style.display = 'block'; 
    posChar = 1;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } if (posJob == 1) {
                f_r_arm_rotNum += 1 * speedK * k;
                if (f_r_arm_rotNum >= 15) {
                    f_r_arm_rotNum = 15;
                    posJob = 2;
                }
            } else if (posJob == 2) {
                f_r_arm_rotNum -= 1 * speedK * k;
                if (f_r_arm_rotNum <= 0) {
                    f_r_arm_rotNum = 0;
                    posJob = 1;
                    count += 1;
                }
            } f_r_arm2.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            // Завершение резки овощей
            if (count >= 12) { 
                cancelAnimationFrame(charMoveIntrvl);
                movePos2Func();
            } k = 0; 
            //console.log('movePos1Func');
        }
    } rafMovePos1Func();
} 
let movePos2_1_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, posJob = 1;    
    r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
    l_arm_rotNum = -5; f_l_arm_rotNum = -45; 
    r_arm2.style.display = 'none'; r_arm.style.display = 'block';
    posChar = 2;
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Движение ног и рук
            if (posJob == 1) {
                r_arm_rotNum += 1 * speedK * k; 
                l_arm_rotNum -= 1 * speedK * k; 
                r_leg_rotNum -= 1 * speedK * k; f_r_leg_rotNum -= 1 * speedK * k; r_foot_rotNum -= 0 * speedK * k;
                l_leg_rotNum += 1 * speedK * k; f_l_leg_rotNum -= 0 * speedK * k; l_foot_rotNum += 0 * speedK * k;
                if (r_leg_rotNum <= -15) posJob = 2;
            } else if (posJob == 2) {
                r_arm_rotNum -= 0.75 * speedK * k; 
                l_arm_rotNum += 0.75 * speedK * k;
                r_leg_rotNum += 1.1 * speedK * k; f_r_leg_rotNum += 0.1 * speedK * k; r_foot_rotNum -= 0 * speedK * k;
                l_leg_rotNum -= 1 * speedK * k; f_l_leg_rotNum -= 0.2 * speedK * k; l_foot_rotNum += 0.5 * speedK * k;
                if (r_leg_rotNum >= 30) posJob = 3;
            } else if (posJob == 3) {
                r_arm_rotNum += 0.57 * speedK * k; 
                l_arm_rotNum -= 0.6 * speedK * k; f_l_arm_rotNum += 1.8;
                r_leg_rotNum -= 1.05 * speedK * k; f_r_leg_rotNum += 0.4 * speedK * k; r_foot_rotNum -= 0 * speedK * k;
                l_leg_rotNum += 0.9 * speedK * k; f_l_leg_rotNum += 0.28 * speedK * k; l_foot_rotNum -= 0.7 * speedK * k;
                if (r_leg_rotNum <= 0) {}
            } 
            // Движение чара
            char_x += 2.823 * speedK * k; char_y -= 0.536 * speedK * k;
            if (char_x >= 237) {
                char_x = 237; char_y = -45;
                cancelAnimationFrame(charMoveIntrvl);
                r_arm_rotNum = 0; f_r_arm_rotNum = 0;
                l_arm_rotNum = 0; f_l_arm_rotNum = 0;
                r_leg_rotNum = 0; f_r_leg_rotNum = 0; r_foot_rotNum = 0;
                l_leg_rotNum = 0; f_l_leg_rotNum = 0; l_foot_rotNum = 0;
                fryingPan2.style.display = 'none'; fryingPanChar.style.display = 'block';
                movePos3Func();
            } 
            char.style.transform = 'translate(' + char_x + 'px, ' + char_y + 'px) scale(-1, 1)';
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
            r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
}
let movePos3_1_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, posJob = 1; 
    r_pupil.style.transform = "translate(-1px, 2px)"; l_pupil.style.transform = "translate(-1px, 2px)";
    posChar = 3;
    function rafMovePos3Func() { 
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } if (posJob == 1) {
                f_l_arm_rotNum += 1 * speedK * k;
                if (f_l_arm_rotNum >= 15) {
                    f_l_arm_rotNum = 15;
                    posJob = 2;
                } f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            } else if (posJob == 2) {
                meatRotNum += 6 * speedK * k;
                meetY -= 2 * speedK * k;
                if (meatRotNum >= 180) {
                    meatRotNum = 180;
                    posJob = 3;
                } meat.style.transform = 'translateY(' + meetY + 'px) rotate(' + meatRotNum + 'deg)';
            } else if (posJob == 3) {
                meatRotNum += 6 * speedK * k;
                meetY += 2 * speedK * k;
                if (meatRotNum >= 360) {
                    meatRotNum = 0;
                    meetY = 0;
                    posJob = 4;
                } meat.style.transform = 'translateY(' + meetY + 'px) rotate(' + meatRotNum + 'deg)';
            } else if (posJob == 4) {
                f_l_arm_rotNum -= 1 * speedK * k;
                if (f_l_arm_rotNum <= 0) {
                    f_l_arm_rotNum = 0;
                    posJob = 1;
                    count3 += 1;
                    if (count3 > 3) {
                        count3 = 0;
                        cancelAnimationFrame(charMoveIntrvl);
                        movePos4Func();
                    }
                } f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            } k = 0; 
            //console.log('movePos3Func');
        }
    } rafMovePos3Func();
} 
let movePos4_1_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, posJob = 1;    
    r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
    l_arm_rotNum = -5; f_l_arm_rotNum = -45;
    fryingPan2.style.display = 'block'; fryingPanChar.style.display = 'none';
    posChar = 4;
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Движение ног и рук
            if (posJob == 1) {
                r_arm_rotNum += 1 * speedK * k; 
                l_arm_rotNum -= 1 * speedK * k; 
                r_leg_rotNum -= 1 * speedK * k; f_r_leg_rotNum -= 1 * speedK * k; r_foot_rotNum -= 0 * speedK * k;
                l_leg_rotNum += 1 * speedK * k; f_l_leg_rotNum -= 0 * speedK * k; l_foot_rotNum += 0 * speedK * k;
                if (r_leg_rotNum <= -15) posJob = 2;
            } else if (posJob == 2) {
                r_arm_rotNum -= 0.75 * speedK * k; 
                l_arm_rotNum += 0.75 * speedK * k;
                r_leg_rotNum += 1.1 * speedK * k; f_r_leg_rotNum += 0.1 * speedK * k; r_foot_rotNum -= 0 * speedK * k;
                l_leg_rotNum -= 1 * speedK * k; f_l_leg_rotNum -= 0.2 * speedK * k; l_foot_rotNum += 0.5 * speedK * k;
                if (r_leg_rotNum >= 30) posJob = 3;
            } else if (posJob == 3) {
                //l_arm.style.transform = 'rotate(-7deg)'; f_l_arm.style.transform = 'rotate(-50deg)';
                r_arm_rotNum += 1.75 * speedK * k; 
                l_arm_rotNum -= 0.67 * speedK * k; f_l_arm_rotNum -= 0.22;
                r_leg_rotNum -= 1.05 * speedK * k; f_r_leg_rotNum += 0.4 * speedK * k; r_foot_rotNum -= 0 * speedK * k;
                l_leg_rotNum += 0.9 * speedK * k; f_l_leg_rotNum += 0.28 * speedK * k; l_foot_rotNum -= 0.7 * speedK * k;
                if (r_leg_rotNum <= 0) {}
            } // Движение чара
            char_x -= 2.823 * speedK * k; char_y += 0.536 * speedK * k;
            if (char_x <= 0) {
                char_x = 0; char_y = 0;
                cancelAnimationFrame(charMoveIntrvl);
                r_arm_rotNum = 0; f_r_arm_rotNum = 0;
                l_arm_rotNum = -7; f_l_arm_rotNum = -50;
                r_leg_rotNum = 0; f_r_leg_rotNum = 0; r_foot_rotNum = 0;
                l_leg_rotNum = 0; f_l_leg_rotNum = 0; l_foot_rotNum = 0;
                movePos1Func();
            } // Перезапись свойсв transform 
            char.style.transform = 'translate(' + char_x + 'px, ' + char_y + 'px)';
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
            r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
}


// Location_1_3 ***************************************************************************************************************************
let movePos1_1_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, count = 0;    
    //f_l_arm_rotNum = 16; f_r_arm_rotNum = 0;
    posChar = 1;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } if (posJob == 1) {
                if (f_l_arm_rotNum > 0) f_l_arm_rotNum -= 1 * k;
                if (f_r_arm_rotNum < 16) f_r_arm_rotNum += 1 * k;
                else posJob = 2;
            } else if (posJob == 2) {
                if (f_l_arm_rotNum < 16) f_l_arm_rotNum += 1 * k;
                if (f_r_arm_rotNum > 0) f_r_arm_rotNum -= 1 * k;
                else posJob = 1;
            } // Change styles char elements 
            f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            k = 0;
            //console.log('movePos1Func');
        }
    } rafMovePos1Func();
} 
let movePos2_1_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 2;
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } // Увеличение счетчика остановки действий по кликам 
            countMoveChar += 1;
            // Печатание на компе
            if (posJob == 1) {
                if (f_l_arm_rotNum > 16) f_l_arm_rotNum -= 1 * k;
                if (f_r_arm_rotNum < 25) f_r_arm_rotNum += 1 * k;
                else posJob = 2;
            } else if (posJob == 2) {
                if (f_l_arm_rotNum < 32) f_l_arm_rotNum += 1 * k;
                if (f_r_arm_rotNum > 10) f_r_arm_rotNum -= 1 * k;
                else posJob = 1;
            } f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            // Поворот чара
            char_rotNum -= 1 * k; head_rotNum += 0.5 * k;
            if (char_rotNum <= -20) {
                cancelAnimationFrame(charMoveIntrvl);
                if (countMoveChar > 19) movePos4Func(); // Остановка действий по кликам и переход к спокойным действиям
                else movePos3Func(); // Завершения перехода к активным действиям
            } char.style.transform = 'rotate(' + char_rotNum + 'deg)'; head.style.transform = 'rotate(' + head_rotNum + 'deg)';
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
}
let movePos3_1_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0; 
    posChar = 3;
    mouthsStart.style.display = 'none'; mouthTwo.style.display = 'block'; 
    function rafMovePos3Func() { 
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1; // Увеличение счетчика остановки действий по кликам
            // Печатание на компе
            if (posJob == 1) {
                if (f_l_arm_rotNum > 16) f_l_arm_rotNum -= 2 * k;
                if (f_r_arm_rotNum < 25) f_r_arm_rotNum += 2 * k;
                else posJob = 2;
            } else if (posJob == 2) {
                if (f_l_arm_rotNum < 32) f_l_arm_rotNum += 2 * k;
                if (f_r_arm_rotNum > 10) f_r_arm_rotNum -= 2 * k;
                else {
                    posJob = 1;
                    if (countMoveChar >= 26) {
                        cancelAnimationFrame(charMoveIntrvl);
                        movePos4Func(); // Остановка действий по кликам и переход к спокойным действиям            
                    }
                }
            } f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            k = 0;
            //console.log('movePos3Func');
        }
    } rafMovePos3Func();
} 
let movePos4_1_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    mouthsStart.style.display = 'block'; mouthTwo.style.display = 'none'; 
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } // Печатание на компе
            if (posJob == 1) {
                if (f_l_arm_rotNum > 16) f_l_arm_rotNum -= 1 * k;
                if (f_r_arm_rotNum < 25) f_r_arm_rotNum += 1 * k;
                else posJob = 2;
            } else if (posJob == 2) {
                if (f_l_arm_rotNum < 32) f_l_arm_rotNum += 1 * k;
                if (f_r_arm_rotNum > 10) f_r_arm_rotNum -= 1 * k;
                else posJob = 1;
            } f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            // Поворот чара
            char_rotNum += 1 * k; head_rotNum -= 0.5 * k;
            if (char_rotNum >= 0) {
                cancelAnimationFrame(charMoveIntrvl);
                movePos1Func(); // Завершения перехода к спокойным действиям           
            } char.style.transform = 'rotate(' + char_rotNum + 'deg)'; head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
}


// Location_1_4 ****************************************************************************************************************************
let eyesCount_1_4 = 0, eyesPos_1_4, eyesTime_1_4 = 60, posMove_1_4 = 0, countTalk_1_4 = 0, posCount_1_4 = 0;

let movePos1_1_4 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    posChar = 4;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } eyesCount_1_4 += 1;
            if (eyesCount_1_4 >= eyesTime_1_4) {
                eyesCount_1_4 = 0;
                eyesPos_1_4 = Math.floor(Math.random() * 3); 
                eyesTime_1_4 = Math.floor(Math.random() * (150 - 30)) + 30;
                // Смещение зрачков чара
                if (eyesPos_1_4 == 0) {
                    r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
                } else if (eyesPos_1_4 == 1) {
                    r_pupil.style.transform = "translate(-1.7px, 0px)"; l_pupil.style.transform = "translate(-1.7px, 0px)";
                } else if (eyesPos_1_4 == 2) {
                    r_pupil.style.transform = "translate(1.1px, 0px)"; l_pupil.style.transform = "translate(1.1px, 0px)";
                }
            } // Анимация разговора
            talkFunc_1_4(); 
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos1Func();
} 
let movePos2_1_4 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    posChar = 2;
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } // Cчетчик действий по кликам
            countMoveChar += 1; 
            if (countMoveChar > 27) {
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func(); 
            } // Движения указкой
            if (posMove_1_4 == 0) {
                l_arm_rotNum += 0.25 * k; f_l_arm_rotNum += 0.5 * k; l_palm_rotNum += 1 * k;
                if (l_arm_rotNum >= 7.5) {
                    l_arm_rotNum = 7.5; f_l_arm_rotNum = 15; l_palm_rotNum = 30;
                    posMove_1_4 = 1;
                    r_pupil.style.transform = "translate(-3px, 0.6px)"; l_pupil.style.transform = "translate(-3px, 0.6px)";
                }
            } else if (posMove_1_4 == 1) { 
                posCount_1_4 += 1;
                if (posCount_1_4 >= 60) {
                    posCount_1_4 = 0; posMove_1_4 = 2;
                    r_pupil.style.transform = "translate(-3px, -1.8px)"; l_pupil.style.transform = "translate(-3px, -1.8px)";
                }
            } else if (posMove_1_4 == 2) {
                l_arm_rotNum += 0.5 * k; f_l_arm_rotNum += 0.5 * k; l_palm_rotNum -= 0.75 * k;
                if (l_arm_rotNum >= 40) {
                    posMove_1_4 = 3;
                    l_arm_rotNum = 40; f_l_arm_rotNum = 47.5; l_palm_rotNum = -17.75;
                } 
            } else if (posMove_1_4 == 3) {
                posCount_1_4 += 1;
                if (posCount_1_4 >= 60) {
                    posCount_1_4 = 0; posMove_1_4 = 4;
                    r_pupil.style.transform = "translate(-4.2px, -1.8px)"; l_pupil.style.transform = "translate(-4.2px, -1.8px)";
                }
            } else if (posMove_1_4 == 4) {
                l_arm_rotNum += 0.5 * k; f_l_arm_rotNum -= 0.5 * k; l_palm_rotNum -= 0.5 * k;
                if (l_arm_rotNum >= 70) {
                    posMove_1_4 = 5;
                    l_arm_rotNum = 70; f_l_arm_rotNum = 17.5; l_palm_rotNum = -47.75;
                }
            } else if (posMove_1_4 == 5) {
                posCount_1_4 += 1;
                if (posCount_1_4 >= 60) {
                    posCount_1_4 = 0; posMove_1_4 = 6;
                    r_pupil.style.transform = "translate(-4.2px, 0.6px)"; l_pupil.style.transform = "translate(-4.2px, 0.6px)";
                }
            } else if (posMove_1_4 == 6) {
                l_arm_rotNum -= 0.5 * k; //f_l_arm_rotNum -= 0.5 * k; l_palm_rotNum -= 0.5 * k;
                if (l_arm_rotNum <= 50) {
                    posMove_1_4 = 7;
                    l_arm_rotNum = 50; //f_l_arm_rotNum = 17.5; l_palm_rotNum = -47.75;
                }
            } else if (posMove_1_4 == 7) {
                posCount_1_4 += 1;
                if (posCount_1_4 >= 60) {
                    posCount_1_4 = 0; posMove_1_4 = 8;
                    r_pupil.style.transform = "translate(-3px, 0.6px)"; l_pupil.style.transform = "translate(-3px, 0.6px)";
                }
            } else if (posMove_1_4 == 8) {
                l_arm_rotNum -= 0.5 * k; f_l_arm_rotNum -= 0.03 * k; l_palm_rotNum += 0.92 * k;
                if (l_arm_rotNum <= 7.5) {
                    posMove_1_4 = 1;
                    l_arm_rotNum = 7.5; f_l_arm_rotNum = 15; l_palm_rotNum = 30;
                    //cancelAnimationFrame(charMoveIntrvl); 
                }
            } // Перезапись свойств
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
                l_palm.style.transform = 'rotate(' + l_palm_rotNum + 'deg)';
            // Анимация разговора
            talkFunc_1_4();
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
} 
function movePos4_1_4() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } // Back l_arm
            if (l_arm_rotNum > 0) {
                l_arm_rotNum -= 1 * k; if (l_arm_rotNum < 0) l_arm_rotNum = 0;
            } else {
                l_arm_rotNum += 1 * k; if (l_arm_rotNum > 0) l_arm_rotNum = 0;
            } // Back f_l_arm
            if (f_l_arm_rotNum > 0) {
                f_l_arm_rotNum -= 1 * k; if (f_l_arm_rotNum < 0) f_l_arm_rotNum = 0;
            } else {
                f_l_arm_rotNum += 1 * k; if (f_l_arm_rotNum > 0) f_l_arm_rotNum = 0;
            } // Back l_palm
            if (l_palm_rotNum > 0) {
                l_palm_rotNum -= 1 * k; if (l_palm_rotNum < 0) l_palm_rotNum = 0;
            } else {
                l_palm_rotNum += 1 * k; if (l_palm_rotNum > 0) l_palm_rotNum = 0;
            } // Back all arm
            if (l_arm_rotNum == 0 && f_l_arm_rotNum == 0 && l_palm_rotNum == 0) {
                posMove_1_4 = 0;
                cancelAnimationFrame(charMoveIntrvl);
                movePos1Func();
            } // Перезапись свойств
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
                l_palm.style.transform = 'rotate(' + l_palm_rotNum + 'deg)';
            // Анимация разговора
            talkFunc_1_4();
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos4Func();
}
function talkFunc_1_4() {
    countTalk_1_4 += 1;
    if (countTalk_1_4 >= 20) {
        countTalk_1_4 = 0;
        if (mouthsStart.style.display == 'block') {
            mouthsStart.style.display = 'none'; mouthTwo.style.display = 'block';
        } else {
            mouthsStart.style.display = 'block'; mouthTwo.style.display = 'none';
        }
    }
}




// HOUSES LOCATIONS ########################################################################################################################
// Location_2_0 ****************************************************************************************************************************
let movePos1_2_0 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, countWatch = 0, randomPos = 0, randomTime = 1;    
    posChar = 1;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now; 
        if (dt >= step) { 
            dt -= step; 
            countWatch += 1;
            if (countWatch >= randomTime) {
                countWatch = 0;
                randomPos = Math.floor(Math.random() * 4); 
                randomTime = Math.ceil(Math.random() * 1);
                // Смещение зрачков чара
                if (randomPos == 0) {
                    r_pupil.style.transform = "translate(0px, 0px)";
                    l_pupil.style.transform = "translate(0px, 0px)";
                } else if (randomPos == 1) {
                    r_pupil.style.transform = "translate(3px, -2px)";
                    l_pupil.style.transform = "translate(3px, -2px)";
                } else if (randomPos == 2) {
                    r_pupil.style.transform = "translate(2px, 2px)";
                    l_pupil.style.transform = "translate(2px, 2px)";
                } else if (randomPos == 3) {
                    r_pupil.style.transform = "translate(-1px, -2px)";
                    l_pupil.style.transform = "translate(-1px, -2px)";
                }
            }
        } //console.log('movePos1Func');
    } rafMovePos1Func();
} 
let movePos2_2_0 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    posChar = 2;
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1; // Увеличение счетчика перехода в бодрствование
            if (char_rotNum > -84) {
                char_rotNum -= 3 * k; head_rotNum -= 0.5 * k; 
                r_arm_rotNum -= 0.15 * k; f_r_arm_rotNum += 0.08 * k; r_palm_rotNum += 0.75 * k;
                l_arm_rotNum += 0.53 * k; f_l_arm_rotNum += 0.3 * k; l_palm_rotNum += 1.88 * k;
                r_leg_rotNum += 1.35 * k; f_r_leg_rotNum -= 1.58 * k; r_foot_rotNum += 0 * k;
                l_leg_rotNum += 1.58 * k; f_l_leg_rotNum -= 1.58 * k; l_foot_rotNum += 0 * k;
            } else if (char_rotNum <= -84) {
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'none';
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(0.5px, -4.8px)"; r_up_eyelid.style.transform = 'translate(-0.6px, 4.8px)';
                l_low_eyelid.style.transform = 'translate(0.5px, -4.8px)'; l_up_eyelid.style.transform = 'translate(-0.6px, 4.8px)';
                // Запуск функции сна
                if (countMoveChar < 27) movePos3Func(); 
                // Перехода в бодрствование
                else {
                    countMoveChar = 0;
                    cancelAnimationFrame(charMoveIntrvl); 
                    movePos4Func();
                }
            } // Движения чара
            char.style.transform = 'rotate(' + char_rotNum + 'deg)'; head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
                r_palm.style.transform = 'rotate(' + r_palm_rotNum + 'deg)';
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
                l_palm.style.transform = 'rotate(' + l_palm_rotNum + 'deg)';
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
                r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
                l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
} 
let movePos3_2_0 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, posSleep = 0;  
    posChar = 3;  
    function rafMovePos3Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now; 
        countMoveChar += 1; 
        if (dt >= step) { 
            dt -= step;
            if (countMoveChar >= 26) {
                countMoveChar = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func();
            } // Дыхание во сне
            if (!posSleep) {
                posSleep = 1;
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'block';
            } else {
                posSleep = 0;
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
            } 
        } //console.log('movePos3Func');
    } rafMovePos3Func(); 
}
let movePos4_2_0 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } if (char_rotNum < 0) {
                char_rotNum += 3 * k; head_rotNum += 0.5 * k; 
                r_arm_rotNum += 0.15 * k; f_r_arm_rotNum -= 0.08 * k; r_palm_rotNum -= 0.75 * k;
                l_arm_rotNum -= 0.53 * k; f_l_arm_rotNum -= 0.3 * k; l_palm_rotNum -= 1.88 * k;
                r_leg_rotNum -= 1.35 * k; f_r_leg_rotNum += 1.58 * k; r_foot_rotNum -= 0 * k;
                l_leg_rotNum -= 1.58 * k; f_l_leg_rotNum += 1.58 * k; l_foot_rotNum -= 0 * k;
            } else if (char_rotNum >= 0) {
                char_rotNum = 0; head_rotNum = 0; 
                r_arm_rotNum = 0; f_r_arm_rotNum = 0; r_palm_rotNum = 0; l_arm_rotNum = 0; f_l_arm_rotNum = 0; l_palm_rotNum = 0;
                r_leg_rotNum = 0; f_r_leg_rotNum = 0; r_foot_rotNum = 0; l_leg_rotNum = 0; f_l_leg_rotNum = 0; l_foot_rotNum = 0;
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'block'; changeJoyBar();
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(0px, 0px)"; r_up_eyelid.style.transform = 'translate(0px, 0px)';
                l_low_eyelid.style.transform = 'translate(0px, 0px)'; l_up_eyelid.style.transform = 'translate(0px, 0px)';
                // Запуск функции бодрствования
                movePos1Func(); 
            } // Движения чара 
            char.style.transform = 'rotate(' + char_rotNum + 'deg)'; head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
                r_palm.style.transform = 'rotate(' + r_palm_rotNum + 'deg)';
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
                l_palm.style.transform = 'rotate(' + l_palm_rotNum + 'deg)';
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
                r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
                l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
} 


// Location_2_1 ****************************************************************************************************************************
let movePos1_2_1 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, countWatch = 0, randomPos = 0, randomTime = 1;    
    posChar = 1;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now; 
        if (dt >= step) { 
            dt -= step; 
            countWatch += 1;
            if (countWatch >= randomTime) {
                countWatch = 0;
                randomPos = Math.floor(Math.random() * 4); 
                randomTime = Math.ceil(Math.random() * 1);
                // Смещение зрачков чара
                if (randomPos == 0) {
                    r_pupil.style.transform = "translate(0px, 0px)";
                    l_pupil.style.transform = "translate(0px, 0px)";
                } else if (randomPos == 1) {
                    r_pupil.style.transform = "translate(3px, -3px)";
                    l_pupil.style.transform = "translate(3px, -3px)";
                } else if (randomPos == 2) {
                    r_pupil.style.transform = "translate(2px, 2px)";
                    l_pupil.style.transform = "translate(2px, 2px)";
                } else if (randomPos == 3) {
                    r_pupil.style.transform = "translate(0px, -4px)";
                    l_pupil.style.transform = "translate(0px, -4px)";
                }
            }
        } //console.log('movePos1Func');
    } rafMovePos1Func();
} 
let movePos2_2_1 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    posChar = 2;
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1; // Увеличение счетчика перехода в бодрствование
            if (l_arm_rotNum < 117) {
                l_arm_rotNum += 4.5 * k; f_l_arm_rotNum += 4.35 * k;
                l_leg_rotNum += 2.25 * k; f_l_leg_rotNum -= 4.05 * k; l_foot_rotNum -= 0.45 * k;
            } else if (l_arm_rotNum >= 117) {
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'none';
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(-4.8px, 1.1px)"; r_up_eyelid.style.transform = 'translate(4.8px, -1.3px)';
                l_low_eyelid.style.transform = 'translate(-4.8px, 1.1px)'; l_up_eyelid.style.transform = 'translate(4.8px, -1.3px)';
                // Запуск функции сна
                if (countMoveChar < 26) movePos3Func(); 
                // Переход в бодрствование
                else {
                    countMoveChar = 0;
                    cancelAnimationFrame(charMoveIntrvl); 
                    movePos4Func();
                }
            } // Движения чара
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)';
            f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)';
            l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
} 
let movePos3_2_1 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, posSleep = 0;  
    posChar = 3;  
    function rafMovePos3Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now; 
        countMoveChar += 1; // Увеличение счетчика перехода в бодрствование и переход 
        if (dt >= step) { 
            dt -= step;
            if (countMoveChar >= 26) {
                countMoveChar = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func();
            } // Дыхание во сне
            if (!posSleep) {
                posSleep = 1;
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'block';
            } else {
                posSleep = 0;
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
            } 
        } //console.log('movePos3Func');
    } rafMovePos3Func(); 
}
let movePos4_2_1 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) {
            while (dt >= step) {
                dt -= step; k += 1;
            } if (l_arm_rotNum > 0) {
                l_arm_rotNum -= 4.5 * k; f_l_arm_rotNum -= 4.35 * k;
                l_leg_rotNum -= 2.25 * k; f_l_leg_rotNum += 4.05 * k; l_foot_rotNum += 0.45 * k;
            } else if (l_arm_rotNum <= 0) {
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'block'; changeJoyBar();
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(0px, 0px)"; r_up_eyelid.style.transform = 'translate(0px, 0px)';
                l_low_eyelid.style.transform = 'translate(0px, 0px)'; l_up_eyelid.style.transform = 'translate(0px, 0px)';
                // Запуск функции бодрствования
                movePos1Func(); 
            } // Движения чара 
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)';
            f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)';
            l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
} 


// Location_2_2 *****************************************************************************************************************************
let movePos1_2_2 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, countWatch = 0, randomPos = 0, randomTime = 1;    
    posChar = 1;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now; 
        if (dt >= step) { 
            dt -= step; 
            countWatch += 1;
            if (countWatch >= randomTime) {
                countWatch = 0;
                randomPos = Math.floor(Math.random() * 4); 
                randomTime = Math.ceil(Math.random() * 1);
                // Смещение зрачков чара
                if (randomPos == 0) {
                    r_pupil.style.transform = "translate(0px, 0px)";
                    l_pupil.style.transform = "translate(0px, 0px)";
                } else if (randomPos == 1) {
                    r_pupil.style.transform = "translate(4px, -3px)";
                    l_pupil.style.transform = "translate(4px, -3px)";
                } else if (randomPos == 2) {
                    r_pupil.style.transform = "translate(2px, 2px)";
                    l_pupil.style.transform = "translate(2px, 2px)";
                } else if (randomPos == 3) {
                    r_pupil.style.transform = "translate(-4px, 0px)";
                    l_pupil.style.transform = "translate(-4px, 0px)";
                }
            }
        } //console.log('movePos1Func');
    } rafMovePos1Func();
} 
let movePos2_2_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    char.style.transform = 'rotate(-105deg) scale(-1, 1)';
    posChar = 2;
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1; // Увеличение счетчика перехода в бодрствование
            if (r_arm_rotNum > -28) {
                r_arm_rotNum -= 1 * k; f_r_arm_rotNum -= 2 * k;
                r_leg_rotNum -= 1 * k; f_r_leg_rotNum += 3 * k;
            } else if (r_arm_rotNum <= -28) {
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'none';
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(-2.8px, -3.3px)"; r_up_eyelid.style.transform = 'translate(3px, 3.8px)';
                l_low_eyelid.style.transform = 'translate(-2.8px, -3.3px)'; l_up_eyelid.style.transform = 'translate(3px, 3.8px)';
                // Запуск функции сна
                if (countMoveChar < 26) {
                    movePos3Func();
                } // Перехода в бодрствование
                else {
                    countMoveChar = 0;
                    cancelAnimationFrame(charMoveIntrvl); 
                    movePos4Func();
                }
            } // Движения чара
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
} 
let movePos3_2_2 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, posSleep = 0;  
    posChar = 3;  
    function rafMovePos3Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now; 
        countMoveChar += 1; // Увеличение счетчика перехода в бодрствование и переход 
        if (dt >= step) { 
            dt -= step;
            if (countMoveChar >= 26) {
                countMoveChar = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func();
            } // Дыхание во сне
            if (!posSleep) {
                posSleep = 1;
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'block';
            } else {
                posSleep = 0;
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
            } 
        } //console.log('movePos3Func');
    } rafMovePos3Func(); 
}
let movePos4_2_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } if (r_arm_rotNum < 0) {
                r_arm_rotNum += 1 * k; f_r_arm_rotNum += 2 * k;
                r_leg_rotNum += 1 * k; f_r_leg_rotNum -= 3 * k;
            } else if (r_arm_rotNum >= 0) {
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'block'; 
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(0px, 0px)"; r_up_eyelid.style.transform = 'translate(0px, 0px)';
                l_low_eyelid.style.transform = 'translate(0px, 0px)'; l_up_eyelid.style.transform = 'translate(0px, 0px)';
                // Начальное положение чара
                char.style.transform = 'rotate(0deg)';
                // Запуск функции бодрствования
                movePos1Func(); 
            } // Движения чара 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
} 


// Location_2_3 *************************************************************************************************************************
let movePos1_2_3 = function() {
    posChar = 1;
    head.style.transform = 'scale(1, 1)'; 
    //console.log('movePos1Func');
} 
let movePos2_2_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    posChar = 2;
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1; // Увеличение счетчика перехода в бодрствование
            if (f_r_arm_rotNum < 116) {
                f_r_arm_rotNum += 4 * k;
                l_arm_rotNum -= 4.1 * k; f_l_arm_rotNum -= 3.6 * k;
                l_leg_rotNum -= 1.8 * k; f_l_leg_rotNum += 3.5 * k;
            } else if (f_r_arm_rotNum >= 116) {
                f_r_arm_rotNum = 116;
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'none';
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(2.8px, -3.3px)"; r_up_eyelid.style.transform = 'translate(-3px, 3.8px)';
                l_low_eyelid.style.transform = 'translate(2.8px, -3.3px)'; l_up_eyelid.style.transform = 'translate(-3px, 3.8px)';
                // Запуск функции сна
                if (countMoveChar < 26) {
                    cancelAnimationFrame(charMoveIntrvl); 
                    movePos3Func();
                } // Перехода в бодрствование
                else {
                    countMoveChar = 0;
                    cancelAnimationFrame(charMoveIntrvl); 
                    movePos4Func();
                }
            } // Движения чара
            f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
}   
let movePos3_2_3 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, posSleep = 0;  
    posChar = 3;  
    head.style.transform = 'rotate(90deg) scale(-1, 1)'; 
    function rafMovePos3Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now; 
        countMoveChar += 1; // Увеличение счетчика перехода в бодрствование и переход 
        if (dt >= step) { 
            dt -= step;
            if (countMoveChar >= 26) {
                countMoveChar = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func();
            } // Дыхание во сне
            if (!posSleep) {
                posSleep = 1;
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'block';
            } else {
                posSleep = 0;
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
            } 
        } //console.log('movePos3Func');
    } rafMovePos3Func(); 
}
let movePos4_2_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } if (f_r_arm_rotNum > 0) {
                f_r_arm_rotNum -= 4 * k;
                l_arm_rotNum += 4.1 * k; f_l_arm_rotNum += 3.6 * k;
                l_leg_rotNum += 1.8 * k; f_l_leg_rotNum -= 3.5 * k;
            } else if (f_r_arm_rotNum <= 0) {
                f_r_arm_rotNum = 0;
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'block'; 
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(0px, 0px)"; r_up_eyelid.style.transform = 'translate(0px, 0px)';
                l_low_eyelid.style.transform = 'translate(0px, 0px)'; l_up_eyelid.style.transform = 'translate(0px, 0px)';
                // Запуск функции бодрствования
                movePos1Func(); 
            } // Движения чара 
            f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
} 


// Location_2_4 *************************************************************************************************************************
const pult = document.getElementById('pult');

let movePos1_2_4 = function() {
    posChar = 1;
    pult.style.display = 'block';
    head.style.transform = 'scale(1, 1)'; 
    //console.log('movePos1Func');
} 
let movePos2_2_4 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;   
    posChar = 2;
    pult.style.display = 'none';
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1; // Увеличение счетчика перехода в бодрствование
            if (f_r_arm_rotNum > -56) {
                f_r_arm_rotNum -= 2 * k;
                l_leg_rotNum -= 1.8 * k; f_l_leg_rotNum += 3.5 * k;
            } else if (f_r_arm_rotNum <= -56) {
                f_r_arm_rotNum = -56;
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'none';
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(2.8px, -3.3px)"; r_up_eyelid.style.transform = 'translate(-3px, 3.8px)';
                l_low_eyelid.style.transform = 'translate(2.8px, -3.3px)'; l_up_eyelid.style.transform = 'translate(-3px, 3.8px)';
                // Запуск функции сна
                if (countMoveChar < 26) {
                    cancelAnimationFrame(charMoveIntrvl); 
                    movePos3Func();
                } // Перехода в бодрствование
                else {
                    countMoveChar = 0;
                    cancelAnimationFrame(charMoveIntrvl); 
                    movePos4Func();
                }
            } // Движения чара
            f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
}   
let movePos3_2_4 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, posSleep = 0;  
    posChar = 3;  
    head.style.transform = 'rotate(90deg) scale(-1, 1)'; 
    function rafMovePos3Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now; 
        countMoveChar += 1; // Увеличение счетчика перехода в бодрствование и переход 
        if (dt >= step) { 
            dt -= step;
            if (countMoveChar >= 26) {
                countMoveChar = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func();
            } // Дыхание во сне
            if (!posSleep) {
                posSleep = 1;
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'block';
            } else {
                posSleep = 0;
                mouthTwo[0].style.display = 'block'; mouthTwo[1].style.display = 'none';
            } 
        } //console.log('movePos3Func');
    } rafMovePos3Func(); 
}
let movePos4_2_4 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } if (f_r_arm_rotNum < 0) {
                f_r_arm_rotNum += 2 * k;
                l_leg_rotNum += 1.8 * k; f_l_leg_rotNum -= 3.5 * k;
            } else if (f_r_arm_rotNum >= 0) {
                f_r_arm_rotNum = 0;
                cancelAnimationFrame(charMoveIntrvl);
                mouthsStart.style.display = 'block'; 
                mouthTwo[0].style.display = 'none'; mouthTwo[1].style.display = 'none';
                // Закрытие век чара
                r_low_eyelid.style.transform = "translate(0px, 0px)"; r_up_eyelid.style.transform = 'translate(0px, 0px)';
                l_low_eyelid.style.transform = 'translate(0px, 0px)'; l_up_eyelid.style.transform = 'translate(0px, 0px)';
                // Запуск функции бодрствования
                movePos1Func(); 
            } // Движения чара 
            f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
} 




// ENTERTEINMENT LOCATIONS ################################################################################################################
// Location_3_0 ***************************************************************************************************************************
let movePos1_3_0 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, countWatch = 0, randomPos = 0, randomTime = 1;    
    posChar = 1;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now; 
        if (dt >= step) { 
            dt -= step; 
            countWatch += 1;
            if (countWatch >= randomTime) {
                countWatch = 0;
                randomPos = Math.floor(Math.random() * 4); 
                randomTime = Math.ceil(Math.random() * 1);
                // Смещение зрачков чара
                if (randomPos == 0) {
                    r_pupil.style.transform = "translate(0px, 0px)";
                    l_pupil.style.transform = "translate(0px, 0px)";
                } else if (randomPos == 1) {
                    r_pupil.style.transform = "translate(3px, -2px)";
                    l_pupil.style.transform = "translate(3px, -2px)";
                } else if (randomPos == 2) {
                    r_pupil.style.transform = "translate(2px, 2px)";
                    l_pupil.style.transform = "translate(2px, 2px)";
                } else if (randomPos == 3) {
                    r_pupil.style.transform = "translate(-3px, -2px)";
                    l_pupil.style.transform = "translate(-3px, -2px)";
                }
            }
        } //console.log('movePos1Func');
    } rafMovePos1Func();
} 
let movePos2_3_0 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 2;
    r_pupil.style.transform = "translate(-1px, 3px)";
    l_pupil.style.transform = "translate(-1px, 3px)";
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Increasing the action counter and returning the character to its original position
            countMoveChar += 1;
            if (countMoveChar >= 26) {
                countMoveChar = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func(); 
            } // Character movements
            if (r_arm_rotNum < 30) r_arm_rotNum += 1 * k; 
            else if (r_arm_rotNum >= 30) {
                cancelAnimationFrame(charMoveIntrvl);
                mouthTwo.style.display = 'block'; mouthsStart.style.display = 'none'; 
                // Запуск функции лизания мороженого
                movePos3Func(); 
            } // Движения чара 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
} 
let movePos3_3_0 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, posEntert = 0;    
    posChar = 3;
    function rafMovePos3Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Increasing the action counter and returning the character to its original position
            countMoveChar += 1;
            // Character movements 
            if (!posEntert) {
                if (head_rotNum < 25) head_rotNum += 1 * k; 
                else if (head_rotNum >= 25) {
                    mouthTwo.style.display = 'none'; mouthsStart.style.display = 'block'; 
                    head_rotNum = 25; 
                    posEntert = 1;
                }
            } else {
                if (head_rotNum > 0) head_rotNum -= 1 * k; 
                else if (head_rotNum <= 0) {
                    mouthTwo.style.display = 'block'; mouthsStart.style.display = 'none'; 
                    head_rotNum = 0; 
                    posEntert = 0;
                    // returning the character to its original position
                    if (countMoveChar >= 26) {
                        countMoveChar = 0;
                        mouthTwo.style.display = 'none'; mouthsStart.style.display = 'block';
                        cancelAnimationFrame(charMoveIntrvl); 
                        movePos4Func(); 
                    } 
                } 
            } // Движения чара 
            head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos3Func');
        }
    } rafMovePos3Func();
} 
let movePos4_3_0 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    head_rotNum = 0; head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
    mouthTwo.style.display = 'none'; mouthsStart.style.display = 'block';
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Character movements
            if (r_arm_rotNum > 0) r_arm_rotNum -= 1 * k; 
            else if (r_arm_rotNum <= 0) {
                r_arm_rotNum = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                r_pupil.style.transform = "translate(0px, 0px)";
                l_pupil.style.transform = "translate(0px, 0px)";
                // Запуск функции смотрения по сторонам
                movePos1Func(); 
            } // Движения чара 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
} 


// Location_3_1 ****************************************************************************************************************************
let movePos4_3_1 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, entertPos = 1;    
    posChar = 4;
    // Обнуление углов элементов чара
    char_y = 0; hba_rotNum = 0;
    r_arm_rotNum = 0; f_r_arm_rotNum = 0;
    l_arm_rotNum = 0; f_l_arm_rotNum = 0;
    r_leg_rotNum = 0; f_r_leg_rotNum = 0; r_foot_rotNum = 0;
    l_leg_rotNum = 0; f_l_leg_rotNum = 0; l_foot_rotNum = 0;
    mouthsStart.style.display = 'block'; mouthTwo.style.display = 'none'; 
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Движение ног и рук
            if (entertPos == 1) {
                r_arm_rotNum -= 1 * k; 
                l_arm_rotNum -= 1 * k; 
                r_leg_rotNum += 0.5 * k; f_r_leg_rotNum -= 1 * k; r_foot_rotNum += 0.5 * k;
                l_leg_rotNum += 0.5 * k; f_l_leg_rotNum -= 1 * k; l_foot_rotNum += 0.5 * k;
                char_y += 0.25 * k;
                if (r_arm_rotNum <= -12) entertPos = 2;
            } else if (entertPos == 2) {
                r_arm_rotNum += 1 * k; 
                l_arm_rotNum += 1 * k; 
                r_leg_rotNum -= 0.5 * k; f_r_leg_rotNum += 1 * k; r_foot_rotNum -= 0.5 * k;
                l_leg_rotNum -= 0.5 * k; f_l_leg_rotNum += 1 * k; l_foot_rotNum -= 0.5 * k;
                char_y -= 0.25 * k;
                if (r_arm_rotNum >= 0) entertPos = 1;
            } // Движение чара
            char.style.transform = 'translateY(' + char_y + 'px)'; hba.style.transform = 'rotate(' + hba_rotNum + 'deg)'; 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
                r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
                l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
}
let movePos2_3_1 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, entertPos = 1;
    posChar = 2;   
    // Обнуление углов элементов чара
    char_y = 0; r_arm_rotNum = 0; l_arm_rotNum = 0;
    r_leg_rotNum = 0; f_r_leg_rotNum = 0; r_foot_rotNum = 0;
    l_leg_rotNum = 0; f_l_leg_rotNum = 0; l_foot_rotNum = 0;  
    mouthsStart.style.display = 'none'; mouthTwo.style.display = 'block'; 
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1;
            // Движение ног и рук
            if (entertPos == 1) {
                r_arm_rotNum += 4 * k; f_r_arm_rotNum += 10 * k;
                l_arm_rotNum += 4 * k; f_l_arm_rotNum += 10 * k;
                r_leg_rotNum += 0.5 * k; f_r_leg_rotNum -= 1 * k; r_foot_rotNum += 0.5 * k;
                l_leg_rotNum += 0.5 * k; f_l_leg_rotNum -= 1 * k; l_foot_rotNum += 0.5 * k;
                hba_rotNum -= 0.5 * k; char_y += 0.25 * k;
                if (r_arm_rotNum >= 52) entertPos = 2;
            } else if (entertPos == 2) {
                r_arm_rotNum -= 4 * k; f_r_arm_rotNum -= 10 * k;
                l_arm_rotNum -= 4 * k; f_l_arm_rotNum -= 10 * k;
                r_leg_rotNum -= 0.5 * k; f_r_leg_rotNum += 1 * k; r_foot_rotNum -= 0.5 * k;
                l_leg_rotNum -= 0.5 * k; f_l_leg_rotNum += 1 * k; l_foot_rotNum -= 0.5 * k;
                hba_rotNum += 0.5 * k; char_y -= 0.25 * k; 
                if (r_arm_rotNum <= 8) {
                    entertPos = 1;
                    if (countMoveChar >= 26) {
                        cancelAnimationFrame(charMoveIntrvl); 
                        movePos4Func();
                    }
                }
            } // Движение чара
            char.style.transform = 'translateY(' + char_y + 'px)'; hba.style.transform = 'rotate(' + hba_rotNum + 'deg)'; 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
            r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
                r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
            l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
                l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
}


// Location_3_2 **************************************************************************************************************************
const backgr_3_2 = document.getElementById('background_3_2'); 
let locY_3_2 = 0, eyesCount = 0, eyesPos, eyesTime = 60;

let movePos4_3_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, dounK = 0, posK = 0;    
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Looking around
            lookingAround_3_2();
            // Move to up
            if (!posK) {
                dounK += 0.1 * speedK * k; 
                if (dounK >= 22.2) {
                    dounK = 22.2; posK = 1;
                }
            } else {
                dounK -= 0.2 * speedK * k; 
                if (dounK <= 0) {
                    dounK = 0;
                    if (locY_3_2 < 3700) {
                        cancelAnimationFrame(charMoveIntrvl); 
                        movePos2Func();
                    }
                }   
            } locY_3_2 += dounK * speedK * k;
            if (locY_3_2 >= 3700) {
                locY_3_2 = 3700; 
                cancelAnimationFrame(charMoveIntrvl); 
                movePos2Func();
            } backgr_3_2.style.transform = 'translateY(' + locY_3_2 + 'px)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
} 
let movePos2_3_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, dounK = 0, posK = 0;    
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Looking around
            lookingAround_3_2();
            // Move to up
            if (!posK) {
                dounK += 0.1 * speedK * k; 
                if (dounK >= 22.2) {
                    dounK = 22.2; posK = 1;
                }
            } else {
                dounK -= 0.2 * speedK * k; if (dounK <= 0) dounK = 0;
                if (dounK <= 0 && locY_3_2 > 0) {
                    locY_3_2 = 0;
                    cancelAnimationFrame(charMoveIntrvl); 
                    moveLegs_3_2();
                }
            }
            locY_3_2 -= dounK * speedK * k;
            if (locY_3_2 <= 0) {
                locY_3_2 = 0; 
                cancelAnimationFrame(charMoveIntrvl); 
                moveLegs_3_2();
            } backgr_3_2.style.transform = 'translateY(' + locY_3_2 + 'px)';
            // Move legs
            if (f_r_leg_rotNum <= 40) {
                f_r_leg_rotNum += 0.5 * speedK * k; f_l_leg_rotNum += 0.5 * speedK * k;
            } r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos2Func();
} 
let moveLegs_3_2 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, dounK = 0, posK = 0;    
    function rafMoveLegs_3_2() {
        charMoveIntrvl = requestAnimationFrame(rafMoveLegs_3_2); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Move legs
            f_r_leg_rotNum -= 2; f_l_leg_rotNum -= 2;
            if (f_r_leg_rotNum <= 0) {
                f_r_leg_rotNum = 0; f_l_leg_rotNum = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func();
            } r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
            k = 0;
            //console.log('moveLegs_3_2');
        }
    } rafMoveLegs_3_2();
} 
function lookingAround_3_2() {
    eyesCount += 1;
    if (eyesCount >= eyesTime) {
        eyesCount = 0;
        eyesPos = Math.floor(Math.random() * 4); 
        eyesTime = Math.floor(Math.random() * 60) + 30;
        // Смещение зрачков чара
        if (eyesPos == 0) {
            r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
        } else if (eyesPos == 1) {
            r_pupil.style.transform = "translate(-3px, 2px)"; l_pupil.style.transform = "translate(-3px, 2px)";
        } else if (eyesPos == 2) {
            r_pupil.style.transform = "translate(3px, 2px)"; l_pupil.style.transform = "translate(3px, 2px)";
        } else if (eyesPos == 3) {
            r_pupil.style.transform = "translate(-1px, 3px)"; l_pupil.style.transform = "translate(-1px, 3px)";
        }
    } 
}


// Location_3_3 **************************************************************************************************************************
let movePos1_3_3 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, countWatch = 0, randomPos = 0, randomTime = 1;    
    posChar = 1;
    function rafMovePos1Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos1Func); 
        now = performance.now(); dt += (now - last); last = now; 
        if (dt >= step) { 
            dt -= step; 
            countWatch += 1;
            if (countWatch >= randomTime) {
                countWatch = 0;
                randomPos = Math.floor(Math.random() * 4); 
                randomTime = Math.ceil(Math.random() * 3);
                // Смещение зрачков чара
                if (randomPos == 0) {
                    r_pupil.style.transform = "translate(0px, 0px)";
                    l_pupil.style.transform = "translate(0px, 0px)";
                } else if (randomPos == 1) {
                    r_pupil.style.transform = "translate(4px, -3px)";
                    l_pupil.style.transform = "translate(4px, -3px)";
                } else if (randomPos == 2) {
                    r_pupil.style.transform = "translate(2px, 2px)";
                    l_pupil.style.transform = "translate(2px, 2px)";
                } else if (randomPos == 3) {
                    r_pupil.style.transform = "translate(-3px, 0px)";
                    l_pupil.style.transform = "translate(-3px, 0px)";
                }
            }
        } //console.log('movePos1Func');
    } rafMovePos1Func();
} 
let movePos2_3_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 2;
    r_pupil.style.transform = "translate(3px, 2px)";
    l_pupil.style.transform = "translate(3px, 2px)";
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Increasing the action counter and returning the character to its original position
            countMoveChar += 1;
            if (countMoveChar >= 26) {
                countMoveChar = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func(); 
            } // Character movements
            if (f_r_arm_rotNum > -102) {
                r_arm_rotNum -= 0.1 * k; f_r_arm_rotNum -= 1.5 * k; r_palm_rotNum += 0.6 * k;
                head_rotNum += 0.3 * k;
            } else if (f_r_arm_rotNum <= -102) {
                cancelAnimationFrame(charMoveIntrvl);
                // Запуск функции лизания мороженого
                movePos3Func(); 
            } // Движения чара 
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            r_palm.style.transform = 'rotate(' + r_palm_rotNum + 'deg)'; head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
} 
let movePos3_3_3 = function() {
    let last = performance.now(), now, step = 1000, dt = 0, countWatch = 0, randomPos = 0, randomTime = 1;    
    posChar = 3;
    mouthTwo.style.display = 'block'; mouthsStart.style.display = 'none'; 
    function rafMovePos3Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos3Func); 
        now = performance.now(); dt += (now - last); last = now; 
        // Increasing the action counter and returning the character to its original position
        countMoveChar += 1;
        if (countMoveChar >= 26) {
            countMoveChar = 0;
            cancelAnimationFrame(charMoveIntrvl); 
            movePos4Func(); 
        } if (dt >= step) { 
            dt -= step; 
            countWatch += 1;
            if (countWatch >= randomTime) {
                countWatch = 0;
                randomPos = Math.floor(Math.random() * 4); 
                randomTime = Math.ceil(Math.random() * 1);
                // Смещение зрачков чара
                if (randomPos == 0) {
                    r_pupil.style.transform = "translate(0px, 0px)";
                    l_pupil.style.transform = "translate(0px, 0px)";
                } else if (randomPos == 1) {
                    r_pupil.style.transform = "translate(4px, -3px)";
                    l_pupil.style.transform = "translate(4px, -3px)";
                } else if (randomPos == 2) {
                    r_pupil.style.transform = "translate(2px, 2px)";
                    l_pupil.style.transform = "translate(2px, 2px)";
                } else if (randomPos == 3) {
                    r_pupil.style.transform = "translate(-3px, 0px)";
                    l_pupil.style.transform = "translate(-3px, 0px)";
                }
            } 
        } //console.log('movePos3Func');
    } rafMovePos3Func();
} 
let movePos4_3_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;
    posChar = 4;
    r_pupil.style.transform = "translate(3px, 2px)"; l_pupil.style.transform = "translate(3px, 2px)";
    mouthTwo.style.display = 'none'; mouthsStart.style.display = 'block'; 
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func);
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Character movements
            if (f_r_arm_rotNum < 0) {
                r_arm_rotNum += 0.1 * k; f_r_arm_rotNum += 1.5 * k; r_palm_rotNum -= 0.6 * k;
                head_rotNum -= 0.3 * k;
            } else if (f_r_arm_rotNum >= 0) {
                cancelAnimationFrame(charMoveIntrvl);
                // Запуск функции смотрения по сторонам
                movePos1Func();
            } // Движения чара
            r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            r_palm.style.transform = 'rotate(' + r_palm_rotNum + 'deg)'; head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
            k = 0;
            //console.log('movePos4Func ');
        }
    } rafMovePos4Func();
}


// Location_3_4 ***************************************************************************************************************************
let entertPos = 1;
let movePos4_3_4 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    // Show mouth_start 
    if (joyNum < 24) {
        mouthTwo.style.display = 'none'; 
        mouth_start[Math.floor(joyNum / 6)].style.display = 'block'; 
    } // Зрачки в космос и поворот чара в 
    r_pupil.style.transform = "translate(3px, -2px)"; 
    l_pupil.style.transform = "translate(3px, -2px)";
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Move char elements
            if (char_rotNum == 0) moveCharElem(k);
            else {
                cancelAnimationFrame(charMoveIntrvl); 
                movePos2Func();
            } k = 0;
            //console.log('movePos4Func');
        }
    } rafMovePos4Func();
}
let movePos2_3_4 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;
    posChar = 2;
    // Зрачки в нач позицию
    r_pupil.style.transform = "translate(0px, 0px)"; 
    l_pupil.style.transform = "translate(0px, 0px)";
    // Show mouth_start 
    if (joyNum < 24) {
        mouth_start[Math.floor(joyNum / 6)].style.display = 'none'; 
        mouthTwo.style.display = 'block'; 
    } 
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } countMoveChar += 1;
            // Вращение чара 
            char_rotNum -= 2;
            if (char_rotNum <= -360) {
                char_rotNum = 0;
                if (countMoveChar >= 26) {
                    cancelAnimationFrame(charMoveIntrvl); 
                    movePos4Func();
                }
            } // Move char elements
            moveCharElem(k);
            k = 0;
            //console.log('movePos2Func');
        }
    } rafMovePos2Func();
}
function moveCharElem(numK) {
    // Движение ног и рук
    if (entertPos == 1) {
        r_arm_rotNum -= 0.1 * numK; f_r_arm_rotNum -= 0.1 * numK; 
        f_l_arm_rotNum -= 0.1 * numK; 
        f_r_leg_rotNum -= 0.2 * numK; f_l_leg_rotNum -= 0.2 * numK;
        char_y += 0.5 * numK;
        if (char_y >= 90) {
            char_y = 90;
            entertPos = 2;
        }
    } else if (entertPos == 2) {
        r_arm_rotNum += 0.1 * numK; f_r_arm_rotNum += 0.1 * numK; 
        f_l_arm_rotNum += 0.1 * numK; 
        f_r_leg_rotNum += 0.2 * numK; f_l_leg_rotNum += 0.2 * numK;
        char_y -= 0.5 * numK;
        if (char_y <= -30) {
            char_y = -30;
            entertPos = 1;
        }
    } // Движение чара
    char.style.transform = 'translateY(' + char_y + 'px) rotate(' + char_rotNum + 'deg)';
    r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
    f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
    r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
}




// STUDIES LOCATIONS ########################################################################################################################
// Location_3 ******************************************************************************************************************************
let countTalk_3 = 0; 

let movePos2_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, posPen = 0, posArm = 0;   
    posChar = 2;
    r_arm_rotNum = 0; r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)';
    head.style.transform = 'rotate(10deg)';
    r_pupil.style.transform = "translate(-3px, 2.5px)"; l_pupil.style.transform = "translate(-3px, 2.5px)";
    mouthsStart.style.display = 'none'; mouthTwo.style.display = 'block'; 
    function rafMovePos2Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos2Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Увеличение счетчика перехода в бодрствование
            countMoveChar += 1; 
            // Запуск функции сна
            if (countMoveChar >= 27) {
                countMoveChar = 0;
                cancelAnimationFrame(charMoveIntrvl); 
                movePos4Func();
            } // Animation of the teacher's conversation
            teacherTalk();
            // Movements rigth arm
            if (!posArm) {
                r_arm_rotNum += 0.1 * k; 
                if (r_arm_rotNum >= 10) posArm = 1;
            } else {
                r_arm_rotNum -= 0.5 * k; 
                if (r_arm_rotNum < 0) {
                    r_arm_rotNum = 0;
                    posArm = 0;
                }
            } // Movements palm with pen
            if (!posPen) {
                if (r_palm_rotNum < 4) r_palm_rotNum += 2 * k;
                else posPen = 1;
            } else if (posPen) {
                if (r_palm_rotNum > -4) r_palm_rotNum -= 2 * k;
                else posPen = 0;
            }  r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            r_palm.style.transform = 'rotate(' + r_palm_rotNum + 'deg)';
            k = 0;
        }
    } rafMovePos2Func();
} 
let movePos4_3 = function() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0;    
    posChar = 4;
    mouthsStart.style.display = 'block'; mouthTwo.style.display = 'none'; 
    // Зрачки в нач позицию
    r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
    head.style.transform = 'rotate(0deg)'; 
    function rafMovePos4Func() {
        charMoveIntrvl = requestAnimationFrame(rafMovePos4Func); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Animation of the teacher's conversation
            teacherTalk();
            k = 0;
        }
    } rafMovePos4Func();
} 
function teacherTalk() {
    countTalk_3 += 1;
    if (countTalk_3 >= 20) {
        countTalk_3 = 0;
        if (teachMouth[0].style.display !== 'none') {
            teachMouth[0].style.display = 'none'; teachMouth[1].style.display = 'block';
        } else {
            teachMouth[0].style.display = 'block'; teachMouth[1].style.display = 'none';
        }
    }
}




// BIRDS AND MONKEY #########################################################################################################################
const animalsGroup = document.getElementById('animals'),
animal = [document.getElementById('bird1'),document.getElementById('bird2'),document.getElementById('monkey')],
btmAnimal = [document.getElementById('btn-bird1'),document.getElementById('btn-bird2'),document.getElementById('btn-monkey')],
animalElem = [
    [document.getElementById('r_wing_bird1'), document.getElementById('l_wing_bird1')],
    [document.getElementById('r_wing_bird2'), document.getElementById('l_wing_bird2')],
    [document.getElementById('r_arm_monkey'),document.getElementById('l_arm_monkey'),document.getElementById('r_leg_monkey'),document.getElementById('l_leg_monkey')]
]; // Смещение животных влево
// animalsGroup.style.transform = 'translateX(-180px)';
// Tr.-or. animals
animalElem[0][0].style.transformOrigin = '54.5px 188.1px'; animalElem[0][1].style.transformOrigin = '98.55px 188.1px';
animalElem[1][0].style.transformOrigin = '53.64px 182.52px'; animalElem[1][1].style.transformOrigin = '98.74px 182.52px';
animalElem[2][0].style.transformOrigin = '48.84px 880.7px'; animalElem[2][1].style.transformOrigin = '101.18px 880.7px';
animalElem[2][2].style.transformOrigin = '51.73px 928.07px'; animalElem[2][3].style.transformOrigin = '100.19px 927.41px';
// Счетчик появления животного и номер
let animalCount, animalNum; 
if (window.localStorage.getItem("animalCountKey4") !== null) animalCount = +window.localStorage.getItem("animalCountKey4");
else animalCount = 0;
// Интервал появления животного
let showAnimalIntrvl = true, 
// Интервал движения животного
moveAnimalIntrvl = false, moveAnimalFlag = false, 
animalX = 0, animalY = 0;

// Функция отсчета до появления животного
function showAnimal() { 
    let last = performance.now(), now, step = 1000, dt = 0;
    function rafShowAnimal() { 
        showAnimalIntrvl = requestAnimationFrame(rafShowAnimal); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            dt -= step; 
            animalCount += 1; // Увеличение счетчика
            if (animalCount >= 100) {
                animalCount = 0;
                cancelAnimationFrame(showAnimalIntrvl); 
                showAnimalIntrvl = false;
                // Рандомный выбор появляющейся птицы
                if (openWindow[0] == 3 && openWindow[1] == 2) animalNum = Math.floor(Math.random() * 2);
                else animalNum = Math.floor(Math.random() * 3);
                // Запуск движений животных
                if (animalNum < 2) moveBirds();
                else moveMonkey(); 
            } // Set LS
            window.localStorage.setItem("animalCountKey4", animalCount); 
            // window.localStorage.setItem("animalNumKey4", animalNum); 
            // console.log('animalCount ' + animalCount);
        } 
    } rafShowAnimal();
} // Запуск отсчета до появления животного

// Запуск движений птиц
function moveBirds() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0,
    flySpeed = 1, // Множитель полета вверх-вниз   
    posFlag = false, // Позиция полета вверх-вниз
    posWing = 1, // Позиция вверх-вниз крыльев
    r_arm_rot = 0, l_arm_rot = 0;
    function rafMoveBirds() {
        moveAnimalIntrvl = requestAnimationFrame(rafMoveBirds); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Смещение зверей Y
            if (!posFlag) {
                animalY += flySpeed * k;
                if (animalY < 5) flySpeed += 0.00125 * k;
                else if (animalY < 10) { 
                    if (flySpeed > 0.05) flySpeed -= 0.00125 * k;
                } else if (animalY >= 10) { 
                   animalY = 10; flySpeed = 0.05; posFlag = true; 
                }
            } else if (posFlag) {
                animalY -= flySpeed;
                if (animalY > 2) flySpeed += 0.00125 * k;
                else if (animalY > 0) {
                    if (flySpeed > 0.05) flySpeed -= 0.00125 * k; 
                } else if (animalY <= 0) {
                    animalY = 0; flySpeed = 0.05; posFlag = false; 
                } 
            } // Смещение зверей X
            animalX += 0.125 * k;
            if (animalX > w_rigth_hide) {
                animalX = 0; animalY = 0;
                cancelAnimationFrame(moveAnimalIntrvl); moveAnimalIntrvl = false;
                if (menuOpenNum == null) showAnimal();
            } // Смещение по x и y обезьяны
            animal[animalNum].style.transform = 'translate(' + animalX + '%, ' + animalY + '%)'; 
            // Поворот крыльев птиц
            if (posWing == 1) {
                r_arm_rot += 7 * k; l_arm_rot -= 7 * k;
                if (r_arm_rot >= 80) {
                    r_arm_rot = 80; l_arm_rot = -80;
                    posWing = 2;
                }   
            } else if (posWing == 2) {
                r_arm_rot -= 7 * k; l_arm_rot += 7 * k;
                if (r_arm_rot <= 0) {
                    r_arm_rot = 0; l_arm_rot = 0;
                    posWing = 1;
                }   
            } animalElem[animalNum][0].style.transform = 'rotate(' + r_arm_rot + 'deg)';
            animalElem[animalNum][1].style.transform = 'rotate(' + l_arm_rot + 'deg)';
            k = 0;
            //console.log('moveAnimalIntrvl');
        }
    } rafMoveBirds();
}
// Запуск движений обезьяны
function moveMonkey() {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0,
    flySpeed = 8.9, // Множитель полета вверх-вниз   
    posFlag = false, // Позиция полета вверх-вниз
    // Скорость поворота конечностей
    r_arm_rot = 0, l_arm_rot = 0, r_leg_rot = 0, l_leg_rot = 0;
    function rafMoveMonkey() {
        moveAnimalIntrvl = requestAnimationFrame(rafMoveMonkey); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } // Смещение зверей Y
            if (!posFlag) {
                animalY -= flySpeed * k;
                if (animalY > -10) {
                    flySpeed -= 0.01 * k; if (flySpeed < 0.05) flySpeed = 0.05;
                } else if (animalY <= -10) { 
                    animalY = -10; flySpeed = 0.05; posFlag = true; 
                } // Поворот конечностей обезьяны
                if (r_arm_rot < 30) {
                    r_arm_rot += 2 * k; if (r_arm_rot >= 30) r_arm_rot = 30; 
                    l_arm_rot -= 2 * k; if (l_arm_rot <= -30) l_arm_rot = -30; 
                    r_leg_rot += 2 * k; if (r_leg_rot >= 30) r_leg_rot = 30;  
                    l_leg_rot -= 2 * k; if (l_leg_rot <= -30) l_leg_rot = -30;   
                }
            } else if (posFlag) {
                animalY += flySpeed * k;
                if (animalY < 0) {
                    flySpeed += 0.008 * k; if (flySpeed > 0.445) flySpeed = 0.445;
                } else if (animalY > 0) { 
                   animalY = 0; flySpeed = 0.445; posFlag = false; 
                } // Поворот конечностей обезьяны
                if (r_arm_rot > 0) {
                    r_arm_rot -= 0.5 * k; if (r_arm_rot <= 0) r_arm_rot = 0;    
                    l_arm_rot += 0.5 * k; if (l_arm_rot >= 0) l_arm_rot = 0;    
                    r_leg_rot -= 0.5 * k; if (r_leg_rot <= 0) r_leg_rot = 0;    
                    l_leg_rot += 0.5 * k; if (l_leg_rot >= 0) l_leg_rot = 0;
                }
            } // Смещение зверей X
            animalX += 0.125 * k;
            if (animalX > w_rigth_hide) {
                animalX = 0; animalY = 0;
                cancelAnimationFrame(moveAnimalIntrvl); moveAnimalIntrvl = false;
                if (menuOpenNum == null) showAnimal();
            } // Смещение по x и y обезьяны
            animal[animalNum].style.transform = 'translate(' + animalX + '%, ' + animalY + '%)'; 
            // Поворот конечностей обезьяны
            animalElem[2][0].style.transform = 'rotate(' + r_arm_rot + 'deg)';
            animalElem[2][1].style.transform = 'rotate(' + l_arm_rot + 'deg)';
            animalElem[2][2].style.transform = 'rotate(' + r_leg_rot + 'deg)';
            animalElem[2][3].style.transform = 'rotate(' + l_leg_rot + 'deg)';
            k = 0;
            //console.log('moveAnimalIntrvl');
        }
    } rafMoveMonkey();
}

// Обработчик нажатия на зверей, определение награды **************************************
animalsGroup.addEventListener(clickDownEvent, btnsStartFunc, false);
animalsGroup.addEventListener(clickMoveEvent, btnsMoveFunc, false);
animalsGroup.addEventListener(clickUpEvent, showRewardWindow, false);

function showRewardWindow() { 
    let randomNum;
    // Появление окна предложения просмотра видеорекламы
    slowShowMes(mesReward, messagesMA);
    // Исчезновение животного
    cancelAnimationFrame(moveAnimalIntrvl); moveAnimalIntrvl = false;
    animalX = 0; animalY = 0;
    animal[animalNum].style.transform = 'translate(' + animalX + 'px, ' + animalY + 'px)'; 
    // Display money in click elem main wind
    showElemClickNum = 0;
    quantShowElemClick.innerHTML = Math.round(showElemClickNum); 
    // Stop dataChange
    timeLocCount = 0;
    cancelAnimationFrame(dataChangeIntrvl); dataChangeIntrvl = false;
    // Stop char move
    cancelAnimationFrame(charMoveIntrvl);
    // Определение награды
    let k = Math.round(rewardMoney / 300);
    // Показ награды
    randomNum = Math.ceil(Math.random() * 100);
    if (randomNum <= Math.ceil(0 + k * 0.4)) {
        rewardNum = 5; rewardImgs[5].style.display = 'block';
    } else if (randomNum <= Math.ceil(4 + k * 0.4)) {
        rewardNum = 4; rewardImgs[4].style.display = 'block';
    } else if (randomNum <= Math.ceil(10 + k * 0.35)) {
        rewardNum = 3; rewardImgs[3].style.display = 'block';
    } else if (randomNum <= Math.ceil(20 + k * 0.2)) {
        rewardNum = 2; rewardImgs[2].style.display = 'block';
    } else if (randomNum <= 30) {
        rewardNum = 1; rewardImgs[1].style.display = 'block';
    } else {
        rewardNum = 0; rewardImgs[0].style.display = 'block'; 
        rewardQuantMoney.innerHTML = numFormat.format(Math.round(rewardMoney));
        // Cмещение цены предмета
        if (rewardMoney >= 100000) rewardImgs[0].style.transform = 'translateX(-45px)';
        else if (rewardMoney >= 10000) rewardImgs[0].style.transform = 'translateX(-30px)';
        else if (rewardMoney >= 1000) rewardImgs[0].style.transform = 'translateX(-15px)';
        else rewardImgs[0].style.transform = 'translateX(0x)';
    }
}

