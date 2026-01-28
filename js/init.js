"use strict";
// SHOW LOCATION, CHAR AND OTHER ELEMENTS IN MAIN WINDOWS *********************************************************************************
function showLocation() {
    // Show location or picture on the board
    charLoc[openWindow[0]][openWindow[1]].style.display = 'block';
    // Init addToID
    let addToID;
    if (openWindow[0] < 4) addToID = openWindow[0] + '_' + openWindow[1];
    else addToID = openWindow[2];    
    // Init char elements 
    char = document.getElementById('char_' + addToID);
    r_arm = document.getElementById('r_arm_' + addToID); f_r_arm = document.getElementById('f_r_arm_' + addToID); 
        r_palm = document.getElementById('r_palm_' + addToID);
    l_arm = document.getElementById('l_arm_' + addToID); f_l_arm = document.getElementById('f_l_arm_' + addToID); 
        l_palm = document.getElementById('l_palm_' + addToID);
    r_leg = document.getElementById('r_leg_' + addToID); r_f_leg = document.getElementById('r_f_leg_' + addToID); 
        r_foot = document.getElementById('r_foot_' + addToID);
    l_leg = document.getElementById('l_leg_' + addToID); l_f_leg = document.getElementById('l_f_leg_' + addToID); 
        l_foot = document.getElementById('l_foot_' + addToID);
    hba = document.getElementById('hba_' + addToID); head = document.getElementById('face_' + addToID); 
    r_low_eyelid = document.getElementById('r-low-eyelid_' + addToID); r_up_eyelid = document.getElementById('r-up-eyelid_' + addToID);
    l_low_eyelid = document.getElementById('l-low-eyelid_' + addToID); l_up_eyelid = document.getElementById('l-up-eyelid_' + addToID);
    r_pupil = document.getElementById('r-pupil_' + addToID); l_pupil = document.getElementById('l-pupil_' + addToID);
    // Mouth start
    mouthsStart = document.getElementById('mouths-joy_' + addToID); 
    mouth_start = [document.getElementById('mouth-joy1_' + addToID),document.getElementById('mouth-joy2_' + addToID),document.getElementById('mouth-joy3_' + addToID),document.getElementById('mouth-joy4_' + addToID),document.getElementById('mouth-joy5_' + addToID)];
    // Mouth two 
    if (openWindow[0] == 2) mouthTwo = [document.getElementById('mouth-two1_' + addToID),document.getElementById('mouth-two2_' + addToID)];
    else mouthTwo = document.getElementById('mouth-two_' + addToID); 
    // Calling the changeJoyBar() function from the entertainment menu in game.js 
    changeJoyBar(); 
    // Icon show elem click 1-money, 2-stm, 3-joy, 4-study exp 
    showElemClick[openWindow[2]].style.display = 'block';
    // Info elements group main wind 
    showInfoElemGroup = document.getElementById('show_elem-main_wind_' + openWindow[2]);
    // showInfoElemGroup.style.opacity = 1;
    // Info stars elements
    showInfoElem = [document.getElementById('show_exp_elem-main_wind_' + openWindow[2]), document.getElementById('show_money_elem-main_wind_' + openWindow[2]), document.getElementById('show_joy_elem-main_wind_' + openWindow[2]), document.getElementById('show_stm_elem-main_wind_' + openWindow[2])];
    showInfoElemQuant = [document.getElementById('quant-exp_elem-main_wind_' + openWindow[2]),document.getElementById('quant-money_elem-main_wind_' + openWindow[2]), document.getElementById('quant-joy_elem-main_wind_' + openWindow[2]),document.getElementById('quant-stm_elem-main_wind_' + openWindow[2])];
    showInfoElemClick = document.getElementById('quant-click_elem-main_wind_' + openWindow[2]);
    // Job plant ***************************************************************************************************************************
    if (openWindow[2] == 0) {
        startPosProgBars();
        if (joyNum == 30) {
            if (langNum == 1) joyBarExpK.innerHTML = 'Опыт работы x ' + 2;
            else if (langNum == 2) joyBarExpK.innerHTML = 'Exp Prof x ' + 2;
            else joyBarExpK.innerHTML = 'Job Exp x ' + 2;
        } else {
            if (langNum == 1) joyBarExpK.innerHTML = 'Опыт работы x ' + Math.floor(joyNum / 6) / 2;
            else if (langNum == 2) joyBarExpK.innerHTML = 'Exp Prof x ' + Math.floor(joyNum / 6) / 2;
            else joyBarExpK.innerHTML = 'Job Exp x ' + Math.floor(joyNum / 6) / 2;
        } // Changing profession data in job menu
        jobMenuData(openWindow[0], openWindow[1]);
        // Job lvl num and exp prog bar in main wind
        lvlGroup.style.display = 'block';
        lvlJobMain.innerHTML = jobLvlNum[openWindow[0]][openWindow[1]];
        // Display progress bar value
        // progressExp.value = jobExpNum[openWindow[0]][openWindow[1]]; progressExp.max = jobExpMaxNum[openWindow[0]][openWindow[1]];
        progressExp.style.width = jobExpNum[openWindow[0]][openWindow[1]] * 33.5 / jobExpMaxNum[openWindow[0]][openWindow[1]] + '%';
        // Transform-origin show info elements
        showInfoElem[0].style.transformOrigin = "60% 55%"; showInfoElem[1].style.transformOrigin = "25% 52%";
        showInfoElem[2].style.transformOrigin = "85% 60%"; showInfoElem[3].style.transformOrigin = "50% 60%";
        // Btn opacity=0.3 in job menu
        btnsJobMenu[openWindow[0]][openWindow[1]].style.opacity = '0.3';    
        // Assignment dataChange function 
        dataChange = dataChange_0;
        // Factory locations ******************************************************************
        if (openWindow[0] == 0 && openWindow[1] == 0) {
            speedFlag = true;
            // Tr.-or. char elements
            char.style.transformOrigin = "798.6px 662.54px";
            r_leg.style.transformOrigin = "1106.63px 669.96px"; r_f_leg.style.transformOrigin = "1108.11px 765.51px"; 
                r_foot.style.transformOrigin = "1123.42px 860.24px";
            l_leg.style.transformOrigin = "1076.88px 666.89px"; l_f_leg.style.transformOrigin = "1067.97px 760.78px"; 
                l_foot.style.transformOrigin = "1075.56px 855.17px";
            // Translate mes main wind
            mesMainWindX = 92; mesMainWindY = -50;
            // Assignment of char movement functions
            movePos4Func = movePos4_0_0;
        } else if (openWindow[0] == 0 && openWindow[1] == 1) {
            speedFlag = true;
            // Init start pos elements
            boxX = 0; posBox = 0; posArm_0_1 = false; moveArmFlag = -1;
            boxesGroup_0_1.style.transform = 'translateX(' + boxX + 'px)';
            check_box.style.display = 'none'; 
            l_pistol.style.display = 'block'; r_pistol.style.display = 'none'; 
            // Tr.-or. char elements
            char.style.transformOrigin = "1083.18px 704.05px";
            r_arm.style.transformOrigin = "1043.95px 592.57px"; f_r_arm.style.transformOrigin = "1037.86px 671.95px"; 
            l_arm.style.transformOrigin = "1123.19px 592.57px"; f_l_arm.style.transformOrigin = "1126.61px 671.59px"; 
            // Translate mes main wind
            mesMainWindX = 95; mesMainWindY = 0;
            // Assignment of char movement functions
            movePos4Func = movePos4_0_1;
        } else if (openWindow[0] == 0 && openWindow[1] == 2) {
            speedFlag = true;
            // Tr.-or. char elements
            char.style.transformOrigin = "960.63px 698.81px"; f_l_arm.style.transformOrigin = "1053.77px 644.97px"; 
            r_leg.style.transformOrigin = "945.85px 713.4px"; r_f_leg.style.transformOrigin = "944.38px 808.95px"; 
                r_foot.style.transformOrigin = "929.06px 903.68px";
            l_leg.style.transformOrigin = "975.6px 710.33px"; l_f_leg.style.transformOrigin = "984.51px 804.22px"; 
                l_foot.style.transformOrigin = "976.93px 898.61px";
            // Translate mes main wind
            mesMainWindX = -25; mesMainWindY = 11;
            // Assignment of char movement functions
            movePos4Func = movePos4_0_2;
        } else if (openWindow[0] == 0 && openWindow[1] == 3) {
            // Tr.-or. char elements
            r_arm.style.transformOrigin = "1010.35px 575.9px"; f_r_arm.style.transformOrigin = "966.17px 642.13px"; 
            l_arm.style.transformOrigin = "933.93px 554.96px"; f_l_arm.style.transformOrigin = "917.18px 631.99px"; 
            char.style.transformOrigin = "927.24px 669.14px"; head.style.transformOrigin = "974.03px 533.5px";
            // Translate mes main wind
            mesMainWindX = -40; mesMainWindY = -20;
            // Assignment of char movement functions
            movePos1Func = movePos1_0_3;
            movePos2Func = movePos2_0_3;
            movePos3Func = movePos3_0_3;
            movePos4Func = movePos4_0_3;
        } else if (openWindow[0] == 0 && openWindow[1] == 4) {
            // Tr.-or. char elements
            l_arm.style.transformOrigin = "981.42px 527.31px"; f_l_arm.style.transformOrigin = "976.44px 606.21px"; 
            l_palm.style.transformOrigin = "964.85px 673.1px";
            // Translate mes main wind
            mesMainWindX = -10; mesMainWindY = -50;
            // Assignment of char movement functions
            movePos1Func = movePos1_0_4;
            movePos2Func = movePos2_0_4;
            movePos4Func = movePos4_0_4;
        } 
        // Job cafe *************************************************************************
        else if (openWindow[0] == 1 && openWindow[1] == 0) {
            speedFlag = true;
            // Tr.-or. char elements
            char.style.transformOrigin = "986.69px 632.78px"; r_arm.style.transformOrigin = "1034.03px 548.58px"; 
            r_leg.style.transformOrigin = "1004.68px 670.69px"; r_f_leg.style.transformOrigin = "1006.16px 766.25px"; 
                r_foot.style.transformOrigin = "1021.48px 860.97px";
            l_leg.style.transformOrigin = "974.94px 667.62px"; l_f_leg.style.transformOrigin = "966.03px 761.51px"; 
                l_foot.style.transformOrigin = "973.61px 855.9px";
            // Translate mes main wind
            mesMainWindX = -30; mesMainWindY = -40;
            // Assignment of char movement functions
            movePos4Func = movePos4_1_0;
        } else if (openWindow[0] == 1 && openWindow[1] == 1) {  
            speedFlag = true;
            // Tr.-or. char elements
            char.style.transformOrigin = "1176.68px 616.93px";
            head.style.transformOrigin = "1175.98px 524.01px"; r_arm.style.transformOrigin = "1129.75px 555.31px";
            l_arm.style.transformOrigin = "1208.99px 555.31px"; f_l_arm.style.transformOrigin = "1277.09px 595.49px"; 
                l_palm.style.transformOrigin = "1335.79px 561.32px"; 
            // Translate mes main wind
            mesMainWindX = 170; mesMainWindY = -40;
            // Assignment of char movement functions
            movePos2Func = movePos2_1_1;
            movePos4Func = movePos4_1_1;
        } else if (openWindow[0] == 1 && openWindow[1] == 2) {
            speedFlag = true;
            // Init start position char and loc elem
            fryingPanChar.style.display = 'none'; fryingPan2.style.display = 'block';
            l_arm.style.transform = 'rotate(-7deg)'; f_l_arm.style.transform = 'rotate(-50deg)';
            meat.style.transform = 'translateY(' + meetY + 'px) rotate(' + meatRotNum + 'deg)';
            f_r_arm2.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
            r_arm.style.display = 'none'; r_arm2.style.display = 'block';
            // Tr.-or. char elements
            r_arm.style.transformOrigin = "963.68px 566px"; f_r_arm.style.transformOrigin = "969.78px 645.37px"; 
            r_arm2.style.transformOrigin = "963.68px 566px"; f_r_arm2.style.transformOrigin = "925.38px 635.78px";
            l_arm.style.transformOrigin = "884.45px 566px"; f_l_arm.style.transformOrigin = "868.25px 643.35px"; 
            r_leg.style.transformOrigin = "934.33px 684.47px"; r_f_leg.style.transformOrigin = "935.81px 783.66px"; 
                r_foot.style.transformOrigin = "951.13px 877.79px";
            l_leg.style.transformOrigin = "904.59px 685.04px"; l_f_leg.style.transformOrigin = "895.68px 778.92px"; 
                l_foot.style.transformOrigin = "903.26px 873.32px";
            char.style.transformOrigin = "917px 633.47px"; meat.style.transformOrigin = "745.81px 653.38px";
            // Translate mes main wind
            mesMainWindX = -90; mesMainWindY = -50;
            // Assignment of char movement functions
            movePos1Func = movePos1_1_2;
            movePos2Func = movePos2_1_2;
            movePos3Func = movePos3_1_2;
            movePos4Func = movePos4_1_2;
        } else if (openWindow[0] == 1 && openWindow[1] == 3) {
            // Tr.-or. char elements
            r_arm.style.transformOrigin = "1010.35px 575.9px"; f_r_arm.style.transformOrigin = "966.17px 642.13px"; 
            l_arm.style.transformOrigin = "933.93px 554.96px"; f_l_arm.style.transformOrigin = "917.18px 631.99px"; 
            char.style.transformOrigin = "927.24px 669.14px"; head.style.transformOrigin = "974.03px 533.5px";
            // Translate mes main wind
            mesMainWindX = -40; mesMainWindY = -20;
            // Assignment of char movement functions
            movePos1Func = movePos1_1_3;
            movePos2Func = movePos2_1_3;
            movePos3Func = movePos3_1_3;
            movePos4Func = movePos4_1_3;
        } else if (openWindow[0] == 1 && openWindow[1] == 4) {
            // Tr.-or. char elements
            l_arm.style.transformOrigin = "1061.98px 499.82px"; f_l_arm.style.transformOrigin = "1057px 578.72px"; 
            l_palm.style.transformOrigin = "1045.41px 645.62px";
            // Translate mes main wind
            mesMainWindX = 80; mesMainWindY = -60;
            // Assignment of char movement functions
            movePos1Func = movePos1_1_4;
            movePos2Func = movePos2_1_4;
            movePos4Func = movePos4_1_4;
        } 
    } 
    // House *****************************************************************************************************************************
    else if (openWindow[2] == 1) {
        changePosProgBars();
        // Transform-origin show info elements
        showInfoElem[1].style.transformOrigin = "15% 60%"; 
        showInfoElem[2].style.transformOrigin = "75% 55%";
        showInfoElem[3].style.transformOrigin = "50% 57%"; 
        // Btn opacity=0.3 in houses menu
        btnsHouseMenu[openWindow[1]].style.opacity = '0.3';
        // Assignment dataChange function 
        dataChange = dataChange_1;
        // Init location data and functions **********************************
        if (openWindow[0] == 2 && openWindow[1] == 0) {
            // Tr.-or. char elements
            r_arm.style.transformOrigin = "926.22px 591px"; f_r_arm.style.transformOrigin = "920.55px 670.41px"; 
                r_palm.style.transformOrigin = "926.55px 738.51px";
            l_arm.style.transformOrigin = "1005.44px 589.51px"; f_l_arm.style.transformOrigin = "1022.55px 666.72px"; 
                l_palm.style.transformOrigin = "1054px 726.88px";
            r_leg.style.transformOrigin = "956.9px 712.02px"; r_f_leg.style.transformOrigin = "1024.56px 779.51px"; 
                r_foot.style.transformOrigin = "1007.52px 873.94px";
            l_leg.style.transformOrigin = "987.55px 708.91px"; l_f_leg.style.transformOrigin = "1060.03px 769.25px"; 
                l_foot.style.transformOrigin = "1055.15px 863.82px";
            head.style.transformOrigin = "972.02px 559.53px"; char.style.transformOrigin = "987.55px 708.91px";
            // Translate mes main wind
            mesMainWindX = -25; mesMainWindY = 10;
            // Assignment of char movement functions
            movePos1Func = movePos1_2_0; 
            movePos2Func = movePos2_2_0; 
            movePos3Func = movePos3_2_0; 
            movePos4Func = movePos4_2_0;
        } else if (openWindow[0] == 2 && openWindow[1] == 1) {
            // Tr.-or. char elements
            l_arm.style.transformOrigin = "906px 564px"; f_l_arm.style.transformOrigin = "874.9px 491.3px"; 
            l_leg.style.transformOrigin = "1023.5px 591.5px"; l_f_leg.style.transformOrigin = "1078px 514.6px"; 
                l_foot.style.transformOrigin = "1138px 588px";
            // Translate mes main wind
            mesMainWindX = -250; mesMainWindY = 30;
            // Assignment of char movement functions
            movePos1Func = movePos1_2_1;
            movePos2Func = movePos2_2_1;
            movePos3Func = movePos3_2_1;
            movePos4Func = movePos4_2_1;
        } else if (openWindow[0] == 2 && openWindow[1] == 2) {
            // Tr.-or. char elements
            char.style.transformOrigin = "1042.69px 663.55px";
            r_arm.style.transformOrigin = "925.03px 637.7px"; f_r_arm.style.transformOrigin = "989.45px 684.47px"; 
            r_leg.style.transformOrigin = "1041.67px 684.24px"; r_f_leg.style.transformOrigin = "1122.8px 734.84px"; 
            // Translate mes main wind
            mesMainWindX = -155; mesMainWindY = 10;
            // Assignment of char movement functions
            movePos1Func = movePos1_2_2;
            movePos2Func = movePos2_2_2;
            movePos3Func = movePos3_2_2;
            movePos4Func = movePos4_2_2;
        } else if (openWindow[0] == 2 && openWindow[1] == 3) {
            // Tr.-or. char elements
            head.style.transformOrigin = "1090.42px 579.34px";
            f_r_arm.style.transformOrigin = "1031.02px 681.64px"; 
            l_arm.style.transformOrigin = "1051.08px 570.41px"; f_l_arm.style.transformOrigin = "1040.4px 492.07px"; 
            l_leg.style.transformOrigin = "964.46px 654.51px"; l_f_leg.style.transformOrigin = "878.11px 616.58px"; 
            // Translate mes main wind
            mesMainWindX = 55; mesMainWindY = 0;
            // Assignment of char movement functions
            movePos1Func = movePos1_2_3;
            movePos2Func = movePos2_2_3;
            movePos3Func = movePos3_2_3;
            movePos4Func = movePos4_2_3;
        } else if (openWindow[0] == 2 && openWindow[1] == 4) {
            // Tr.-or. char elements
            head.style.transformOrigin = "1006.37px 558.79px";
            r_arm.style.transformOrigin = "1006.51px 614.35px"; f_r_arm.style.transformOrigin = "1073.8px 656.91px"; 
            l_leg.style.transformOrigin = "874.66px 630.94px"; l_f_leg.style.transformOrigin = "788.96px 591.56px"; 
            // Translate mes main wind
            mesMainWindX = -20; mesMainWindY = -20;
            // Assignment of char movement functions
            movePos1Func = movePos1_2_4;
            movePos2Func = movePos2_2_4;
            movePos3Func = movePos3_2_4;
            movePos4Func = movePos4_2_4;
        }
    } 
    // Entert ***********************************************************************************************************************
    else if (openWindow[2] == 2) {
        changePosProgBars();
        // Transform-origin show info elements
        showInfoElem[1].style.transformOrigin = "15% 60%"; 
        showInfoElem[2].style.transformOrigin = "75% 55%";
        showInfoElem[3].style.transformOrigin = "50% 57%"; 
        // Btn opacity=0.3 in entert menu
        btnsEntertMenu[openWindow[1]].style.opacity = '0.3';
        // Assignment dataChange function 
        dataChange = dataChange_2;
        // Init location data and functions **********************************
        if (openWindow[0] == 3 && openWindow[1] == 0) {
            // Tr.-or. char elements
            r_arm.style.transformOrigin = "1108.2px 530.88px"; head.style.transformOrigin = "1061.97px 499.58px"; 
            // Translate mes main wind
            mesMainWindX = 50; mesMainWindY = -57;
            // Assignment of char movement functions
            movePos1Func = movePos1_3_0;
            movePos2Func = movePos2_3_0;
            movePos3Func = movePos3_3_0;
            movePos4Func = movePos4_3_0;
        } else if (openWindow[0] == 3 && openWindow[1] == 1) {
            // Tr.-or. char elements
            r_arm.style.transformOrigin = "1008.47px 507.76px"; f_r_arm.style.transformOrigin = "1002.49px 587.14px"; 
            l_arm.style.transformOrigin = "929.23px 507.76px"; f_l_arm.style.transformOrigin = "913.03px 585.17px"; 
            r_leg.style.transformOrigin = "979.11px 629.86px"; r_f_leg.style.transformOrigin = "980.59px 725.42px"; 
                r_foot.style.transformOrigin = "995.91px 820.14px";
            l_leg.style.transformOrigin = "949.37px 626.79px"; l_f_leg.style.transformOrigin = "940.46px 720.69px"; 
                l_foot.style.transformOrigin = "948.04px 815.08px";
            hba.style.transformOrigin = "953.03px 619.7px"; head.style.transformOrigin = "962.23px 476.46px"; 
            // Init start position char and loc elem
            hba_rotNum = 0; hba.style.transform = 'rotate(' + hba_rotNum + 'deg)'; 
            // Translate mes main wind
            mesMainWindX = -40; mesMainWindY = -57;
            // Assignment of char movement functions
            movePos2Func = movePos2_3_1;
            movePos4Func = movePos4_3_1;
        } else if (openWindow[0] == 3 && openWindow[1] == 2) {
            speedFlag = true;
            // Change height mainWindow
            // mainWindow.setAttribute('viewBox', '0 0 1920 4780');
            // Tr.-or. char elements
            r_f_leg.style.transformOrigin = "854.53px 669.4px"; l_f_leg.style.transformOrigin = "820.09px 655.98px";
            // Translate mes main wind
            mesMainWindX = -90; mesMainWindY = -57;
            // Assignment of char movement functions
            movePos2Func = movePos2_3_2;
            movePos4Func = movePos4_3_2;
        } else if (openWindow[0] == 3 && openWindow[1] == 3) {
            // Tr.-or. char elements
            r_arm.style.transformOrigin = "827.08px 648.67px"; f_r_arm.style.transformOrigin = "887.23px 700.83px"; 
                r_palm.style.transformOrigin = "953.85px 716.15px";
            head.style.transformOrigin = "825.49px 594.37px"; 
            // Translate mes main wind
            mesMainWindX = -235; mesMainWindY = 30;
            // Assignment of char movement functions
            movePos1Func = movePos1_3_3;
            movePos2Func = movePos2_3_3;
            movePos3Func = movePos3_3_3;
            movePos4Func = movePos4_3_3;
        } else if (openWindow[0] == 3 && openWindow[1] == 4) {
            // Tr.-or. char elements
            char.style.transformOrigin = "975.5px 598.67px";
            r_arm.style.transformOrigin = "855.1px 569.92px"; f_r_arm.style.transformOrigin = "905.19px 631.8px"; 
            l_arm.style.transformOrigin = "900.86px 505.23px"; f_l_arm.style.transformOrigin = "971.76px 540.31px"; 
            r_leg.style.transformOrigin = "971.75px 616.47px"; r_f_leg.style.transformOrigin = "1067.13px 622.35px"; 
            l_leg.style.transformOrigin = "986.41px 590.41px"; l_f_leg.style.transformOrigin = "1078.4px 569.59px"; 
            // Translate mes main wind
            mesMainWindX = -200; mesMainWindY = -40;
            // Assignment of char movement functions
            movePos2Func = movePos2_3_4;
            movePos4Func = movePos4_3_4;
        }
    }
    // Study **************************************************************************************************************************
    else if (openWindow[2] == 3) {
        startPosProgBars();
        if (joyNum == 30) {
            if (langNum == 1) joyBarExpK.innerHTML = 'Опыт обучения x ' + 2;
            else if (langNum == 2) joyBarExpK.innerHTML = 'Exp de Estudo x ' + 2;
            else joyBarExpK.innerHTML = 'Study Exp x ' + 2;
        } else {
            if (langNum == 1) joyBarExpK.innerHTML = 'Опыт обучения x ' + Math.floor(joyNum / 6) / 2;
            else if (langNum == 2) joyBarExpK.innerHTML = 'Exp de Estudo x ' + Math.floor(joyNum / 6) / 2;
            else joyBarExpK.innerHTML = 'Study Exp x ' + Math.floor(joyNum / 6) / 2;
        } // Show study location 
        studyLoc.style.display = 'block';
        studyName[openWindow[0]-4][openWindow[1]].style.display = 'block';
        // Name work on border
        borderWorkName.innerHTML = studyJobName[openWindow[0]-4][openWindow[1]][langNum];
        // Display progress bar value
        // progressExp.value = studyExpNum[openWindow[0]-4][openWindow[1]]; progressExp.max = studyExpMaxNum[openWindow[0]-4][openWindow[1]];
        progressExp.style.width = studyExpNum[openWindow[0]-4][openWindow[1]] * 33.5 / studyExpMaxNum[openWindow[0]-4][openWindow[1]] + '%';
        // Transform-origin show info elements
        showInfoElem[0].style.transformOrigin = "60% 55%"; showInfoElem[1].style.transformOrigin = "25% 52%";
        showInfoElem[2].style.transformOrigin = "85% 60%"; showInfoElem[3].style.transformOrigin = "50% 60%";
        // Btn opacity=0.3 in study menu
        btnsStudyMenu[openWindow[0]-4][openWindow[1]].style.opacity = '0.3'; 
        // Assignment dataChange function  
        dataChange = dataChange_3; 
        // Tr.-or. char elements
        r_arm.style.transformOrigin = "677.44px 538.72px"; f_r_arm.style.transformOrigin = "693.72px 616.64px";
            r_palm.style.transformOrigin = "760.75px 630.09px";
        head.style.transformOrigin = "723.67px 507.42px";
        // Assignment of char movement functions
        movePos2Func = movePos2_3;
        movePos4Func = movePos4_3;
        // Translate mes main wind
        mesMainWindX = -283; mesMainWindY = -57;
    } 
    // Start position char elements ****************************************************************************************
    char_x = 0; char_y = 0; char_rotNum = 0;
    head_rotNum = 0;
    r_arm_rotNum = 0; f_r_arm_rotNum = 0; r_palm_rotNum = 0;
    l_arm_rotNum = 0; f_l_arm_rotNum = 0; l_palm_rotNum = 0;
    l_leg_rotNum = 0; f_l_leg_rotNum = 0; l_foot_rotNum = 0;
    r_leg_rotNum = 0; f_r_leg_rotNum = 0; r_foot_rotNum = 0;
    // Start position char elements char_x = 0, char_y = 0,
    char.style.transform = 'rotate(' + char_rotNum + 'deg) translate(' + char_x + 'px, ' + char_y + 'px)'; 
    head.style.transform = 'rotate(' + head_rotNum + 'deg)'; 
    r_arm.style.transform = 'rotate(' + r_arm_rotNum + 'deg)'; f_r_arm.style.transform = 'rotate(' + f_r_arm_rotNum + 'deg)';
        r_palm.style.transform = 'rotate(' + r_palm_rotNum + 'deg)';
    l_arm.style.transform = 'rotate(' + l_arm_rotNum + 'deg)'; f_l_arm.style.transform = 'rotate(' + f_l_arm_rotNum + 'deg)';
        l_palm.style.transform = 'rotate(' + l_palm_rotNum + 'deg)';
    r_leg.style.transform = 'rotate(' + r_leg_rotNum + 'deg)'; r_f_leg.style.transform = 'rotate(' + f_r_leg_rotNum + 'deg)';
        r_foot.style.transform = 'rotate(' + r_foot_rotNum + 'deg)';
    l_leg.style.transform = 'rotate(' + l_leg_rotNum + 'deg)'; l_f_leg.style.transform = 'rotate(' + f_l_leg_rotNum + 'deg)';
        l_foot.style.transform = 'rotate(' + l_foot_rotNum + 'deg)';
    // Pupils in start pos
    r_pupil.style.transform = "translate(0px, 0px)"; l_pupil.style.transform = "translate(0px, 0px)";
    mesMainWind.style.transform = 'translate(' + mesMainWindX + 'px, ' + mesMainWindY + 'px)';
    // Increase countShowMesRate *******************************************************************************************
    if (countShowMesRate > 0) {
        countShowMesRate += 1;
        window.localStorage.setItem("countShowMesRateKey4", countShowMesRate); 
    } // Increase interstitial count ***************************************************************************************
    intrstCount += 1; 
}
function changePosProgBars() { 
    joyBarExpK.style.display = 'none'; 
    expGroup.style.display = 'none';
    moneyMainGroup.style.transform = 'translateY(73.44px)';
    stmGroup.style.transform = 'translateY(-73.44px)'; stmIconMainWind.style.transform = 'translateY(-73.44px)';
    joyGroup.style.transform = 'translateY(-73.44px)'; joyIconMainWind.style.transform = 'translateY(-73.44px)';
    groupShowElemClick.style.transform = 'translateY(-73.44px)';
}
function startPosProgBars() { 
    joyBarExpK.style.display = 'block';
    expGroup.style.display = 'block';
    moneyMainGroup.style.transform = 'translateY(0px)';
    stmGroup.style.transform = 'translateY(0px)'; stmIconMainWind.style.transform = 'translateY(0px)';
    joyGroup.style.transform = 'translateY(0px)'; joyIconMainWind.style.transform = 'translateY(0px)';
    groupShowElemClick.style.transform = 'translateY(0px)';
}


// Hide location, char and other elements and data in main window ***************************************************************************
function hideLocation() {
    speedFlag = false; 
    dataChangeFlag = false;
    timeLocCount = 0;
    if (mesTimer) {
        clearTimeout(mesTimer);
        mesTimer = false;
    } // Hide location with elem click in main wind
    charLoc[openWindow[0]][openWindow[1]].style.display = 'none';
    showElemClick[openWindow[2]].style.display = 'none';
    // Hide mes in main wind
    if (mesMainWind.style.display == 'block') {
        mesMainWindKind.forEach(function(item) {item.style.display = 'none';});
        mesMainWind.style.display = 'none';
    } // Location features
    if (openWindow[2] == 0) {
        btnsJobMenu[openWindow[0]][openWindow[1]].style.opacity = '0';
        lvlGroup.style.display = 'none';
    } else if (openWindow[2] == 1) btnsHouseMenu[openWindow[1]].style.opacity = '0'; 
    else if (openWindow[2] == 2) btnsEntertMenu[openWindow[1]].style.opacity = '0';
    else if (openWindow[2] == 3) {
        btnsStudyMenu[openWindow[0]-4][openWindow[1]].style.opacity = '0';
        studyLoc.style.display = 'none';
        studyName[openWindow[0]-4][openWindow[1]].style.display = 'none';
        // Так же скрывать картинки на доске
    } // Stop anim info stars
    if (showInfoElemIntrvl) cancelAnimationFrame(showInfoElemIntrvl);
    showInfoElemGroup.style.opacity = '0';
}

