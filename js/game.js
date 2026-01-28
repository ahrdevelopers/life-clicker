"use strict";
// GAME DATA ######################################################################################################################################
// Characters and locations 
const charLoc = [
    [document.getElementById('plant_1'),document.getElementById('plant_2'),document.getElementById('plant_3'),
        document.getElementById('plant_4'),document.getElementById('plant_5')],
    [document.getElementById('cafe_1'),document.getElementById('cafe_2'),document.getElementById('cafe_3'),
        document.getElementById('cafe_4'),document.getElementById('cafe_5')],
    [document.getElementById('house_1'),document.getElementById('house_2'),document.getElementById('house_3'),
        document.getElementById('house_4'),document.getElementById('house_5')],
    [document.getElementById('entert_1'),document.getElementById('entert_2'),document.getElementById('entert_3'),
        document.getElementById('entert_4'),document.getElementById('entert_5')],
    [document.getElementById('border-worker'),document.getElementById('border-master'),document.getElementById('border-foreman'),
        document.getElementById('border-plant_owner')],
    [document.getElementById('border-barista'),document.getElementById('border-chef'),document.getElementById('border-cafe_owner'),
        document.getElementById('border-cafe_chain_owner')],   
],
studyLoc = document.getElementById('study'),
// Click area
clickAreaMA = document.getElementById('game-click-area'),
clickAreaMainWind = document.getElementById('click_area-main_wind'),
// Bar job or study
expGroup = document.getElementById('exp-group'), progressExp = document.getElementById('progress-exp'),
// Group lvl in main window for job locations 
lvlGroup = document.getElementById('job_lvl_group'),
lvlJobMain = document.getElementById('lvl-job-main'),
// Show elem and quant click main wind
groupShowElemClick = document.getElementById('group-show_elem_click'),
showElemClick = [document.getElementById('money-elem_click'),document.getElementById('stm-elem_click'),
    document.getElementById('joy-elem_click'),document.getElementById('study-elem_click')],
quantShowElemClick = document.getElementById('quant-show_elem_click');
let showElemClickNum = 0,
// Count to show info stars one time in 5 sec
timeLocCount = 0,
// Single click flag
clickFlag = false,
// Флаг недопуска кликов во время плавного появления и исчезновения сообщений
mesClickFlag = false,
// Флаг завершения изменений данных
dataChangeFlag = false,
// Интервал появления звезд инфы в гл окне
dataChangeIntrvl = false, 
// Таймер отмены действий по клику
doubleMoveCharTimer = false, 
// Character movement interval
charMoveIntrvl = 0,
// Счетчик движений чара по кликам
countMoveChar = 0,
// Позиция чара при движении
posChar = 1,
// Coef double speed and flag
speedK = 1, speedFlag = false,
// Нажатый элемент
targetElem,
// Char elements
char, hba, head, 
r_arm, f_r_arm, r_palm, 
l_arm, f_l_arm, l_palm, 
r_leg, r_f_leg, r_foot, 
l_leg, l_f_leg, l_foot, 
r_low_eyelid, r_up_eyelid, r_pupil,
l_low_eyelid, l_up_eyelid, l_pupil, 
mouthsStart, mouth_start, mouthTwo,
// Углы поворотов и смещения элементов чара 
char_x, char_y, char_rotNum,
hba_rotNum, head_rotNum,
r_arm_rotNum, f_r_arm_rotNum, r_palm_rotNum,
l_arm_rotNum, f_l_arm_rotNum, l_palm_rotNum,
l_leg_rotNum, f_l_leg_rotNum, l_foot_rotNum,
r_leg_rotNum, f_r_leg_rotNum, r_foot_rotNum,
// Change game data function 
dataChange,
// Function move char 
movePos1Func, movePos2Func, movePos3Func, movePos4Func,
// AdMob data
intrstFailFlag, rewardFailFlag,
// Transition counter between locations before showing interstitial ads
intrstCount = 0,
// Show or no ads
showAdFlag = false,
adNameFlag;



// MAIN WINDOW MA #################################################################################################################################
const mainWindow = document.getElementById('game-main-window'),

// Money data **********************************************************************************************************************************
numFormat = new Intl.NumberFormat(),
moneyMainGroup = document.getElementById('money-main_wind'),
moneyMainQuant = document.getElementById('quant-money-main_wind');
// Display money quantity
let moneyNum; 
if (window.localStorage.getItem("moneyKey4") !== null) moneyNum = +window.localStorage.getItem("moneyKey4"); 
else moneyNum = 0;
moneyMainQuant.innerHTML = numFormat.format(Math.round(moneyNum)); 

// Info elements groups main wind **************************************************************************************************************
let showInfoElemGroup, showInfoElem, showInfoElemQuant, showInfoElemClick;

// Mes Lvl Up **********************************************************************************************************************************
const mesLvlUp = document.getElementById('mes_lvl_up'),
mesLvlUpSp = document.getElementById('lvlup_sp_num');
let mesLvlUpSpNum = 0;

// Mes main wind money, stm and joy ***********************************************************************************************************
const mesMainWind = document.getElementById('mes-main_wind'),
mesFillMainWind = document.querySelectorAll('.fill_mes-main_wind'),
mesMainWindKind = [document.getElementById('mes_stm_img-main_wind'),document.getElementById('mes_joy_img-main_wind'),document.getElementById('mes_money_img-main_wind'),document.getElementById('mes_study_img-main_wind')],
mesFullBattery = [document.getElementById('mes_img-full_stm'),document.getElementById('mes_img-full_joy')],
mesTextMainWind = document.getElementById('mes_text-main_wind');
let mesMainWindX = 0, mesMainWindY = 0;

function showMesMainWind(fillCol, strokeCol, numMes) {
    // Show mes
    mesMainWind.style.transform = 'translate(' + mesMainWindX + 'px, ' + mesMainWindY + 'px)';
    slowShowMes(mesMainWind); 
    mesFillMainWind.forEach(function(item) {item.style.fill = fillCol});
    mesFillMainWind.forEach(function(item) {item.style.stroke = strokeCol});
    mesMainWindKind[numMes].style.display = 'block';
    if (fillCol == '#8CD375') {
        if (numMes == 3) {
            if (langNum == 1) mesTextMainWind.innerHTML = 'Завершено';
            else if (langNum == 2) mesTextMainWind.innerHTML = 'Concluído';
            else mesTextMainWind.innerHTML = 'Completed';
            mesTextMainWind.style.fontSize = '48px';
        } else {
            if (langNum == 1) {mesTextMainWind.innerHTML = 'Восстановлено'; mesTextMainWind.style.fontSize = '40px';}
            else if (langNum == 2) {mesTextMainWind.innerHTML = 'Restaurado'; mesTextMainWind.style.fontSize = '48px';}
            else {mesTextMainWind.innerHTML = 'Restored'; mesTextMainWind.style.fontSize = '48px';}
        } mesTextMainWind.style.fill = '#418435';
        if (numMes < 2) mesFullBattery[numMes].style.display = 'block';
    } else {
        if (langNum == 1) {mesTextMainWind.innerHTML = 'Недостаточно'; mesTextMainWind.style.fontSize = '42px';}
        else if (langNum == 2) {mesTextMainWind.innerHTML = 'Não o suficiente'; mesTextMainWind.style.fontSize = '38px';}
        else {mesTextMainWind.innerHTML = 'Not enough'; mesTextMainWind.style.fontSize = '48px';}
        mesTextMainWind.style.fill = '#874D36';
        if (numMes < 2) mesFullBattery[numMes].style.display = 'none';
    }
}




// MESSAGES MA #################################################################################################################################
const messagesMA = document.getElementById('game-messages'),

// Tutorial mes *****************************************************************************************************************************
mesTutorialMA = document.getElementById('mes-start'), 
btnsTutorial = document.getElementById('btns-tutorial'), 
imgCloseTutorial = document.getElementById('img_exit_tutorial'), imgForwardTutorial = document.getElementById('img_forward_tutorial'),
mesTutorial = [document.getElementById('start_mes_1'),document.getElementById('start_mes_2'),document.getElementById('start_mes_3'),
    document.getElementById('start_mes_4'),document.getElementById('start_mes_5'),document.getElementById('start_mes_6'),
    document.getElementById('start_mes_7'),document.getElementById('start_mes_8'),document.getElementById('start_mes_9'),
    document.getElementById('start_mes_10'),document.getElementById('start_mes_11'),document.getElementById('start_mes_12')],
windCloseTutorial = document.getElementById('start_mes_close'), numTutorialElem = document.getElementById('num-start_mes');
let numTutorial = 0, // Номер показываемого сообщения
finishTutorialFlag; // Show tutorial flag
if (window.localStorage.getItem("finishTutorialKey4") !== null) finishTutorialFlag = +window.localStorage.getItem("finishTutorialKey4");  
else finishTutorialFlag = 0;
function upDownBtnsTutorial() {
	switch (numTutorial) {
		case 0: btnsTutorial.style.WebkitTransform = 'translate(0px, 0px)'; break;
		case 1: btnsTutorial.style.WebkitTransform = 'translate(' + -(w_left_hide / 2) + '%, -64.8px)'; break;
		case 2: btnsTutorial.style.WebkitTransform = 'translate(' + -(w_left_hide / 2) + '%, -64.8px'; break;
		case 3: btnsTutorial.style.WebkitTransform = 'translate(' + -(w_left_hide / 2) + '%, -64.8px)'; break;
		case 4: btnsTutorial.style.WebkitTransform = 'translate(' + -(w_left_hide / 2) + '%, -64.8px)'; break;
		case 5: btnsTutorial.style.WebkitTransform = 'translate(' + (w_left_hide / 2) + '%, 0px)'; break;
		case 6: btnsTutorial.style.WebkitTransform = 'translate(' + (w_left_hide / 2) + '%, -64.8px)'; break;
		case 7: btnsTutorial.style.WebkitTransform = 'translate(' + (w_left_hide / 2) + '%, -64.8px)'; break;
		case 8: btnsTutorial.style.WebkitTransform = 'translate(0px, 64.8px)'; break;
		case 9: btnsTutorial.style.WebkitTransform = 'translate(0px, 64.8px)'; break;
        case 10: btnsTutorial.style.WebkitTransform = 'translate(0px, 64.8px)'; break;
        case 11: btnsTutorial.style.WebkitTransform = 'translate(0px, 64.8px)'; break;
	}
}
function closeTutorialFunc() {
	btnsTutorial.style.display = 'none';
	mesTutorial[numTutorial].style.display = 'none'; 
	mesTutorialMA.style.display = 'none'; messagesMA.style.display = 'none'; 
}
// Обработчики сообщений 
mesTutorialMA.addEventListener(clickDownEvent, btnsStartFunc, false); mesTutorialMA.addEventListener(clickMoveEvent, btnsMoveFunc, false);
mesTutorialMA.addEventListener(clickUpEvent, mesTutorialFunc, false);

function mesTutorialFunc(event) {
    if (!moveFlag && !mesClickFlag) {
        switch (event.target.id) {
            // Пропуск обучения
            case 'btn-skip_tutorial': 
                btnsTutorial.style.display = 'none'; mesTutorial[numTutorial].style.display = 'none'; 
                windCloseTutorial.style.display = 'block';
            break;
            // Окно подтверждения закрытия обучения
            case 'btn-start_mes_close': 
                finishTutorialFlag = 1; window.localStorage.setItem("finishTutorialKey4", finishTutorialFlag);
                slowHideMes(mesTutorialMA, messagesMA);
                contGame();
            break;
            case 'start_mes_not_close': 
                windCloseTutorial.style.display = 'none';
                mesTutorial[numTutorial].style.display = 'block'; btnsTutorial.style.display = 'block';
            break;
            // Кнопки меню в окнах обучения
            case 'btn-tutorial-jobs':
                mesTutorialMA.style.display = 'none'; messagesMA.style.display = 'none'; openMenu(0);
            break;
            case 'btn-tutorial-houses':
                mesTutorialMA.style.display = 'none'; messagesMA.style.display = 'none'; openMenu(1);
            break;
            case 'btn-tutorial-entertainment':
                mesTutorialMA.style.display = 'none'; messagesMA.style.display = 'none'; openMenu(2);
            break;
            case 'btn-tutorial-stadyind':
                mesTutorialMA.style.display = 'none'; messagesMA.style.display = 'none'; openMenu(3);
            break;
            case 'btn-tutorial-char':
                mesTutorialMA.style.display = 'none'; messagesMA.style.display = 'none'; openMenu(4);
            break;
            case 'btn-tutorial-shop':
                mesTutorialMA.style.display = 'none'; messagesMA.style.display = 'none'; openMenu(5);
            break;
            case 'btn-tutorial-options':
                mesTutorialMA.style.display = 'none'; messagesMA.style.display = 'none'; openMenu(6);
            break;
            // Переход между сообщений обучения
            case 'btn-forward_tutorial': 
                if (numTutorial < 11) {
                    mesTutorial[numTutorial].style.display = 'none';
                    numTutorial += 1; numTutorialElem.innerHTML = numTutorial + 1;
                    mesTutorial[numTutorial].style.display = 'block'; 					
                    if (numTutorial == 11) {
                        imgForwardTutorial.style.display = 'none'; 
                        imgCloseTutorial.style.display = 'block'; 
                    } // Смещение кнопок 
                    upDownBtnsTutorial();
                } else {
                    btnsTutorial.style.display = 'none'; mesTutorial[numTutorial].style.display = 'none'; 
                    windCloseTutorial.style.display = 'block';
                } 
            break;
            case 'btn-back-tutorial': 
                if (numTutorial > 0) {
                    mesTutorial[numTutorial].style.display = 'none'; 
                    if (numTutorial == 11) {
                        imgForwardTutorial.style.display = 'block'; 
                        imgCloseTutorial.style.display = 'none';
                    } numTutorial -= 1; 
                    numTutorialElem.innerHTML = numTutorial + 1;
                    mesTutorial[numTutorial].style.display = 'block';
                    // Смещение кнопок 
                    upDownBtnsTutorial();
                } 
            break;
        }
    }
}

// Reward mes *******************************************************************************************************************************
const mesReward = document.getElementById('mes-reward'), btnsMesReward = document.getElementById('btns-mes_reward'),
watchAdsMes = document.getElementById('watch-ads-mes'), waitAdsMes = document.getElementById('wait-ads-mes'),
rewardImgs = [document.getElementById('reward-money'),document.getElementById('book-1-reward'),document.getElementById('book-2-reward'),document.getElementById('book-3-reward'),document.getElementById('book-4-reward'),document.getElementById('book-5-reward')],
rewardQuantMoney = document.getElementById('reward-money-number');
// Деньги за видеорекламу, номер награды и флаг для продолжения игры после награды книги
let rewardMoney, rewardNum = null, contGameRewardFlag = false;
if (window.localStorage.getItem("rewardMoneyKey4") !== null) rewardMoney = +window.localStorage.getItem("rewardMoneyKey4");
else rewardMoney = 300;

// Обработчик событий сообщения предложения просмотра видеорекламы 
btnsMesReward.addEventListener(clickDownEvent, btnsStartFunc06, false);
btnsMesReward.addEventListener(clickMoveEvent, btnsMoveFunc06, false);
btnsMesReward.addEventListener(clickUpEvent, mesRewardFunc, false);

function mesRewardFunc(event) {
    if (!moveFlag && !mesClickFlag) {
        switch (event.target.id) {
            case 'btn-notwatch':
                slowHideMes(mesReward, messagesMA); rewardImgs[rewardNum].style.display = 'none'; 
                contGameReward(); // Continue game
            break;
            case 'btn-watch':
                // Показ видеорекламы
                // if (!rewardFailFlag) showRewardVideo(); // rewarded.show(); 
                if (gdsdk !== 'undefined' && gdsdk.preloadAd !== 'undefined') {
					gdsdk.showAd('rewarded').then(response => {
						// Ad process done. You can track "SDK_REWARDED_WATCH_COMPLETE" event if that event triggered, that means the user watched the advertisement completely, you can give reward there.
						adNameFlag = 'reward';
					}).catch(error => {
						// An error catched. Please don't give reward here.
					});
				}
            break;
        } event.target.style.opacity = '0.3';
    }
}
function contGameReward() {
    // Continue char move
    if (!dataChangeFlag && !dataChangeIntrvl) {
        dataChange(); 
        movePos4Func(); 
    } // Continue count show animal
    if (!showAnimalIntrvl) showAnimal();
}

// Rate mes **********************************************************************************************************************************
const mesRate = document.getElementById('mes-rate'),
btnsMesRate = document.getElementById('btns-mes_rate');
let countShowMesRate;
if (window.localStorage.getItem("countShowMesRateKey4") !== null) countShowMesRate = +window.localStorage.getItem("countShowMesRateKey4");
else countShowMesRate = 1;

// Обработчик событий сообщения оценки игры
btnsMesRate.addEventListener(clickDownEvent, btnsStartFunc06, false);
btnsMesRate.addEventListener(clickMoveEvent, btnsMoveFunc06, false);
btnsMesRate.addEventListener(clickUpEvent, mesRateFunc, false);

function mesRateFunc(event) {
    if (!moveFlag && !mesClickFlag) {
        switch (event.target.id) {
            case 'btn-rate-later':
                slowHideMes(mesRate, messagesMA);
                countShowMesRate = 1;
                window.localStorage.setItem("countShowMesRateKey4", countShowMesRate);
                // Продолжение действий чара
                contGame();
            break;
            case 'btn-rate-yes':
                slowHideMes(mesRate, messagesMA);
                countShowMesRate = 0;
                window.localStorage.setItem("countShowMesRateKey4", countShowMesRate);
                // Go to Google Play
                window.location.replace("https://play.google.com/store/apps/details?id=com.barsukstudio.lifeclicker");
                                         
            break;
        } event.target.style.opacity = '0.3';
    }
}

// Mes menu money, stm and joy ********************************************************************************************************************
let mesMenu = document.getElementById('mes-menu'),
mesMenuExit = document.getElementById('mes_menu-exit'),
mesFillMenu = document.getElementById('fill_mes-menu'),
mesMenuKind = [document.getElementById('mes_stm_img-menu'),document.getElementById('mes_joy_img-menu'),document.getElementById('mes_money_img-menu'),document.getElementById('mes_study_img-menu')],
mesFullBatteryMenu = [document.getElementById('mes_img-full_stm-menu'),document.getElementById('mes_img-full_joy-menu')],
mesTextMenu = document.getElementById('mes_text-menu');
let hideMesTime = false,
mesMenuNum;

function showMesMenu(fillCol, strokeCol, numMes) {
    mesMenuNum = numMes;
    messagesMA.style.display = 'block';
    mesMenu.style.display = 'block'; //slowShowMes(mesMenu, messagesMA); //
    mesFillMenu.style.fill = fillCol;
    mesFillMenu.style.stroke = strokeCol;
    mesMenuKind[numMes].style.display = 'block';
    if (fillCol == '#8CD375') {
        if (numMes == 3) {
            if (langNum == 1) mesTextMenu.innerHTML = 'Completed';
            else if (langNum == 2) mesTextMenu.innerHTML = 'Completed';
            else mesTextMenu.innerHTML = 'Completed';
        } else {
            if (langNum == 1) mesTextMenu.innerHTML = 'Restored';
            else if (langNum == 2) mesTextMenu.innerHTML = 'Restored';
            else mesTextMenu.innerHTML = 'Restored';
        } mesTextMenu.style.fill = '#418435';
        if (numMes < 2) mesFullBatteryMenu[numMes].style.display = 'block';
    } else {
        if (langNum == 1) mesTextMenu.innerHTML = 'Not enough';
        else if (langNum == 2) mesTextMenu.innerHTML = 'Not enough';
        else mesTextMenu.innerHTML = 'Not enough';
        mesTextMenu.style.fill = '#874D36';
        if (numMes < 2) mesFullBatteryMenu[numMes].style.display = 'none';
    } hideMesTime = setTimeout(function() {
        slowHideMes(mesMenu, messagesMA);
        mesMenuKind[numMes].style.display = 'none';
    }, 1000);
    if (!musikSoundFlag[1]) sound[1].play();
} 

// Event listener mes menu exit ********************************************************
mesMenuExit.addEventListener(clickDownEvent, startMesMenu); 
mesMenuExit.addEventListener(clickMoveEvent, moveMesMenu); 
mesMenuExit.addEventListener(clickUpEvent, endMesMenu);

function startMesMenu() {moveFlag = false}
function moveMesMenu() {
    if (isMobileFlag && !moveFlag) moveFlag = true;
}
function endMesMenu() {
    if (!moveFlag && !mesClickFlag) {
        clearTimeout(hideMesTime);
        slowHideMes(mesMenu, messagesMA);
        mesMenuKind[mesMenuNum].style.display = 'none';
    } 
}




// BUTTONS MENU #################################################################################################################################
// Кнопки и окна всех меню
const btns_menu_group = document.getElementById('btns-main_wind'), // Group all menu buttons
btnMenu = [document.getElementById('menu-jobs'),document.getElementById('menu-houses'),document.getElementById('menu-entertainment'),
    document.getElementById('menu-stadyind'),document.getElementById('menu-char'),document.getElementById('menu-shop'),
    document.getElementById('menu-options'),document.getElementById('exit-start_wind')],
menu_windows = [document.getElementById('game-menu-jobs'),document.getElementById('game-menu-houses'),
    document.getElementById('game-menu-entertaiment'),document.getElementById('game-menu-studying'),document.getElementById('game-menu-char'),document.getElementById('game-menu-shop'),document.getElementById('game-menu-options')],
// МО кнопки выхода из меню
exit_menu_MA = document.getElementById('game-exit-menu'), 
btnMenuExitGroup = document.getElementById('menu-exit'), btn_menu_exit = document.getElementById('btn-menu-exit');
// Номер открытого меню
let menuOpenNum = 7; 
//menuFlags = [false, false, false, false, false], // Флаги открытой или закрытой менюхи

// Event listener btns_menu_group ********************************************************************
btns_menu_group.addEventListener(clickDownEvent, btnsStartFunc03);
btns_menu_group.addEventListener(clickMoveEvent, btnsMoveFunc03);
btns_menu_group.addEventListener(clickUpEvent, btnsMenuEnter);

function btnsMenuEnter(event) {
    if (!moveFlag && !mesClickFlag) { // && !clickFlag
        if (!musikSoundFlag[1]) sound[0].play(); 
        switch (event.target.id) {
            case 'btn-menu-jobs': openMenu(0); break;
            case 'btn-menu-houses': openMenu(1); break;
            case 'btn-menu-entertainment': openMenu(2); break;
            case 'btn-menu-stadyind': openMenu(3); break;
            case 'btn-menu-char': openMenu(4); break;
            case 'btn-menu-shop': openMenu(5); break;
            case 'btn-menu-options': openMenu(6); break;
            case 'btn-exit-start_wind': openMenu(7); break;
        } event.target.style.opacity = '0';
    }   
}
function openMenu(num) {
    menuOpenNum = num;
    // Stop game
    stopGame();
    // Show menu
    if (menuOpenNum < 7) {
        menu_windows[menuOpenNum].style.display = 'block'; 
        if (menuOpenNum < 4) exit_menu_MA.style.display = 'block';
        else if (menuOpenNum == 5) {
            quantMoneyShop.innerHTML = numFormat.format(Math.round(moneyNum));
            quantSpShop.innerHTML = menuCharSPNum;
        }
    } // Show start window 
    else {
        startWindow.style.display = 'block';
        // Hide animals
        showAnimalIntrvl = true;
        if (moveAnimalIntrvl) {
            animalX = 0; animalY = 0; animal[animalNum].style.transform = 'translate(' + animalX + 'px, ' + animalY + 'px)';
            moveAnimalIntrvl = false;
        }
    } // Scrool window
    let scroollX;
    if (openWindow[2] < 3) scroollX = Math.max(completeStudy[0].lastIndexOf(true), completeStudy[1].lastIndexOf(true)) * 300;
    else if (openWindow[2] == 3) scroollX = (Math.max(completeStudy[0].lastIndexOf(true), completeStudy[1].lastIndexOf(true)) - 1) * 275;
    if (scroollX) window.scrollTo(scroollX, 0);
}

// Event listener btn_menu_exit ********************************************************************
btn_menu_exit.addEventListener(clickDownEvent, btnsStartFunc03);
btn_menu_exit.addEventListener(clickMoveEvent, btnsMoveFunc03);
btn_menu_exit.addEventListener(clickUpEvent, btnsMenuExit);

function btnsMenuExit(event) { 
    if (!moveFlag) { 
        if (!musikSoundFlag[1]) sound[0].play();
        // Close menu 
        menu_windows[menuOpenNum].style.display = 'none';
        if (langWindOpt.style.display == 'block') langWindOpt.style.display = 'none';
        if (menuOpenNum < 4) { 
            exit_menu_MA.style.display = 'none';
            btn_menu_exit.style.opacity = '0';
        } // Show tutorial
        if (!finishTutorialFlag) {
            mesTutorialMA.style.display = 'block'; messagesMA.style.display = 'block';  mesTutorial[numTutorial].style.display = 'block';
        } // Show mes rate 
        // else if (countShowMesRate >= 11) slowShowMes(mesRate, messagesMA);
        // Show interstitial ad 
        else if (intrstCount >= 5 && !intrstFailFlag) {
            // showInterVideo(); // interstitial.show();
            if (typeof gdsdk !== 'undefined' && gdsdk.showAd !== 'undefined') {
				adNameFlag = 'inter';
				gdsdk.showAd();
			}
        } // Continue game 
        else {
            // if (intrstFailFlag) interstitial.load();
            if (!contGameRewardFlag) contGame();
            else {
                contGameRewardFlag = false; contGameReward();
            }
        } // Show mes about lvl up or study compl after use book
        if (studyEndShopFlag) {
            studyEndShopFlag = false;
            setTimeout(function() {slowHideMes(mesCompStudy)}, 3000);
        } if (lvlUpShopFlag) {
            lvlUpShopFlag = false;
            setTimeout(function() {slowHideMes(mesLvlUp)}, 3000);
        } 
        menuOpenNum = null;
    }
}


menu_windows[0].addEventListener(clickDownEvent, menuStart);
menu_windows[0].addEventListener(clickMoveEvent, menuMove);
menu_windows[0].addEventListener(clickUpEvent, menuEnd);
menu_windows[1].addEventListener(clickDownEvent, menuStart);
menu_windows[1].addEventListener(clickMoveEvent, menuMove);
menu_windows[1].addEventListener(clickUpEvent, menuEnd);
menu_windows[2].addEventListener(clickDownEvent, menuStart);
menu_windows[2].addEventListener(clickMoveEvent, menuMove);
menu_windows[2].addEventListener(clickUpEvent, menuEnd);
menu_windows[3].addEventListener(clickDownEvent, menuStart);
menu_windows[3].addEventListener(clickMoveEvent, menuMove);
menu_windows[3].addEventListener(clickUpEvent, menuEnd);
// let finishScrool = menuWinds[2].clientWidth - document.documentElement.clientWidth;
let scroolClickFlag = false, oneX, twoX, scrlX;

function menuStart(event) {
	moveFlag = false;
	if (!isMobileFlag) {
		scroolClickFlag = true; oneX = event.clientX; console.log(scroolClickFlag);
	}
}
function menuMove(event) {
	if (!moveFlag) moveFlag = true;
	if (scroolClickFlag) {
		twoX = event.clientX;
		if (oneX < event.clientX) scrlX = -1.5 * Math.abs(twoX - oneX);
		else if (oneX > event.clientX) scrlX = 1.5 * Math.abs(twoX - oneX);
		oneX = twoX;
		window.scrollBy(scrlX, 0);
	}
}
function menuEnd() {
	// if (!isMobileFlag) 
	scroolClickFlag = false;
}




// MENU JOBS ##############################################################################################################################
const jobMenuElements = [
    [
        [document.getElementById('now_lvl_helper'),document.getElementById('now_lvl_helper-money'),
        document.getElementById('now_lvl_helper-joy'),document.getElementById('now_lvl_helper-stm'),
        document.getElementById('next_lvl_helper'),document.getElementById('next_lvl_helper-money'),
        document.getElementById('next_lvl_helper-joy'),document.getElementById('next_lvl_helper-stm')],
        [document.getElementById('now_lvl_worker'),document.getElementById('now_lvl_worker-money'),
        document.getElementById('now_lvl_worker-joy'),document.getElementById('now_lvl_worker-stm'),
        document.getElementById('next_lvl_worker'),document.getElementById('next_lvl_worker-money'),
        document.getElementById('next_lvl_worker-joy'),document.getElementById('next_lvl_worker-stm')],
        [document.getElementById('now_lvl_master'),document.getElementById('now_lvl_master-money'),
        document.getElementById('now_lvl_master-joy'),document.getElementById('now_lvl_master-stm'),
        document.getElementById('next_lvl_master'),document.getElementById('next_lvl_master-money'),
        document.getElementById('next_lvl_master-joy'),document.getElementById('next_lvl_master-stm')],
        [document.getElementById('now_lvl_foreman'),document.getElementById('now_lvl_foreman-money'),
        document.getElementById('now_lvl_foreman-joy'),document.getElementById('now_lvl_foreman-stm'),
        document.getElementById('next_lvl_foreman'),document.getElementById('next_lvl_foreman-money'),
        document.getElementById('next_lvl_foreman-joy'),document.getElementById('next_lvl_foreman-stm')],
        [document.getElementById('now_lvl_plant_owner'),document.getElementById('now_lvl_plant_owner-money'),
        document.getElementById('now_lvl_plant_owner-joy'),document.getElementById('now_lvl_plant_owner-stm'),
        document.getElementById('next_lvl_plant_owner'),document.getElementById('next_lvl_plant_owner-money'),
        document.getElementById('next_lvl_plant_owner-joy'),document.getElementById('next_lvl_plant_owner-stm')]
    ],[
        [document.getElementById('now_lvl_waiter'),document.getElementById('now_lvl_waiter-money'),
        document.getElementById('now_lvl_waiter-joy'),document.getElementById('now_lvl_waiter-stm'),
        document.getElementById('next_lvl_waiter'),document.getElementById('next_lvl_waiter-money'),
        document.getElementById('next_lvl_waiter-joy'),document.getElementById('next_lvl_waiter-stm')],
        [document.getElementById('now_lvl_barista'),document.getElementById('now_lvl_barista-money'),
        document.getElementById('now_lvl_barista-joy'),document.getElementById('now_lvl_barista-stm'),
        document.getElementById('next_lvl_barista'),document.getElementById('next_lvl_barista-money'),
        document.getElementById('next_lvl_barista-joy'),document.getElementById('next_lvl_barista-stm')],
        [document.getElementById('now_lvl_chef'),document.getElementById('now_lvl_chef-money'),
        document.getElementById('now_lvl_chef-joy'),document.getElementById('now_lvl_chef-stm'),
        document.getElementById('next_lvl_chef'),document.getElementById('next_lvl_chef-money'),
        document.getElementById('next_lvl_chef-joy'),document.getElementById('next_lvl_chef-stm')],
        [document.getElementById('now_lvl_cafe_owner'),document.getElementById('now_lvl_cafe_owner-money'),
        document.getElementById('now_lvl_cafe_owner-joy'),document.getElementById('now_lvl_cafe_owner-stm'),
        document.getElementById('next_lvl_cafe_owner'),document.getElementById('next_lvl_cafe_owner-money'),
        document.getElementById('next_lvl_cafe_owner-joy'),document.getElementById('next_lvl_cafe_owner-stm')],
        [document.getElementById('now_lvl_cafe_chain_owner'),document.getElementById('now_lvl_cafe_chain_owner-money'),
        document.getElementById('now_lvl_cafe_chain_owner-joy'),document.getElementById('now_lvl_cafe_chain_owner-stm'),
        document.getElementById('next_lvl_cafe_chain_owner'),document.getElementById('next_lvl_cafe_chain_owner-money'),
        document.getElementById('next_lvl_cafe_chain_owner-joy'),document.getElementById('next_lvl_cafe_chain_owner-stm')]
    ]
],
// Transition btns in job menu
btnsJobMenu = [
    [document.getElementById('btn-helper'),document.getElementById('btn-worker'),document.getElementById('btn-master'),
        document.getElementById('btn-foreman'),document.getElementById('btn-plant-owner')],
    [document.getElementById('btn-waiter'),document.getElementById('btn-barista'),document.getElementById('btn-chef'),
        document.getElementById('btn-cafe-owner'),document.getElementById('btn-cafe-chain-owner')]
],
// Group and text - Need to complite studies
jobBlockElem = [
    [document.getElementById('plant_job2_block'),document.getElementById('plant_job3_block'),
        document.getElementById('plant_job4_block'),document.getElementById('plant_job5_block')],
    [document.getElementById('cafe_job2_block'),document.getElementById('cafe_job3_block'),
        document.getElementById('cafe_job4_block'),document.getElementById('cafe_job5_block')]
], jobBlockText = [
    [document.getElementById('plant_job2_block_text'),document.getElementById('plant_job3_block_text'),
        document.getElementById('plant_job4_block_text'),document.getElementById('plant_job5_block_text')],
    [document.getElementById('cafe_job2_block_text'),document.getElementById('cafe_job3_block_text'),
        document.getElementById('cafe_job4_block_text'),document.getElementById('cafe_job5_block_text')]
];

// Job exp data ************************************************************************
// Job exp number
let jobExpNum;
if (window.localStorage.getItem("jobExpNumKey4") !== null) jobExpNum = JSON.parse(window.localStorage.getItem("jobExpNumKey4")); 
else jobExpNum = [[0,0,0,0,0],[0,0,0,0,0]];
// Job max exp number
let jobExpMaxNum;
if (window.localStorage.getItem("jobExpMaxNumKey4") !== null) jobExpMaxNum = JSON.parse(window.localStorage.getItem("jobExpMaxNumKey4")); 
else jobExpMaxNum = [[100,300,900,2800,8000],[100,300,900,2800,8000]];
// Job max exp num
//jobExpMaxNum[num1][num2] += (Math.pow(2, num2) * 10 + jobLvlNum[num1][num2] * (num2 + 1));

// Get exp on jobs number
let getExpJobNum;
if (window.localStorage.getItem("getExpJobNumKey4") !== null) getExpJobNum = JSON.parse(window.localStorage.getItem("getExpJobNumKey4")); 
else getExpJobNum = [[10,20,40,80,160],[10,20,40,80,160]]; 

// Уровень профессий *******************************************************************
let jobLvlNum; 
if (window.localStorage.getItem("jobLvlNumKey4") !== null) jobLvlNum = JSON.parse(window.localStorage.getItem("jobLvlNumKey4"));
else jobLvlNum = [[1,1,1,1,1],[1,1,1,1,1]]; // 1 - локации завода, 2 - локации кафе, 3 - счетчик уровней проф.
// Данные профессий
let jobData = [
    [[20,20,30],[60,40,60],[170,80,120],[490,160,240],[1430,320,480]],
    [[20,20,30],[60,40,60],[170,80,120],[490,160,240],[1430,320,480]]
];

// Вычисление данных в таблицах профеcсий ***********************************************************************************************
let jobLvlNow, jobLvlNext,
jobMoneyNow,jobJoyNow,jobStmNow, 
jobMoneyNext,jobJoyNext,jobStmNext,
// Данные для выбраной работы
jobMoney, jobJoy, jobStm;
// Calculation cycle
for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 5; j++) {
        jobMenuData(i, j);
    }
}
function jobMenuData(num1, num2) {
    // Job data every loc
    jobLvlNow = jobLvlNum[num1][num2];
    jobLvlNext = jobLvlNow + 1;
    if (num2 == 0)      calculationJobMenuData(20,4, 20,2, 30,3);        //  20,3;    20,3;     20,4;     20,4;     20,4;
    else if (num2 == 1) calculationJobMenuData(60,11, 40,4, 60,6);       //  50,8;    50,8;     60,10;    60,12;    60,11;
    else if (num2 == 2) calculationJobMenuData(170,32, 80,8, 120,12);    // 125,19;  130,20;   160,26;   180,36;   170,32;
    else if (num2 == 3) calculationJobMenuData(490,94, 160,16, 240,24);  // 315,47;  330,50;   420,63;   540,108;  490,94;
    else if (num2 == 4) calculationJobMenuData(1430,278, 320,32, 480,48);// 785,120; 830,125; 1050,147; 1620,324; 1430,278;
    jobData[num1][num2][0] = jobMoneyNow;
    jobData[num1][num2][1] = jobJoyNow;
    jobData[num1][num2][2] = jobStmNow;
    // Show now data
    jobMenuElements[num1][num2][0].innerHTML = jobLvlNow;
    jobMenuElements[num1][num2][1].innerHTML = '+' + Math.round(jobMoneyNow); 
    jobMenuElements[num1][num2][2].innerHTML = '-' + Math.round(jobJoyNow);
    jobMenuElements[num1][num2][3].innerHTML = '-' + Math.round(jobStmNow);
    // Show next data
    jobMenuElements[num1][num2][4].innerHTML = jobLvlNext;
    jobMenuElements[num1][num2][5].innerHTML = '+' + Math.round(jobMoneyNext); 
    jobMenuElements[num1][num2][6].innerHTML = '-' + Math.round(jobJoyNext);
    jobMenuElements[num1][num2][7].innerHTML = '-' + Math.round(jobStmNext);
    // Job data for choice job loc
    if (openWindow[0] == num1 && openWindow[1] == num2) {
        jobMoney = jobMoneyNow;
        jobStm = jobStmNow;
        jobJoy = jobJoyNow;
        //console.log('jobMoney ' + jobMoney);
        //console.log('jobStm ' + jobStm);
        //console.log('jobJoy ' + jobJoy);
    }
}
function calculationJobMenuData(money1, money2, joy1, joy2, stm1, stm2) {
    jobMoneyNow = money1 + (jobLvlNow - 1) * money2;
    jobMoneyNext = money1 + jobLvlNow * money2;
    jobJoyNow = joy1 + (jobLvlNow - 1) * joy2;
    jobJoyNext = joy1 + jobLvlNow * joy2;
    jobStmNow = stm1 + (jobLvlNow - 1) * stm2;
    jobStmNext = stm1 + jobLvlNow * stm2;
}


// Level up and down func *************************************************************************************************************
let jobRecordLvl;
if (window.localStorage.getItem("jobRecordLvlKey4") !== null) jobRecordLvl = JSON.parse(window.localStorage.getItem("jobRecordLvlKey4")); 
else jobRecordLvl = [[1,1,1,1,1],[1,1,1,1,1]];

function jobLvlUp(num1, num2) { // jobLvlNum = [[1,1,1,1,1],[1,1,1,1,1], [1,1]];
    let n;
    if (langNum == 1) n = ' СО';
    else n = ' SP';
    if (!musikSoundFlag[1]) sound[4].play();
    // Job exp num
    jobExpNum[num1][num2] -= jobExpMaxNum[num1][num2];
    window.localStorage.setItem("jobExpNumKey4", JSON.stringify(jobExpNum));
    // Job max exp num
    jobExpMaxNum[num1][num2] *= 1.125;
    window.localStorage.setItem("jobExpMaxNumKey4", JSON.stringify(jobExpMaxNum));
    // Job get exp num
    getExpJobNum[num1][num2] *= 1.1;
    window.localStorage.setItem("getExpJobNumKey4", JSON.stringify(getExpJobNum)); 
    // Lvl num
    jobLvlNum[num1][num2] += 1;    
    window.localStorage.setItem("jobLvlNumKey4", JSON.stringify(jobLvlNum));
    // Increase record lvl, sp num, joyMaxNum and stmMaxNum
    if (jobLvlNum[num1][num2] > jobRecordLvl[num1][num2]) { 
        jobRecordLvl[num1][num2] += 1;
        window.localStorage.setItem("jobRecordLvlKey4", JSON.stringify(jobRecordLvl)); 
        if (jobLvlNum[num1][num2] % 3 == 0) {
            addSpNum[num1][num2] += Math.pow(2, num2);
            window.localStorage.setItem("addSpNumKey4", JSON.stringify(addSpNum)); 
        } menuCharSPNum += addSpNum[num1][num2];
        window.localStorage.setItem("menuCharSPNumKey4", menuCharSPNum);
        quantSPElem.innerHTML = menuCharSPNum; // Display sp quant
        // Increase joyMaxNum
        menuCharIncreaseNum[4][1] += Math.pow(2, num2) * 5;
        menuCharIncreaseElement[4][0].innerHTML = Math.round(menuCharIncreaseNum[4][1]);
        joyMaxNum = menuCharIncreaseNum[4][1];
        changeJoyBar();
        window.localStorage.setItem("joyMaxNumKey4", joyMaxNum);
        // Increase stmMaxNum
        menuCharIncreaseNum[5][1] += Math.pow(2, num2) * 5;
        menuCharIncreaseElement[5][0].innerHTML = Math.round(menuCharIncreaseNum[5][1]);
        stmMaxNum = menuCharIncreaseNum[5][1];
        // progressStm.max = stmMaxNum;
        progressStm.style.width = stmNum * 30 / stmMaxNum + '%';
        window.localStorage.setItem("stmMaxNumKey4", stmMaxNum); 
        // Set LS menuCharIncreaseNum
        window.localStorage.setItem("menuCharIncreaseNumKey4", JSON.stringify(menuCharIncreaseNum)); 
        // Show sp in mes lv up 
        mesLvlUpSp.innerHTML = addSpNum[num1][num2] + n;
        // Increase rewardMoney
        rewardMoney += 20 * Math.pow(2.5, num2);
        window.localStorage.setItem("rewardMoneyKey4", rewardMoney); 
    } else mesLvlUpSp.innerHTML = 0 + n;
    // Changing profession data in job menu
    jobMenuData(num1, num2);
    // Info wind books lvl element
    if (langNum == 1) infoJobLvlElem[num1][num2].innerHTML = jobLvlNum[num1][num2] + ' Ур';
    else infoJobLvlElem[num1][num2].innerHTML = jobLvlNum[num1][num2] + ' Lvl';
    // Init lvl and exp bar  data
    if (openWindow[2] == 0 && num1 == openWindow[0] && num2 == openWindow[1]) {
        // progressExp.value = jobExpNum[num1][num2]; progressExp.max = jobExpMaxNum[num1][num2];
        progressExp.style.width = jobExpNum[num1][num2] * 33.5 / jobExpMaxNum[num1][num2] + '%';
        lvlJobMain.innerHTML = jobLvlNum[num1][num2];
    } // Show mes - Level Up 
    slowShowMes(mesLvlUp);
    if (menuOpenNum == null) setTimeout(function() {slowHideMes(mesLvlUp)}, 2500);
}


// Event listener menuJobsGroupBtns **************************************************************************************************
const menuJobsGroupBtns = document.getElementById('menu-jobs-group');

menuJobsGroupBtns.addEventListener(clickDownEvent, choiceJobStart);
menuJobsGroupBtns.addEventListener(clickMoveEvent, choiceJobMove);
menuJobsGroupBtns.addEventListener(clickUpEvent, choiceJobEnd);

function choiceJobStart(event) {
    moveFlag = false;
    if (!mesClickFlag) event.target.style.opacity = '0.3';
}
function choiceJobMove(event) { 
    if (isMobileFlag && !moveFlag) moveFlag = true;
    if (!(openWindow[0] < 2 && event.target == btnsJobMenu[openWindow[0]][openWindow[1]])) event.target.style.opacity = '0';
}
function choiceJobEnd(event) { 
    if (!moveFlag) { // && !clickFlag 
        if (!musikSoundFlag[1]) sound[0].play();
        switch (event.target.id) {
            case 'btn-helper':          transitionJobLoc(0, 0, 0); break;
            case 'btn-worker':          transitionJobLoc(0, 1, 0); break;
            case 'btn-master':          transitionJobLoc(0, 2, 0); break;
            case 'btn-foreman':         transitionJobLoc(0, 3, 0); break;
            case 'btn-plant-owner':     transitionJobLoc(0, 4, 0); break;
            case 'btn-waiter':          transitionJobLoc(1, 0, 0); break;
            case 'btn-barista':         transitionJobLoc(1, 1, 0); break;
            case 'btn-chef':            transitionJobLoc(1, 2, 0); break;
            case 'btn-cafe-owner':      transitionJobLoc(1, 3, 0); break;
            case 'btn-cafe-chain-owner':transitionJobLoc(1, 4, 0); break;
        } 
    }   
}
function transitionJobLoc(loc_group_num, loc_num, loc_type_num) {
    // This is a running location, closing the work menu  
    if (openWindow[0] == loc_group_num && openWindow[1] == loc_num) {
        btnsMenuExit(event);
    } // Need to complite studies 
    else if (loc_num > 0 && jobBlockElem[loc_group_num][loc_num-1].style.display !== 'none') {
        shakeElem(jobBlockElem[loc_group_num][loc_num-1], jobBlockText[loc_group_num][loc_num-1], '#C66767');
        btnsJobMenu[loc_group_num][loc_num].style.opacity = '0';
    } // Mes havnt stm 
    else if (stmNum < jobData[loc_group_num][loc_num][2]) {
        if (!musikSoundFlag[1]) sound[1].play();
        btnsJobMenu[loc_group_num][loc_num].style.opacity = '0';
        showMesMenu('#D68674', '#874D36', 0); //alert('Нехватает энергии :(');
    } // Transition 
    else {
        hideLocation();
        openWindow = [loc_group_num, loc_num, loc_type_num];
        window.localStorage.setItem("openWindowKey4", JSON.stringify(openWindow));
        showLocation();
        btnsMenuExit(event);
    } 
}




// MENU HOUSES ############################################################################################################################
// Btns in menu
const btnsHouseMenu = [document.getElementById('btn-house_1'),document.getElementById('btn-house_2'),document.getElementById('btn-house_3'),
        document.getElementById('btn-house_4'),document.getElementById('btn-house_5')];
// Houses data: 1-money; 2-joy; 3-stm
let houseData = [[0,20,40],[60,0,90],[120,20,200],[240,40,450],[480,80,1000]];
//entertData = [[40,50,20],[80,110,35],[160,250,60],[320,560,100],[640,1250,160]];

// Stamina progress bar ******************************************************************************
const stmGroup = document.getElementById('stm-group'), progressStm = document.getElementById('progress-stm'),
stmIconMainWind = document.getElementById('icons_stm-main_wind'); // Icon stm with prog bar
// Stm number
let stmNum;
if (window.localStorage.getItem("stmNumKey4") !== null) stmNum = +window.localStorage.getItem("stmNumKey4"); 
else stmNum = 300;
// progressStm.value = stmNum;
// Stm max number
let stmMaxNum;
if (window.localStorage.getItem("stmMaxNumKey4") !== null) stmMaxNum = +window.localStorage.getItem("stmMaxNumKey4"); 
else stmMaxNum = 300;
// progressStm.max = stmMaxNum;
progressStm.style.width = stmNum * 30 / stmMaxNum + '%';

// Event listener menuJobsGroupBtns ****************************************************************************************************
const menuHousesGroupBtns = document.getElementById('menu-house-group');

menuHousesGroupBtns.addEventListener(clickDownEvent, choiceHousesStart);
menuHousesGroupBtns.addEventListener(clickMoveEvent, choiceHousesMove);
menuHousesGroupBtns.addEventListener(clickUpEvent, choiceHousesEnd);

function choiceHousesStart(event) {
    moveFlag = false;
    if (!mesClickFlag) event.target.style.opacity = '0.3';
}
function choiceHousesMove(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
    if (!(openWindow[0] == 2 && event.target == btnsHouseMenu[openWindow[1]])) event.target.style.opacity = '0';
}
function choiceHousesEnd(event) { 
    if (!moveFlag) { // && !clickFlag 
        switch (event.target.id) {
            case 'btn-house_1': transitionHouseLoc(2, 0, 1); break;
            case 'btn-house_2': transitionHouseLoc(2, 1, 1); break;
            case 'btn-house_3': transitionHouseLoc(2, 2, 1); break;
            case 'btn-house_4': transitionHouseLoc(2, 3, 1); break;
            case 'btn-house_5': transitionHouseLoc(2, 4, 1); break;
        } 
    }   
}
function transitionHouseLoc(loc_group_num, loc_num, loc_type_num) {
    if (openWindow[0] == loc_group_num && openWindow[1] == loc_num) {
        btnsMenuExit(event);
    } else {
        if (moneyNum < houseData[loc_num][0]) {
            if (!musikSoundFlag[1]) sound[1].play();
            btnsHouseMenu[loc_num].style.opacity = '0';
            showMesMenu('#D68674', '#874D36', 2); //alert('Нехватает денег');
        } else if (stmNum >= stmMaxNum) {
            if (!musikSoundFlag[1]) sound[1].play();
            btnsHouseMenu[loc_num].style.opacity = '0';
            showMesMenu('#8CD375', '#418435', 0); //alert('У вас полный заряд энергии');
        } else {
            hideLocation();
            openWindow = [loc_group_num, loc_num, loc_type_num];
            window.localStorage.setItem("openWindowKey4", JSON.stringify(openWindow));
            showLocation();
            btnsMenuExit(event);
        } 
    }
}




// MENU ENTERTAIMENT ######################################################################################################################
// Btns in menu
const btnsEntertMenu = [document.getElementById('btn-entertainment_1'),document.getElementById('btn-entertainment_2'),document.getElementById('btn-entertainment_3'),document.getElementById('btn-entertainment_4'),document.getElementById('btn-entertainment_5')];
// Entertainment data: 1-money; 2-joy; 3-stm
let entertData = [[40,50,20],[80,110,35],[160,250,60],[320,560,100],[640,1250,160]];
// Joy progress bar 
const joyGroup = document.getElementById('joy-group'),
progressJoy = document.getElementById('progress-joy'),
joyIconMainWind = document.getElementById('icons_joy-main_wind'), // Icon joy with prog bar
joyBarExpK = document.getElementById('exp-koef');
// Joy number = width joy bar (max = 30)
let joyNum; 
if (window.localStorage.getItem("joyNumKey4") !== null) joyNum = +window.localStorage.getItem("joyNumKey4"); 
else joyNum = 30; 
// Joy max number = stm max num on start game
let joyMaxNum;
if (window.localStorage.getItem("joyMaxNumKey4") !== null) joyMaxNum = +window.localStorage.getItem("joyMaxNumKey4"); 
else joyMaxNum = 300;
// Joy minus сoef
let joyMinusСoef = 30 / joyMaxNum;
// Joy icon
const joyIcon = [document.getElementById('icon_joy_1-main_wind'),document.getElementById('icon_joy_2-main_wind'),document.getElementById('icon_joy_3-main_wind'),document.getElementById('icon_joy_4-main_wind'),document.getElementById('icon_joy_5-main_wind')],
colorJoyBar = ['#CE726F','#D3A17D','#EFE162','#AECC62','#6BC466'];

// Show joy icon and joy bar color ************************************************
function changeJoyBar() {
    joyIcon.forEach(function(item) {item.style.display = 'none';});
    mouth_start.forEach(function(item) {item.style.display = 'none';});
    if (joyNum >= 30) {
        joyIcon[4].style.display = 'block'; 
        progressJoy.style.fill = colorJoyBar[4];
        mouth_start[4].style.display = 'block'; 
        if (openWindow[2] == 0) {
            if (langNum == 1) joyBarExpK.innerHTML = 'Опыт работы x ' + 2;
            else if (langNum == 2) joyBarExpK.innerHTML = 'Exp Prof x ' + 2;
            else joyBarExpK.innerHTML = 'Job Exp x ' + 2;
        } else if (openWindow[2] == 3) {
            if (langNum == 1) joyBarExpK.innerHTML = 'Опыт обучения x ' + 2;
            else if (langNum == 2) joyBarExpK.innerHTML = 'Exp de Estudo x ' + 2;
            else joyBarExpK.innerHTML = 'Study Exp x ' + 2;
        }
    } else {
        joyIcon[Math.floor(joyNum / 6)].style.display = 'block';
        progressJoy.style.fill = colorJoyBar[Math.floor(joyNum / 6)];
        mouth_start[Math.floor(joyNum / 6)].style.display = 'block'; 
        if (openWindow[2] == 0) {
            if (langNum == 1) joyBarExpK.innerHTML = 'Опыт работы x ' + Math.floor(joyNum / 6) / 2;
            else if (langNum == 2) joyBarExpK.innerHTML = 'Exp Prof x ' + Math.floor(joyNum / 6) / 2;
            else joyBarExpK.innerHTML = 'Job Exp x ' + Math.floor(joyNum / 6) / 2;
        } else if (openWindow[2] == 3) {
            if (langNum == 1) joyBarExpK.innerHTML = 'Опыт обучения x ' + Math.floor(joyNum / 6) / 2;
            else if (langNum == 2) joyBarExpK.innerHTML = 'Exp de Estudo x ' + Math.floor(joyNum / 6) / 2;
            else joyBarExpK.innerHTML = 'Study Exp x ' + Math.floor(joyNum / 6) / 2;
        }
    } // Joy bar display
    progressJoy.style.width = joyNum + '%';
} 

// Event listener menuEntertainmentGroupBtns ********************************************************************************************
const menuEntertainmentGroupBtns = document.getElementById('menu-entertainment-group');

menuEntertainmentGroupBtns.addEventListener(clickDownEvent, choiceEntertainmentStart);
menuEntertainmentGroupBtns.addEventListener(clickMoveEvent, choiceEntertainmentMove);
menuEntertainmentGroupBtns.addEventListener(clickUpEvent, choiceEntertainmentEnd);

function choiceEntertainmentStart(event) {
    moveFlag = false;
    if (!mesClickFlag) event.target.style.opacity = '0.3';
}
function choiceEntertainmentMove(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
    if (!(openWindow[0] == 3 && event.target == btnsEntertMenu[openWindow[1]])) event.target.style.opacity = '0';
}
function choiceEntertainmentEnd(event) { 
    if (!moveFlag) { // && !clickFlag 
        switch (event.target.id) {
            case 'btn-entertainment_1': transitionEntertLoc(3, 0, 2); break;
            case 'btn-entertainment_2': transitionEntertLoc(3, 1, 2); break;
            case 'btn-entertainment_3': transitionEntertLoc(3, 2, 2); break;
            case 'btn-entertainment_4': transitionEntertLoc(3, 3, 2); break;
            case 'btn-entertainment_5': transitionEntertLoc(3, 4, 2); break;
        } 
    }   
}
function transitionEntertLoc(loc_group_num, loc_num, loc_type_num) {
    if (openWindow[0] == loc_group_num && openWindow[1] == loc_num) {
        btnsMenuExit(event);        
    } else {
        if (joyNum >= 30) {
            if (!musikSoundFlag[1]) sound[1].play();
            btnsEntertMenu[loc_num].style.opacity = '0';
            showMesMenu('#8CD375', '#418435', 1); //alert('Вы максимально радостны');
        } else if (stmNum < entertData[loc_num][2]) {
            if (!musikSoundFlag[1]) sound[1].play();
            btnsEntertMenu[loc_num].style.opacity = '0';
            showMesMenu('#D68674', '#874D36', 0); //alert('Нехватает энергии');
        } else if (moneyNum < entertData[loc_num][0]) {
            if (!musikSoundFlag[1]) sound[1].play();
            btnsEntertMenu[loc_num].style.opacity = '0';
            showMesMenu('#D68674', '#874D36', 2); //alert('Нехватает денег');
        } else {
            hideLocation();
            openWindow = [loc_group_num, loc_num, loc_type_num];
            window.localStorage.setItem("openWindowKey4", JSON.stringify(openWindow));
            showLocation();
            btnsMenuExit(event);
        } 
    }
}




// MENU STUDING ##############################################################################################################################
// Study name
const studyName = [
    [document.getElementById('worker-studies-main'),document.getElementById('master-studies-main'),document.getElementById('foreman-studies-main'),document.getElementById('plant_owner-studies-main')],
    [document.getElementById('barista-studies-main'),document.getElementById('chef-studies-main'),document.getElementById('cafe_owner-studies-main'),document.getElementById('cafe_chain_owner-studies-main')]
], // Teacher's mouth
teachMouth = [document.getElementById('mouth-teach1'),document.getElementById('mouth-teach2')],
// Btns in study menu
btnsStudyMenu = [
    [document.getElementById('btn-worker-study'),document.getElementById('btn-master-study'),document.getElementById('btn-foreman-study'),document.getElementById('btn-plant-owner-study')],
    [document.getElementById('btn-barista-study'),document.getElementById('btn-chef-study'),document.getElementById('btn-cafe-owner-study'),document.getElementById('btn-cafe-chain-owner-study')]
], // Study location data in btn
studyDataGroup = [
    [document.getElementById('plant_data_group_1'),document.getElementById('plant_data_group_2'),document.getElementById('plant_data_group_3'),document.getElementById('plant_data_group_4')],
    [document.getElementById('cafe_data_group_1'),document.getElementById('cafe_data_group_2'),document.getElementById('cafe_data_group_3'),document.getElementById('cafe_data_group_4')]
], // Element of graduation. Displayed instead of studyDataGroup
studyCompletedGroup = [
    [document.getElementById('compl_plant_study_1'),document.getElementById('compl_plant_study_2'),
        document.getElementById('compl_plant_study_3'),document.getElementById('compl_plant_study_4')],
    [document.getElementById('compl_cafe_study_1'),document.getElementById('compl_cafe_study_2'),document.getElementById('compl_cafe_study_3'),document.getElementById('compl_cafe_study_4')]
], studyCompletedElem = [
    [document.getElementById('compl_plant_study_text_1'),document.getElementById('compl_plant_study_text_2'),
        document.getElementById('compl_plant_study_text_3'),document.getElementById('compl_plant_study_text_4')],
    [document.getElementById('compl_cafe_study_text_1'),document.getElementById('compl_cafe_study_text_2'),
        document.getElementById('compl_cafe_study_text_3'),document.getElementById('compl_cafe_study_text_4')]
], // Experience in study buttons
studyExpElem = [
    [document.getElementById('job_menu-plant_exp_1'),document.getElementById('job_menu-plant_exp_2'),
        document.getElementById('job_menu-plant_exp_3'),document.getElementById('job_menu-plant_exp_4')],
    [document.getElementById('job_menu-cafe-exp_1'),document.getElementById('job_menu-cafe-exp_2'),
        document.getElementById('job_menu-cafe-exp_3'),document.getElementById('job_menu-cafe-exp_4')]
], // Experience in info books window buttons
infoJobExpElem = [
    [document.getElementById('info-plant_exp_1'),document.getElementById('info-plant_exp_2'),document.getElementById('info-plant_exp_3'),document.getElementById('info-plant_exp_4'),document.getElementById('info-plant_exp_5')],
    [document.getElementById('info-cafe_exp_1'),document.getElementById('info-cafe_exp_2'),document.getElementById('info-cafe_exp_3'),document.getElementById('info-cafe_exp_4'),document.getElementById('info-cafe_exp_5')]
], // Lvl elements in info books window buttons
infoJobLvlElem = [
    [document.getElementById('info-plant_lvl_1'),document.getElementById('info-plant_lvl_2'),document.getElementById('info-plant_lvl_3'),document.getElementById('info-plant_lvl_4'),document.getElementById('info-plant_lvl_5')],
    [document.getElementById('info-cafe_lvl_1'),document.getElementById('info-cafe_lvl_2'),document.getElementById('info-cafe_lvl_3'),document.getElementById('info-cafe_lvl_4'),document.getElementById('info-cafe_lvl_5')]
], // Study icons in info books window buttons
infoStudyIcon = [
    [document.getElementById('info-study_plant_icon_2'),document.getElementById('info-study_plant_icon_3'),document.getElementById('info-study_plant_icon_4'),document.getElementById('info-study_plant_icon_5')],
    [document.getElementById('info-study_cafe_icon_2'),document.getElementById('info-study_cafe_icon_3'),document.getElementById('info-study_cafe_icon_4'),document.getElementById('info-study_cafe_icon_5')]
], // Name work
studyJobName = [
    [['Worker', 'Рабочий', 'Trabalhador'],['Master', 'Мастер', 'Mestre'],['Foreman', 'Прораб', 'Сapataz'],['Factory manager', 'Директор завода', 'Diretor da fábrica']],
    [['Barista', 'Бариста', 'Barista'],['Chef', 'Шеф', 'Chef'],['Cafe manager', 'Менеджер кафе', 'Gerente de café'],['Cafe chain manager', 'Менеджер сети кафе', 'Gerente de rede de café']]
],
borderWorkName = document.getElementById('border-work_name');

// Studying data: 1-money; 2-joy; 3-stm 
let studyData = [[35,30,20],[70,60,40],[140,120,80],[280,240,160]],
//studyData = [[40,30,20],[80,60,40],[160,120,80],[320,240,160]],
// Job exp number
studyExpNum;
if (window.localStorage.getItem("studyExpNumKey4") !== null) studyExpNum = JSON.parse(window.localStorage.getItem("studyExpNumKey4")); 
else studyExpNum = [[0,0,0,0],[0,0,0,0]];
// Job max exp number
let studyExpMaxNum = [[2500,5500,12000,26000],[2500,5500,12000,26000]];
   // jobExpMaxNum = [[100,300,900,2800,8000],[100,300,900,2800,8000]]; 
 // studyExpMaxNum = [[2000,4500,10000,22000],[1620,3960,8640,18000]];
// Completed study flags 
let completeStudy;
if (window.localStorage.getItem("completeStudyKey4") !== null) completeStudy = JSON.parse(window.localStorage.getItem("completeStudyKey4"));
else completeStudy = [[false,false,false,false],[false,false,false,false]];

// Init elements in menu job, init elements in study menu and init elements in books info window shop menu 
infoJobLvlElem[0][0].style.display = 'block'; 
if (langNum == 1) infoJobLvlElem[0][0].innerHTML = jobLvlNum[0][0] + ' Ур';
else infoJobLvlElem[0][0].innerHTML = jobLvlNum[0][0] + ' Lvl';
infoJobExpElem[0][0].innerHTML = Math.round(jobExpNum[0][0]) + ' / ' + Math.round(jobExpMaxNum[0][0]);
infoJobLvlElem[1][0].style.display = 'block'; 
if (langNum == 1) infoJobLvlElem[1][0].innerHTML = jobLvlNum[1][0] + ' Ур';
else infoJobLvlElem[1][0].innerHTML = jobLvlNum[1][0] + ' Lvl';
infoJobExpElem[1][0].innerHTML = Math.round(jobExpNum[1][0]) + ' / ' + Math.round(jobExpMaxNum[1][0]);
for (let i = 0; i < 2; i++) {
    for (let j = 0; j < 4; j++) { 
        if (completeStudy[i][j]) {
            studyDataGroup[i][j].style.display = 'none';
            studyCompletedGroup[i][j].style.display = 'block';
            jobBlockElem[i][j].style.display = 'none';
            // Info books window elements
            infoJobLvlElem[i][j+1].style.display = 'block'; 
            if (langNum == 1) infoJobLvlElem[i][j+1].innerHTML = jobLvlNum[i][j+1] + ' Ур';
            else infoJobLvlElem[i][j+1].innerHTML = jobLvlNum[i][j+1] + ' Lvl';
            infoJobExpElem[i][j+1].innerHTML = Math.round(jobExpNum[i][j]) + ' / ' + Math.round(jobExpMaxNum[i][j]);
        } else {
            infoStudyIcon[i][j].style.display = 'block'; 
            infoJobExpElem[i][j+1].innerHTML = Math.round(studyExpNum[i][j]) + ' / ' + studyExpMaxNum[i][j];
        } studyExpElem[i][j].innerHTML = Math.round(studyExpNum[i][j]) + ' / ' + studyExpMaxNum[i][j];
    }
} 

// Mes completed studies ***********************************************************************
const mesCompStudy = document.getElementById('mes-comp_study'),
studyEndSpElem = document.getElementById('study_end-sp_num'),
studyEndJobNameElem = document.getElementById('study_end-job_name');
let studyEndSpNum = [4, 10, 22, 46];

// Studying complete ****************************************************************************
function studyComplete(num1, num2) { // ([openWindow[0]-4], [openWindow[1]])
    if (!musikSoundFlag[1]) sound[4].play();
    if (openWindow[2] == 3) dataChangeFlag = true; 
    stopCharMove();
    // Study exp num in study loc
    studyExpNum[num1][num2] = studyExpMaxNum[num1][num2];
    window.localStorage.setItem("studyExpNumKey4", JSON.stringify(studyExpNum));
    if (openWindow[2] == 3 && num1 == openWindow[0] && num2 == openWindow[1]) {
        progressExp.style.width = studyExpNum[num1][num2] * 33.5 / studyExpMaxNum[num1][num2] + '%'; //progressExp.value = studyExpNum[num1][num2];
    } studyExpElem[num1][num2].innerHTML = Math.round(studyExpNum[num1][num2]) + ' / ' + studyExpMaxNum[num1][num2];
    // Add sp num = [5,11,24,50]
    menuCharSPNum += studyEndSpNum[num2];
    window.localStorage.setItem("menuCharSPNumKey4", menuCharSPNum);
    quantSPElem.innerHTML = menuCharSPNum; // Display sp quant
    // Flag complete study
    completeStudy[num1][num2] = true;
    window.localStorage.setItem("completeStudyKey4", JSON.stringify(completeStudy));
    // Complete study and exp elements show
    studyDataGroup[num1][num2].style.display = 'none'; 
    studyCompletedGroup[num1][num2].style.display = 'block';
    jobBlockElem[num1][num2].style.display = 'none';
    // Info books window elements
    infoStudyIcon[num1][num2].style.display = 'none'; 
    //infoJobLvlElem[num1][num2+1].style.display = 'block'; 
    window.localStorage.setItem("openWindowKey4", JSON.stringify(openWindow));
    // Mes - finish study
    let n;
    if (langNum == 1) n = ' СО';
    else n = ' SP';
    studyEndSpElem.innerHTML = studyEndSpNum[num2] + n;
    studyEndJobNameElem.innerHTML = studyJobName[num1][num2][langNum]; 
    slowShowMes(mesCompStudy);
    if (menuOpenNum == null) setTimeout(function() {slowHideMes(mesCompStudy)}, 3500);
}


// Event listener menuStudyGroupBtns *******************************************************************************************************
const menuStudyGroupBtns = document.getElementById('menu-studying-group');

menuStudyGroupBtns.addEventListener(clickDownEvent, choiceStudyingStart);
menuStudyGroupBtns.addEventListener(clickMoveEvent, choiceStudyingMove);
menuStudyGroupBtns.addEventListener(clickUpEvent, choiceStudyingEnd);

function choiceStudyingStart(event) {
    moveFlag = false;
    if (!mesClickFlag) event.target.style.opacity = '0.3';
}
function choiceStudyingMove(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
    if (!(openWindow[0] > 3 && event.target == btnsStudyMenu[openWindow[0]-4][openWindow[1]])) event.target.style.opacity = '0';
}
function choiceStudyingEnd(event) { 
    if (!moveFlag) { // && !clickFlag 
        switch (event.target.id) {
            case 'btn-worker-study':          transitionStudyLoc(4, 0, 3); break;
            case 'btn-master-study':          transitionStudyLoc(4, 1, 3); break;
            case 'btn-foreman-study':         transitionStudyLoc(4, 2, 3); break;
            case 'btn-plant-owner-study':     transitionStudyLoc(4, 3, 3); break;
            case 'btn-barista-study':         transitionStudyLoc(5, 0, 3); break;
            case 'btn-chef-study':            transitionStudyLoc(5, 1, 3); break;
            case 'btn-cafe-owner-study':      transitionStudyLoc(5, 2, 3); break;
            case 'btn-cafe-chain-owner-study':transitionStudyLoc(5, 3, 3); break;
        } 
    }   
}
function transitionStudyLoc(loc_group_num, loc_num, loc_type_num) {
    if (openWindow[0] == loc_group_num && openWindow[1] == loc_num) {
        btnsMenuExit(event);
        btnsStudyMenu[loc_group_num-4][loc_num].style.opacity = '0';
    } else if (studyCompletedGroup[loc_group_num-4][loc_num].style.display == 'block') {
        shakeElem(studyCompletedGroup[loc_group_num-4][loc_num], studyCompletedElem[loc_group_num-4][loc_num], '#09B200');
        btnsStudyMenu[loc_group_num-4][loc_num].style.opacity = '0';
    } else {
        if (joyNum < studyData[loc_num][1] * (30 / joyMaxNum)) {
            if (!musikSoundFlag[1]) sound[1].play();
            btnsStudyMenu[loc_group_num-4][loc_num].style.opacity = '0';
            showMesMenu('#D68674', '#874D36', 1); //alert('Нехватает радости');
        } else if (stmNum < studyData[loc_num][2]) {
            if (!musikSoundFlag[1]) sound[1].play();
            btnsStudyMenu[loc_group_num-4][loc_num].style.opacity = '0';
            showMesMenu('#D68674', '#874D36', 0); //alert('Нехватает энергии');
        } else if (moneyNum < studyData[loc_num][0]) {
            if (!musikSoundFlag[1]) sound[1].play();
            btnsStudyMenu[loc_group_num-4][loc_num].style.opacity = '0';
            showMesMenu('#D68674', '#874D36', 2); //alert('Нехватает денег');
        } else {
            hideLocation();
            openWindow = [loc_group_num, loc_num, loc_type_num];
            window.localStorage.setItem("openWindowKey4", JSON.stringify(openWindow));
            showLocation();
            btnsMenuExit(event);
        }
    }
}




// MENU CHAR ##############################################################################################################################
// Btns group increasing stats *********************************************************************************************************
const menuCharIncreaseBtns = document.getElementById('btns-increase-menu-char'),
btnExitCharMenu = document.getElementById('menu-char-exit'), exitCharMenu = document.getElementById('btn-menu-char-exit'), 
// Increasing elements
menuCharIncreaseElement = [
    [document.getElementById('click-money-num'),document.getElementById('click-money-add'),document.getElementById('click-money-need-num')],
    [document.getElementById('click-stm-num'),document.getElementById('click-stm-add'),document.getElementById('click-stm-need-num')],
    [document.getElementById('click-joy-num'),document.getElementById('click-joy-add'),document.getElementById('click-joy-need-num')],
    [document.getElementById('click-study-num'),document.getElementById('click-study-add'),document.getElementById('click-study-need-num')],
    [document.getElementById('amount-stm-num'),document.getElementById('amount-stm-add'),document.getElementById('amount-stm-need-num')],
    [document.getElementById('amount-joy-num'),document.getElementById('amount-joy-add'),document.getElementById('amount-joy-need-num')]
];
// Increasing saved numbers: [0] - stat lvl; [1] - stat num; [2] - increase num; [3] - need sp num; 
let menuCharIncreaseNum;
if (window.localStorage.getItem("menuCharIncreaseNumKey4") !== null) {
    menuCharIncreaseNum = JSON.parse(window.localStorage.getItem("menuCharIncreaseNumKey4")); 
} else menuCharIncreaseNum = [[1,1,0.1,1],[1,1,0.1,1],[1,1,0.1,1],[1,1,0.1,1],[1,300,30,1],[1,300,30,1]]; 
// Display char data
for (let i = 0; i < 6; i++) {
    if (i < 4) {
        menuCharIncreaseElement[i][0].innerHTML = Math.round(menuCharIncreaseNum[i][1] * 10) / 10;
        menuCharIncreaseElement[i][1].innerHTML = '+ ' + Math.round(menuCharIncreaseNum[i][2] * 10) / 10;
    } else {
        menuCharIncreaseElement[i][0].innerHTML = Math.round(menuCharIncreaseNum[i][1]);
        menuCharIncreaseElement[i][1].innerHTML = '+ ' + Math.round(menuCharIncreaseNum[i][2]);
    } menuCharIncreaseElement[i][2].innerHTML = menuCharIncreaseNum[i][3]; 
} // SP saved number
const spGroup = document.getElementById('sp'),
quantSPElem = document.getElementById('quant-sp');
let menuCharSPNum;
if (window.localStorage.getItem("menuCharSPNumKey4") !== null) menuCharSPNum = +window.localStorage.getItem("menuCharSPNumKey4"); 
else menuCharSPNum = 0;
// Display sp quant
quantSPElem.innerHTML = menuCharSPNum;
// Adding sp num 
let addSpNum;
if (window.localStorage.getItem("addSpNumKey4") !== null) {
    addSpNum = JSON.parse(window.localStorage.getItem("addSpNumKey4"));
} else addSpNum = [[1,4,10,22,46],[1,4,10,22,46]]; 


// Event listener bnts increase stats ******************************************************
menuCharIncreaseBtns.addEventListener(clickDownEvent, btnsStartFunc06, false);
menuCharIncreaseBtns.addEventListener(clickMoveEvent, btnsMoveFunc06, false);
menuCharIncreaseBtns.addEventListener(clickUpEvent, menuCharBtnsIncrease, false);

function menuCharBtnsIncrease(event) {
    if (!moveFlag) {
        switch (event.target.id) {
            case 'btn-up-click-money': increaseCharDataFunc(0); break;
            case 'btn-up-click-stm': increaseCharDataFunc(1); break;
            case 'btn-up-click-joy': increaseCharDataFunc(2); break;
            case 'btn_up-click_study': increaseCharDataFunc(3); break;
            case 'btn-up-amount-stm': increaseCharDataFunc(4); break;
            case 'btn-up-amount-joy': increaseCharDataFunc(5); break;
        } // Отмена подсветки
        event.target.style.opacity = '0.3';
    }
}
function increaseCharDataFunc(num) {
    let stmMaxLast;
    if (menuCharSPNum >= menuCharIncreaseNum[num][3]) {
        if (!musikSoundFlag[1]) sound[0].play();
        // Увеличение данных за клик
        menuCharIncreaseNum[num][0] += 1;
        menuCharIncreaseNum[num][1] += menuCharIncreaseNum[num][2];
        menuCharIncreaseNum[num][2] *= 1.05;
        // Отнимание sp
        menuCharSPNum -= menuCharIncreaseNum[num][3];
        window.localStorage.setItem("menuCharSPNumKey4", menuCharSPNum); 
        // Add nees sp num
        if (menuCharIncreaseNum[num][0] % 4 == 0) menuCharIncreaseNum[num][3] += 1;
        // Display stat 
        if (num < 4) {
            menuCharIncreaseElement[num][0].innerHTML = Math.round(menuCharIncreaseNum[num][1] * 10) / 10;
            menuCharIncreaseElement[num][1].innerHTML = '+ ' + Math.round(menuCharIncreaseNum[num][2] * 10) / 10;
        } else {
            menuCharIncreaseElement[num][0].innerHTML = Math.round(menuCharIncreaseNum[num][1]);
            menuCharIncreaseElement[num][1].innerHTML = '+ ' + Math.round(menuCharIncreaseNum[num][2])
        } // Display need sp for up
        menuCharIncreaseElement[num][2].innerHTML = menuCharIncreaseNum[num][3]; 
        // Display sp num
        quantSPElem.innerHTML = menuCharSPNum;
        // Increase joyMaxNum
        if (num == 4) {
            joyMaxNum = menuCharIncreaseNum[4][1];
            window.localStorage.setItem("joyMaxNumKey4", joyMaxNum);
            changeJoyBar();
            //console.log('joyMaxNum ' + joyMaxNum);
        } // Increase stmMaxNum
        else if (num == 5) {
            stmMaxLast = stmMaxNum;
            stmMaxNum = menuCharIncreaseNum[5][1];
            // progressStm.max = stmMaxNum;
            window.localStorage.setItem("stmMaxNumKey4", stmMaxNum); 
            stmNum *= (stmMaxNum / stmMaxLast);
            // progressStm.value = stmNum;
            progressStm.style.width = stmNum * 30 / stmMaxNum + '%';
            window.localStorage.setItem("stmNumKey4", stmNum); 
            //console.log('stmMaxNum ' + stmMaxNum);
        } // Set LS menuCharIncreaseNumKey4
        window.localStorage.setItem("menuCharIncreaseNumKey4", JSON.stringify(menuCharIncreaseNum)); 
    } else if (menuCharIncreaseNum[0][0] < 99 && menuCharSPNum - menuCharIncreaseNum[0][3] < 0) { 
        // Shake sp function
        shakeElem(spGroup, quantSPElem, '#8CD9EA');
    }
}

// Event listener bnt exit from char menu *********************************************
exitCharMenu.addEventListener(clickDownEvent, btnsStartFunc03, false);
exitCharMenu.addEventListener(clickMoveEvent, btnsMoveFunc03, false);
exitCharMenu.addEventListener(clickUpEvent, menuCharBtnExit, false);
function menuCharBtnExit() {
    btnsMenuExit();
    exitCharMenu.style.opacity = '0';
}





// MENU SHOP ############################################################################################################################### 
// Btns group items 
const groupShop = document.getElementById('group_shop'),
menuShopItemsBtns = document.getElementById('btns-group_shop'),
// Money and SP quant
moneyElemShop = document.getElementById('money_elem-shop'), 
quantMoneyShop = document.getElementById('quant_money-shop'),
spElemShop = document.getElementById('sp_elem-shop'), 
quantSpShop = document.getElementById('quant_sp-shop');
// Number selected item
let numSelectItem = null;

// Event Listener bnts shop menu **********************************************
menuShopItemsBtns.addEventListener(clickDownEvent, btnsStartFunc03, false);
menuShopItemsBtns.addEventListener(clickMoveEvent, btnsMoveFunc03, false);
menuShopItemsBtns.addEventListener(clickUpEvent, menuShopBtnsItems, false);

function menuShopBtnsItems(event) { 
    if (!moveFlag && !mesClickFlag) {
        if (!musikSoundFlag[1]) sound[0].play(); 
        switch (event.target.id) {
            // Books
            case 'btn-exp_1-shop': openInfoWindShop(0); break;
            case 'btn-exp_2-shop': openInfoWindShop(1); break;
            case 'btn-exp_3-shop': openInfoWindShop(2); break;
            case 'btn-exp_4-shop': openInfoWindShop(3); break;
            case 'btn-exp_5-shop': openInfoWindShop(4); break;
            // Money and SP for watch ads    
            case 'btn_money_1-shop':openInfoWindShop(5); break;
            case 'btn_money_2-shop':openInfoWindShop(6); break;
            case 'btn_money_3-shop':openInfoWindShop(7); break;
            case 'btn_sp_1-shop': openInfoWindShop(8); break;
            case 'btn_sp_2-shop': openInfoWindShop(9); break;
            case 'btn_sp_3-shop': openInfoWindShop(10); break;
            // Purchases money and SP
            case 'btn_money_4-shop':openInfoWindShop(11); break;
            case 'btn_money_5-shop':openInfoWindShop(12); break;
            case 'btn_sp_4-shop': openInfoWindShop(13); break;
            case 'btn_sp_5-shop': openInfoWindShop(14); break;
        } // Отмена подсветки
        event.target.style.opacity = '0';
    } 
}

function openInfoWindShop(num) { 
    // Number choice item
    numSelectItem = num;
    // Display info window 
    groupShop.style.display = 'none';
    //infoWindowGroup.style.display = 'block';
    itemsInfoWindow.style.display = 'block';
    itemInfoWind[numSelectItem].style.display = 'block';
    // Books info wind
    if (numSelectItem < 5) {
        buyItemBtn.style.display = 'block'; buyUseText.style.display = 'block';
        priceInfoWindGroup.style.display = 'block';
        translateMoney(priceInfoWindNum[numSelectItem], priceInfoWindGroup); 
        priceItemInfoWind.innerHTML = priceInfoWindNum[numSelectItem];
    } // Money ans SP for watch ads info wind 
    else if (numSelectItem < 11) {
        // priceInfoWindPurch.style.display = 'block'; priceInfoWindPurch.innerHTML = priceInfoWindNum[numSelectItem];
        watchAdsBtn.style.display = 'block'; watchInfoElem.style.display = 'block';
        // Show ads number
		if (langNum == 1) {
			if (watchAdsPurchNum[numSelectItem-5] == 1 || watchAdsPurchNum[numSelectItem-5] == 5) {
                numAdsShop.innerHTML = watchAdsPurchNum[numSelectItem-5] + ' раз';
            } else numAdsShop.innerHTML = watchAdsPurchNum[numSelectItem-5] + ' раза';
		} else if (langNum == 2) numAdsShop.innerHTML = watchAdsPurchNum[numSelectItem-5] + ' vezes';
		else numAdsShop.innerHTML = watchAdsPurchNum[numSelectItem-5] + ' times';
        // Init item money
        if (numSelectItem < 8) {
            moneyShopItemNum = rewardMoney * 0.8;
            // Show money quant
            if (numSelectItem == 5) infoRewardNum[0].innerHTML = moneyShopItemNum; 
            else if (numSelectItem == 6) infoRewardNum[1].innerHTML = moneyShopItemNum * 3; 
            else if (numSelectItem == 7) infoRewardNum[2].innerHTML = moneyShopItemNum * 6;
        } // Init item sp
        else {
            spShopItemNum = Math.round(rewardMoney / 600);
            // Show sp quant
            if (numSelectItem == 8) infoRewardNum[3].innerHTML = spShopItemNum; 
            else if (numSelectItem == 9) infoRewardNum[4].innerHTML = spShopItemNum * 3; 
            else if (numSelectItem == 10) infoRewardNum[5].innerHTML = spShopItemNum * 6;
        }
    } // Purchases money and SP info wind
    else {
        buyItemBtn.style.display = 'block'; buyText.style.display = 'block';
        priceInfoWindPurch.style.display = 'block'; priceInfoWindPurch.innerHTML = priceInfoWindNum[numSelectItem-6];
    }
}
function translateMoney(money, group) {
    if (money < 10) group.style.transform = 'translateX(0px)';
    else if (money < 100) group.style.transform = 'translateX(-10px)';
    else if (money < 1000) group.style.transform = 'translate(-20px)';
    else if (money < 10000) group.style.transform = 'translate(-35px)';
    else if (money < 100000) group.style.transform = 'translate(-45px)';
    else if (money < 1000000) group.style.transform = 'translate(-60px)';
} 

// Info Window ******************************************************************************************************************************
const infoWindowGroup = document.getElementById('info_wind-shop'),
itemsInfoWindow = document.getElementById('info-windows'), // Items info window
infoWindowBtns = document.getElementById('btns-info_wind'), watchInfoElem = document.getElementById('purch-info-elem'),
itemInfoWind = [document.getElementById('exp_1-info_wind'),document.getElementById('exp_2-info_wind'),document.getElementById('exp_3-info_wind'),document.getElementById('exp_4-info_wind'),document.getElementById('exp_5-info_wind'),document.getElementById('money_1-info_wind'),document.getElementById('money_2-info_wind'),document.getElementById('money_3-info_wind'),document.getElementById('sp_1-info_wind'),document.getElementById('sp_2-info_wind'),document.getElementById('sp_3-info_wind'),document.getElementById('money_4-info_wind'),document.getElementById('money_5-info_wind'),document.getElementById('sp_4-info_wind'),document.getElementById('sp_5-info_wind')],
// Amount of money and sp received
infoRewardNum = [document.getElementById('money_1-info_num'),document.getElementById('money_2-info_num'),document.getElementById('money_3-info_num'),document.getElementById('sp_1-info_num'),document.getElementById('sp_2-info_num'),document.getElementById('sp_3-info_num')],
// Watch video btn
watchAdsBtn = document.getElementById('watch-ads-info_wind'), 
numAdsShop = document.getElementById('ads-num'), waitAdsShop = document.getElementById('ads-wait'),
// Watch ads numbers
watchAdsPurchConst = [1, 2, 3, 1, 2, 3];
let watchAdsPurchNum, moneyShopItemNum, spShopItemNum;
if (window.localStorage.getItem("watchAdsPurchNumKey4") !== null) watchAdsPurchNum = JSON.parse(window.localStorage.getItem("watchAdsPurchNumKey4"));  
else watchAdsPurchNum = [1, 2, 3, 1, 2, 3];
// Group btn buy item
const buyItemBtn = document.getElementById('buy_item-info_wind'),
buyText = document.getElementById('buy-text'), buyUseText = document.getElementById('buy-use-text'),
// "Purchased" message after purchasing an item
purchElem = document.getElementById('purch_elem'),
// Group price item
priceInfoWindPurch = document.getElementById('purch_money-info_wind'),
priceInfoWindGroup = document.getElementById('money-info_wind'),
priceItemInfoWind = document.getElementById('quant_money-info_wind');
let priceInfoWindNum = [300,1750,4100,9200,20300,0,0,0,0]; 

// Event Listener bnts info shop menu *********************************************
infoWindowBtns.addEventListener(clickDownEvent, infoWindStart, false);
infoWindowBtns.addEventListener(clickMoveEvent, infoWindMove, false);
infoWindowBtns.addEventListener(clickUpEvent, infoWindBtns, false);
function infoWindStart(event) {
    moveFlag = false; 
    if (!mesClickFlag && (event.target.id == 'btn-buy_item-info_wind' || event.target.id == 'btn-watch_ads-info_wind')) {
        event.target.style.opacity = '0.3';
    }
}
function infoWindMove(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
    if (event.target.id == 'btn-buy_item-info_wind' || event.target.id == 'btn-watch_ads-info_wind') event.target.style.opacity = '0';
}
function infoWindBtns(event) {
    if (!moveFlag) {
        switch (event.target.id) {
            // Buy item
            case 'btn-buy_item-info_wind':
                // Buy books 
                if (numSelectItem < 5) {
                    if (moneyNum >= priceInfoWindNum[numSelectItem]) {
                        if (!musikSoundFlag[1]) sound[3].play(); 
                        // Уменьшение денег
                        moneyNum -= priceInfoWindNum[numSelectItem];
                        window.localStorage.setItem("moneyKey4", moneyNum);  
                        quantMoneyShop.innerHTML = numFormat.format(Math.round(moneyNum));
                        moneyMainQuant.innerHTML = numFormat.format(Math.round(moneyNum)); 
                        // Hide info wind and show books wind
                        showBooksInfoWind();
                    } // Shake sp function 
                    else shakeElem(moneyElemShop, quantMoneyShop, '#EDEFF4');
                } // Buy purchases money and SP 
                else {
                    if (numSelectItem == 11) purchaseMoney1();
                    else if (numSelectItem == 12) purchaseMoney2();
                    else if (numSelectItem == 13) purchaseSP1();
                    else if (numSelectItem == 14) purchaseSP2();
                }
            break;
            case 'btn-watch_ads-info_wind':
                // if (!rewardFailFlag) showRewardVideo(); // rewarded.show();
                if (gdsdk !== 'undefined' && gdsdk.preloadAd !== 'undefined') {
					gdsdk.showAd('rewarded').then(response => {
						// Ad process done. You can track "SDK_REWARDED_WATCH_COMPLETE" event if that event triggered, that means the user watched the advertisement completely, you can give reward there.
						adNameFlag = 'reward';
					}).catch(error => {
						// An error catched. Please don't give reward here.
					});
				}
            break;
        } // Отмена подсветки
        if (event.target.id == 'btn-buy_item-info_wind' || event.target.id == 'btn-watch_ads-info_wind') event.target.style.opacity = '0';
    }
}
function showBooksInfoWind() {
    itemInfoWind[numSelectItem].style.display = 'none';
    itemsInfoWindow.style.display = 'none';
    booksExpInfoWind.style.display = 'block';
    expNumBooksInfo = addBooksExp[numSelectItem];
    if (langNum == 1) infoBookExpQuant.innerHTML = expNumBooksInfo + ' Опыта';
    else infoBookExpQuant.innerHTML = expNumBooksInfo + ' Exp';
}


// Books Exp info window ***************************************************************************************************************************
const booksExpInfoWind = document.getElementById('books_exp_wind'),
btnsBooksExpInfoWind = document.getElementById('btns-books_exp-info_wind'),
infoBookExpQuant = document.getElementById('info-exp_num'), infoBookExpGroup = document.getElementById('info-exp_num-group');
let lvlUpShopFlag = false, studyEndShopFlag = false,
// Adding exp from books
addBooksExp = [100,600,1400,3200,7200], // [100,400,1600,6400]; Math.pow(2, num*2) * 100
expNumBooksInfo;

// Event Listener bnts Books Exp info window ***************************************
btnsBooksExpInfoWind.addEventListener(clickDownEvent, btnsStartFunc03, false);
btnsBooksExpInfoWind.addEventListener(clickMoveEvent, btnsMoveFunc03, false);
btnsBooksExpInfoWind.addEventListener(clickUpEvent, choiceBookExp, false);

function choiceBookExp(event) { //translateMoney(moneyMainGroup);
    if (!moveFlag) { // && quantBooksNum[numSelectItem] > 0
        switch (event.target.id) {
            case 'btn-info-plant_1':addExpLocsWind(0, 0); break;
            case 'btn-info-plant_2':addExpLocsWind(0, 1); break;
            case 'btn-info-plant_3':addExpLocsWind(0, 2); break;
            case 'btn-info-plant_4':addExpLocsWind(0, 3); break;
            case 'btn-info-plant_5':addExpLocsWind(0, 4); break;
            case 'btn-info-cafe_1': addExpLocsWind(1, 0); break;
            case 'btn-info-cafe_2': addExpLocsWind(1, 1); break;
            case 'btn-info-cafe_3': addExpLocsWind(1, 2); break;
            case 'btn-info-cafe_4': addExpLocsWind(1, 3); break;
            case 'btn-info-cafe_5': addExpLocsWind(1, 4); break;
        } // Отмена подсветки
    } event.target.style.opacity = '0';
}
function addExpLocsWind(num1, num2) { 
    if (expNumBooksInfo > 0) {
        if (!musikSoundFlag[1]) sound[3].play(); 
        // Add job exp ******************************
        if (infoJobLvlElem[num1][num2].style.display == 'block') { 
            jobExpNum[num1][num2] += expNumBooksInfo;
            if (jobExpNum[num1][num2] >= jobExpMaxNum[num1][num2]) {
                lvlUpShopFlag = true;
                while (jobExpNum[num1][num2] >= jobExpMaxNum[num1][num2]) jobLvlUp(num1, num2);
            } window.localStorage.setItem("jobExpNumKey4", JSON.stringify(jobExpNum));
            // Books info wind job exp
            infoJobExpElem[num1][num2].innerHTML = Math.round(jobExpNum[num1][num2]) + ' / ' + Math.round(jobExpMaxNum[num1][num2]);
            if (openWindow[2] == 0 && openWindow[0] == num1 && openWindow[1] == num2) { //progressExp.value = jobExpNum[num1][num2];
                progressExp.style.width = jobExpNum[num1][num2] * 33.5 / jobExpMaxNum[num1][num2] + '%'; 
            }
        } // Add study exp **************************
        else if (infoStudyIcon[num1][num2-1].style.display == 'block') { 
            if ((studyExpMaxNum[num1][num2-1] - studyExpNum[num1][num2-1]) > expNumBooksInfo) {
                studyExpNum[num1][num2-1] += expNumBooksInfo;
                window.localStorage.setItem("studyExpNumKey4", JSON.stringify(studyExpNum));
                infoJobExpElem[num1][num2].innerHTML = Math.round(studyExpNum[num1][num2-1]) + ' / ' + Math.round(studyExpMaxNum[num1][num2-1]);
            } else { 
                studyEndShopFlag = true;
                expNumBooksInfo -= (studyExpMaxNum[num1][num2-1] - studyExpNum[num1][num2-1]);
                jobExpNum[num1][num2] += expNumBooksInfo;
                studyComplete(num1, num2-1);
                if (jobExpNum[num1][num2] >= jobExpMaxNum[num1][num2]) {
                    lvlUpShopFlag = true;
                    while (jobExpNum[num1][num2] >= jobExpMaxNum[num1][num2]) jobLvlUp(num1, num2);
                } window.localStorage.setItem("jobExpNumKey4", JSON.stringify(jobExpNum));
                // Books info wind job exp
                infoJobLvlElem[num1][num2].style.display = 'block'; 
                if (langNum == 1) infoJobLvlElem[num1][num2].innerHTML = jobLvlNum[num1][num2] + ' Ур';
                else infoJobLvlElem[num1][num2].innerHTML = jobLvlNum[num1][num2] + ' Lvl';
                infoJobExpElem[num1][num2].innerHTML = Math.round(jobExpNum[num1][num2]) + ' / ' + Math.round(jobExpMaxNum[num1][num2]);
            } if (openWindow[2] == 3 && openWindow[0] == num1+4 && openWindow[1] == num2-1) {
                // progressExp.value = studyExpNum[openWindow[0]-4][openWindow[1]];
                progressExp.style.width = studyExpNum[openWindow[0]-4][openWindow[1]] * 33.5 / studyExpMaxNum[openWindow[0]-4][openWindow[1]] + '%'; 
            } studyExpElem[num1][num2-1].innerHTML = Math.round(studyExpNum[num1][num2-1]) + ' / ' + studyExpMaxNum[num1][num2-1];
        } // Show zero value book exp after use
        expNumBooksInfo = 0;
        if (langNum == 1) infoBookExpQuant.innerHTML = expNumBooksInfo + ' Опыта';
        else infoBookExpQuant.innerHTML = expNumBooksInfo + ' Exp';
    } // Havnt book exp
    else shakeElem(infoBookExpGroup, infoBookExpQuant, '#EDEFF4'); 
}

// Exit btn and backgr info window ****************************************************************************************************
// Event listener exit btn info wind 
const btnMenuShopExitGroup = document.getElementById('menu_shop-exit'), btnMenuShopExit = document.getElementById('btn-menu_shop-exit');
btnMenuShopExit.addEventListener(clickDownEvent, btnsStartFunc03, false);
btnMenuShopExit.addEventListener(clickMoveEvent, btnsMoveFunc03, false);
btnMenuShopExit.addEventListener(clickUpEvent, closeInfoWindEnd, false);

// Event listener exit backgr info wind 
const exitFonInfoWind = document.getElementById('exit_fon-info_wind');
exitFonInfoWind.addEventListener(clickDownEvent, btnsStartFunc, false);
exitFonInfoWind.addEventListener(clickMoveEvent, btnsMoveFunc, false);
exitFonInfoWind.addEventListener(clickUpEvent, closeInfoWindEnd, false);

function startCloseFon(event) {
    moveFlag = false;
}
function moveCloseFon(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
}
function closeInfoWindEnd(event) {
    if (!moveFlag) {
        // Hide info wind
        if (event.target.id == 'btn-menu_shop-exit') {
            if (!musikSoundFlag[1]) sound[0].play();
            if (booksExpInfoWind.style.display == 'block') booksExpInfoWind.style.display = 'none';
            event.target.style.opacity = '0';
        } if (groupShop.style.display !== 'block') {
            if (itemsInfoWindow.style.display == 'block') {
                itemsInfoWindow.style.display = 'none';
                itemInfoWind[numSelectItem].style.display = 'none';
            } groupShop.style.display = 'block';
            if (buyItemBtn.style.display == 'block') buyItemBtn.style.display = 'none'; 
            if (buyUseText.style.display == 'block') buyUseText.style.display = 'none'; 
            if (buyText.style.display == 'block') buyText.style.display = 'none';
            if (watchAdsBtn.style.display == 'block') {
                watchAdsBtn.style.display = 'none'; watchInfoElem.style.display = 'none';
            } if (purchElem.style.display == 'block') purchElem.style.display = 'none'; // "Purchased" message after purchasing an item
            if (priceInfoWindGroup.style.display == 'block') priceInfoWindGroup.style.display = 'none'; 
            if (priceInfoWindPurch.style.display == 'block') priceInfoWindPurch.style.display = 'none';
        } else if (event.target.id !== 'exit_fon-info_wind') btnsMenuExit();
    } 
}





// MENU OPTIONS ############################################################################################################################
// Credit window
const creditsWindow = document.getElementById('credits-window'),
// Choice lang wind
langWindOpt = document.getElementById('lang-wind-opt'),
// Options btns
btnsOptionsMenu = document.getElementById('btns-options_menu'),
// Кресты в кнопках звука и музыки
musicCross = document.getElementById('no-music-elem'),
soundCross = document.getElementById('no-sound-elem'),
btnsSoundMusik = document.getElementById('btns-sound_musik'),
// Окно пользовательского соглашения
consentWindow = document.getElementById('consent-window'),
yesUserCons = document.getElementById('yes-uc'), noUserCons = document.getElementById('no-uc'), agreeUserCons = document.getElementById('agree-uc'),
btnsConsentWindow = document.getElementById('btns-consent-window'),
// Btn exit options
btnExitOptGroup = document.getElementById('exit-options'), btnExitOptions = document.getElementById('btn-exit-options'),
// Sounds
sound = [document.getElementById('button-sound'),document.getElementById('fail-sound'),document.getElementById('money-sound'),document.getElementById('book-sound'),document.getElementById('lvlup-sound')],
// Musik treck
musik = [document.getElementById('track_1'),document.getElementById('track_2'),document.getElementById('track_3'),document.getElementById('track_4'),document.getElementById('track_5'),document.getElementById('track_6')],
btnTrack = [document.getElementById('btn-track_1'),document.getElementById('btn-track_2'),document.getElementById('btn-track_3'),document.getElementById('btn-track_4'),document.getElementById('btn-track_5'),document.getElementById('btn-track_6')],
btnsTracksGroup = document.getElementById('btns-tracks');
// Musik and sound onn/off flags (0 - musik, 1 - sound)
let musikSoundFlag;
if (window.localStorage.getItem("musikSoundFlagKey4") !== null) {
    musikSoundFlag = JSON.parse(window.localStorage.getItem("musikSoundFlagKey4")); 
} else musikSoundFlag = [false,false];
// Show crosses
if (musikSoundFlag[0]) musicCross.style.display = 'block';
if (musikSoundFlag[1]) soundCross.style.display = 'block';
// Musik treck number
let musikTrackNum;
if (window.localStorage.getItem("musikTrackNumKey4") !== null) {
    musikTrackNum = +window.localStorage.getItem("musikTrackNumKey4"); 
} else musikTrackNum = 0; 
// Play musik and dimming the track button  
if (!musikSoundFlag[0]) musik[musikTrackNum].play();
btnTrack[musikTrackNum].style.opacity = '0.6';

// Обработчик кнопок меню опций ***************************************************************************
btnsOptionsMenu.addEventListener(clickDownEvent, btnsStartFunc03, false); 
btnsOptionsMenu.addEventListener(clickMoveEvent, btnsMoveFunc03, false);
btnsOptionsMenu.addEventListener(clickUpEvent, optionsFunc, false);

function optionsFunc(event) {
    if (!moveFlag) {
        switch(event.target.id) {
            // Open user consent window
            case 'btn-policy':
                messagesMA.style.display = 'block'; consentWindow.style.display = 'block';
                agreeUserCons.style.display = 'none'; yesUserCons.style.display = 'block'; noUserCons.style.display = 'block';
                hideBanner(); //banner.hide(); 
                // window.location.replace("https://barsukstudio.github.io/life_privacy.html");
            break;
            // Open Barsuk Studio page in Google Play
            case 'btn-more-game':
                window.location.replace("https://play.google.com/store/apps/dev?id=6043684000948739501");
            break; 
            // Open credit window
            case 'btn-credits-window':
                creditsWindow.style.display = 'block'; 
            break;   
            // Open lang window
            case 'btn-lang-wind-opt':
                langWindOpt.style.display = 'block'; 
            break;   
        } 
    } event.target.style.opacity = '0';
}

// Event listeners on/off musik and sound btns ************************************************************
btnsSoundMusik.addEventListener(clickDownEvent, btnsStartFunc06); 
btnsSoundMusik.addEventListener(clickMoveEvent, btnsMoveFunc06); 
btnsSoundMusik.addEventListener(clickUpEvent, endMusikSoundBtns);

function endMusikSoundBtns(event) {
    if (!moveFlag) {
        switch (event.target.id) {
            case 'btn-music-volume': 
                if (!musikSoundFlag[0]) {
                    musicCross.style.display = 'block';
                    musikSoundFlag[0] = true; 
                    musik[musikTrackNum].pause();
                    musik[musikTrackNum].currentTime = 0;
                } else {
                    musicCross.style.display = 'none';
                    musikSoundFlag[0] = false; 
                    musik[musikTrackNum].play();
                } window.localStorage.setItem("musikSoundFlagKey4", JSON.stringify(musikSoundFlag));
            break;
            case 'btn-sounds-volume': 
                if (!musikSoundFlag[1]) {
                    soundCross.style.display = 'block';
                    musikSoundFlag[1] = true; 
                } else {
                    soundCross.style.display = 'none';
                    musikSoundFlag[1] = false; 
                    sound[0].play();
                } window.localStorage.setItem("musikSoundFlagKey4", JSON.stringify(musikSoundFlag));
            break;
        } event.target.style.opacity = '0.3';
    } 
}

// Event listeners choice musik tracks ********************************************************************
btnsTracksGroup.addEventListener(clickDownEvent, startChoiceTracks); 
btnsTracksGroup.addEventListener(clickMoveEvent, moveChoiceTracks); 
btnsTracksGroup.addEventListener(clickUpEvent, endChoiceTracks);

function startChoiceTracks(event) {
    moveFlag = false;
    if (!mesClickFlag) event.target.style.opacity = '0.6';
}
function moveChoiceTracks(event) { 
    if (isMobileFlag && !moveFlag) moveFlag = true;
    if (event.target !== btnTrack[musikTrackNum]) event.target.style.opacity = '0.3';
}
function endChoiceTracks(event) {
    if (!moveFlag) {
        switch (event.target.id) {
            case 'btn-track_1': selectTrack(0); break;
            case 'btn-track_2': selectTrack(1); break; 
            case 'btn-track_3': selectTrack(2); break; 
            case 'btn-track_4': selectTrack(3); break; 
            case 'btn-track_5': selectTrack(4); break; 
            case 'btn-track_6': selectTrack(5); break; 
        }
    } 
}
function selectTrack(num) {
    if (!musikSoundFlag[0]) {
        musik[musikTrackNum].pause();
        musik[musikTrackNum].currentTime = 0;
    } btnTrack[musikTrackNum].style.opacity = '0.3';
    musikTrackNum = num; window.localStorage.setItem("musikTrackNumKey4", musikTrackNum); 
    if (!musikSoundFlag[0]) musik[musikTrackNum].play();
    btnTrack[musikTrackNum].style.opacity = '0.6';
}

// Event listeners exit from options menu *****************************************************************
btnExitOptions.addEventListener(clickDownEvent, btnsStartFunc03, false); 
btnExitOptions.addEventListener(clickMoveEvent, btnsMoveFunc03, false);
btnExitOptions.addEventListener(clickUpEvent, btnExitOptionsEnd, false);

function btnExitOptionsEnd(event) {
    if (!moveFlag) {
        if (creditsWindow.style.display == 'block') creditsWindow.style.display = 'none'; 
        else if (consentWindow.style.display == 'block') {
            consentWindow.style.display = 'none'; messagesMA.style.display = 'none';
            showBanner(); //banner.show(); 
        } else btnsMenuExit();
    } event.target.style.opacity = '0';
}

// Обработчики кнопок в окне сброса выбора языка ********************************************************************************************
langWindOpt.addEventListener(clickDownEvent, btnsStartFunc);
langWindOpt.addEventListener(clickMoveEvent, btnsMoveFunc);
langWindOpt.addEventListener(clickUpEvent, changeLangFunc);

function changeLangFunc(event) {
	if (!moveFlag) {
		switch(event.target.id) {	
			case 'btn-lang-eng-opt': selectLang(0); break; 
	        case 'btn-lang-rus-opt': selectLang(1); break; 
	        case 'btn-lang-por-opt': selectLang(2); break; 
		}
	}
}

// Обработчики кнопок окна пользовательского согласия *****************************************************
btnsConsentWindow.addEventListener(clickDownEvent, pushConsentBtns); 
btnsConsentWindow.addEventListener(clickMoveEvent, moveConsentBtns); 
btnsConsentWindow.addEventListener(clickUpEvent, consentWindowBtns);

function pushConsentBtns(event) {
    moveFlag = false;
    event.target.style.opacity = '0.1';
}
function moveConsentBtns(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
    event.target.style.opacity = '0';
}
function consentWindowBtns(event) {
    if (!moveFlag) {
        switch (event.target.id) {
            case 'btn-privacy-policy':
                window.location.replace("https://barsukstudio.github.io/life_privacy.html");
            break;
            case 'btn-relevant-ads':
                consentWindow.style.display = 'none'; messagesMA.style.display = 'none';
                showBanner(); //banner.show(); 
            break;
            case 'btn-not-relevant-ads':
                consentWindow.style.display = 'none'; messagesMA.style.display = 'none';
                showBanner(); //banner.show(); 
            break;
            case 'btn-agree-uc':
                consentWindow.style.display = 'none'; messagesMA.style.display = 'none';
                showBanner(); //banner.show(); 
            break;
        }
    } event.target.style.opacity = '0';
}





// GENERAL FUNCTION ########################################################################################################################
// Stop game ****************************************************************************
function stopGame() {
    // Display money in click elem main wind
    showElemClickNum = 0;
    quantShowElemClick.innerHTML = Math.round(showElemClickNum); 
    // Stop dataChange
    timeLocCount = 0;
    cancelAnimationFrame(dataChangeIntrvl); dataChangeIntrvl = false;
    // Stop char move
    cancelAnimationFrame(charMoveIntrvl);
    // Stop timer for show animal
    if (showAnimalIntrvl) cancelAnimationFrame(showAnimalIntrvl); 
    // Stop animal move
    else if (moveAnimalIntrvl) cancelAnimationFrame(moveAnimalIntrvl); 
}
function contGame() {  
    // Продолжение действий чара
    if (!dataChangeFlag && !dataChangeIntrvl) {
        dataChange(); 
        movePos4Func(); 
        // Continue count show animal
        if (showAnimalIntrvl) showAnimal();
        // Continue move animal
        else if (moveAnimalIntrvl) {
            if (animalNum < 2) moveBirds();
            else moveMonkey(); 
        }
    } 
}

// Touch and swipe functions 0 opacity btn ***********************************************
function btnsStartFunc(event) {
    moveFlag = false; 
}
function btnsMoveFunc(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
}
// Touch and swipe functions 0.3 and 0 opacity btn
function btnsStartFunc03(event) {
    moveFlag = false; 
    if (!mesClickFlag) event.target.style.opacity = '0.3';
}
function btnsMoveFunc03(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
    event.target.style.opacity = '0';
}
// Touch and swipe functions 0.6 and 0.3 opacity btn
function btnsStartFunc06(event) {
    moveFlag = false;
    if (!mesClickFlag) event.target.style.opacity = '0.6';
}
function btnsMoveFunc06(event) { 
    if (isMobileFlag && !moveFlag) moveFlag = true;
    event.target.style.opacity = '0.3';
}

// Shaking money and sp elements ***********************************************************
let shakeElemIntrvl = null;
function shakeElem(group, elem, color) {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, posFlag = 1, moveX = 0, count = 0;
    cancelAnimationFrame(shakeElemIntrvl); 
    if (!musikSoundFlag[1]) sound[1].play();
    elem.style.fill = '#db4949';
    function rafShakeElem() {
        shakeElemIntrvl = requestAnimationFrame(rafShakeElem); 
        now = performance.now(); dt += (now - last); last = now;             
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } if (posFlag == 1) {
                if (moveX < 6) moveX += 3 * k;
                else posFlag = 2;
            } else if (posFlag == 2) {
                if (moveX > -6) moveX -= 3 * k;
                else {
                    posFlag = 1; count += 1;
                }
            } // Смещение денег вправо-влево
            group.style.transform = 'translateX(' + moveX + 'px)';
            // Stop 
            if (count >= 6) {
                cancelAnimationFrame(shakeElemIntrvl);
                group.style.transform = 'translateX(0px)';
                elem.style.fill = color;
            } k = 0;
        }
    } rafShakeElem();
} 

// Функция плавного появления и исчезновения сообщений **************************************
let hideMesIntrvl = null, showMesIntrvl = null;
function slowShowMes(mes, ma) {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, opacNum = 0;
    // Открытие сообщения
    if (ma) ma.style.display = 'block'; 
    mes.style.opacity = opacNum + ''; 
    mes.style.display = 'block'; 
    mesClickFlag = true;     
    function rafSlowShowMes() {
        showMesIntrvl = requestAnimationFrame(rafSlowShowMes); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } opacNum += 0.04 * k; 
            if (opacNum >= 1) {
                opacNum = 1; 
                cancelAnimationFrame(showMesIntrvl);
                setTimeout(function() {mesClickFlag = false},300);
            } mes.style.opacity = opacNum;
            k = 0;
        }
    } rafSlowShowMes(); 
}
function slowHideMes(mes, ma) {
    let last = performance.now(), now, step = 1000 / 60, dt = 0, k = 0, opacNum = 1;   
    mesClickFlag = true;       
    function rafSlowHide() {
        hideMesIntrvl = requestAnimationFrame(rafSlowHide); 
        now = performance.now(); dt += (now - last); last = now;
        if (dt >= step) { 
            while (dt >= step) {
                dt -= step; k += 1;
            } opacNum -= 0.04 * k; 
            if (opacNum <= 0) { 
                opacNum = 1;
                mesClickFlag = false;
                mes.style.display = 'none'; 
                if (ma) ma.style.display = 'none'; 
                cancelAnimationFrame(hideMesIntrvl);
            } mes.style.opacity = opacNum;
            k = 0;
        }
    } rafSlowHide();
}


