"use strict";
document.body.oncontextmenu = function (e) {return false}

window.addEventListener("wheel", (event) => event.preventDefault(), {
	passive: false,
});
  
window.addEventListener("keydown", (event) => {
	if (["ArrowUp", "ArrowDown", " "].includes(event.key)) {
		event.preventDefault();
	}
});

// Определение языка устройства ************************************************************************************************************
let lang = navigator.language || navigator.userLanguage; console.log(lang);
const lang_arr = [document.querySelectorAll(".text_eng"), document.querySelectorAll(".text_rus"), document.querySelectorAll(".text_por")],
btnsLang = [document.getElementById('btn-lang-eng-opt'),document.getElementById('btn-lang-rus-opt'),document.getElementById('btn-lang-por-opt')],
btnsLangSW = [document.getElementById('btn-lang-eng-sw'),document.getElementById('btn-lang-rus-sw'),document.getElementById('btn-lang-por-sw')];
let langNum;
if (window.localStorage.getItem("langKey3") !== null) {
	langNum = +window.localStorage.getItem("langKey3"); 
	showText(lang_arr[langNum]);
} else { 
	if (lang == 'ru-RU' || lang == 'ru') {
		langNum = 1; showText(lang_arr[1]);
	} else if (lang == 'pt-BR' || lang == 'pt') {
		langNum = 2; showText(lang_arr[2]);
	} else {
		langNum = 0; showText(lang_arr[0]);
	}
} btnsLang[langNum].style.opacity = '0.3'; btnsLangSW[langNum].style.opacity = '0.3';

function showText(lang_text) {
	for (let i = 0; i < lang_text.length; i++) lang_text[i].style.display = 'block';
}


// Check mobile device *******************************************************************************************************************
const isMobileFlag = /iPhone|iPad|iPod|Android|IEMobile|BlackBerry|Opera Mini/i.test(navigator.userAgent);
// Touch and mouse events
let clickDownEvent, clickUpEvent, clickMoveEvent;
if (isMobileFlag) {
    clickDownEvent = 'touchstart';
    clickUpEvent = 'touchend';
	clickMoveEvent = 'touchmove';
} else if (!isMobileFlag) {
	clickDownEvent = 'mousedown';
    clickUpEvent = 'mouseup';
	clickMoveEvent = 'mousemove';
} console.log('isMobileFlag = ' + isMobileFlag);




// SCREEN SAVER ###############################################################################################################################
const screenSaver = document.getElementById('game-screen-saver'), 
studioName = document.getElementById('studio'), presentsWord = document.getElementById('presentse-word');
let showWordsIntrvl, hideWordsIntrvl;

// Появление слов
function showWordsFunc() {
    let opacNum1 = 0, opacNum2 = 0;  
    screenSaver.style.display = 'block';       
    function rafShowWordsFunc() {
        showWordsIntrvl = requestAnimationFrame(rafShowWordsFunc); 
        if (opacNum1 < 1) {
            opacNum1 += 0.0125; if (opacNum1 > 1) opacNum1 = 1;
        } else if (opacNum1 >= 1) {
            opacNum2 += 0.0125; 
            if (opacNum2 > 1) {
                opacNum2 = 1; 
                cancelAnimationFrame(showWordsIntrvl);
                setTimeout(function () {
                    hideWordsFunc();
                }, 500);
            }
        } studioName.style.opacity = opacNum1 + '';
        presentsWord.style.opacity = opacNum2 + '';
    } rafShowWordsFunc();
}

// Исчезновение слов
let w_left_hide, w_rigth_hide, secondStartGameFlag;
function hideWordsFunc() {
    let opacNum = 1;         
    function rafHideWordsFunc() {
        hideWordsIntrvl = requestAnimationFrame(rafHideWordsFunc); 
        opacNum -= 0.025;
        if (opacNum < 0) {
            opacNum = 0; 
            cancelAnimationFrame(hideWordsIntrvl);
            showLocation();
            startWindow.style.display = 'block'; mainWindow.style.display = 'block'; 
            clickAreaMA.style.display = 'block';   
            screenSaver.style.display = 'none';
            // Change elements position 
            if (document.documentElement.clientWidth / document.documentElement.clientHeight > 16 / 9) {   // 19/9 > 16/9
                let w = (document.documentElement.clientWidth/document.documentElement.clientHeight) / (16/9) * 100;
                // Лимит смещения птиц вправо
                w_rigth_hide = w + 10;
                // Смещение птиц влево 
                w_left_hide = (w - 100) / 2;
                animalsGroup.style.transform = 'translateX(' + -(w_left_hide + 10) + '%)'; 
                // Смещение элементов влево 
                let elemsToLeft = [btnMenu[0], btnMenu[1], btnMenu[2], btnMenu[3], mesTutorial[1], mesTutorial[2], mesTutorial[3],     
                    mesTutorial[4]];
                for (let i = 0; i < elemsToLeft.length; i++) elemsToLeft[i].style.transform = 'translateX(' + -(w_left_hide / 2) + '%)';
                // Смещение элементов вправо 
                let elemsToRight = [btnStart, btnContinue, btnReset, btnLang, langWindSW, btnExitCharMenu, btnMenuShopExitGroup, btnExitOptGroup, btnMenuExitGroup, btnMenu[4], btnMenu[5], btnMenu[6], btnMenu[7], mesTutorial[5], mesTutorial[6], mesTutorial[7], mesLvlUp];
                for (let i = 0; i < elemsToRight.length; i++) {
                    if (i < 9) elemsToRight[i].style.transform = 'translateX(' + w_left_hide + '%)';
                    else elemsToRight[i].style.transform = 'translateX(' + (w_left_hide / 2) + '%)';
                }
            } else {
                animalsGroup.style.transform = 'translateX(-10%)'; 
                w_left_hide = 0; w_rigth_hide = 110;
            } console.log('w_left_hide ' + w_left_hide);
            // Флаг не первого запуска игры *******************************************************************************************************
            if (window.localStorage.getItem("secondStartGameKey4") !== null) {
                secondStartGameFlag = window.localStorage.getItem("secondStartGameKey4");
                btnContinue.style.display = 'block'; btnReset.style.display = 'block';
            } else {
                btnStart.style.display = 'block';
                btnLang.style.transform = 'translate(' + w_left_hide + '%, -139.3px)';
                langWindSW.style.transform = 'translate(' + w_left_hide + '%, -139.3px)';
            }
        } studioName.style.opacity = opacNum + '';
        presentsWord.style.opacity = opacNum + '';
    } rafHideWordsFunc();
}




// START WINDOW DATA ########################################################################################################################
const startWindow = document.getElementById('game-start-window'),
btnsStartWind = document.getElementById('btns-start-window'), langWindSW = document.getElementById('lang-wind-sw'),
resetWindow = document.getElementById('reset-window'), btnsResetWind = document.getElementById('btns-reset-wind'),
// Кнопки 
btnStart = document.getElementById('sw-start'), btnContinue = document.getElementById('sw-continue'),
btnReset = document.getElementById('sw-reset'), btnLang = document.getElementById('sw-lang');
let moveFlag = false, // Флаг отмены нажатия на кнопку при слайде по кнопке
consentShowFlag; // Флаг показа user consent window при запуске игры

// Номер группы локаций, номер локации в группе, название локации для перехода *****************************************************
let openWindow;
if (window.localStorage.getItem("openWindowKey4") !== null) openWindow = JSON.parse(localStorage.getItem("openWindowKey4")); 
else {
    openWindow = [0, 0, 0]; // 1 - группа локаций; 2 - локация в группе; 3 - вид локаций 
    window.localStorage.setItem("openWindowKey4", JSON.stringify(openWindow));
} 

// Обработчики кнопок *****************************************************************************************************************
btnsStartWind.addEventListener(clickDownEvent, pushWindowBtns);
btnsStartWind.addEventListener(clickMoveEvent, moveWindowBtns);
btnsStartWind.addEventListener(clickUpEvent, startWindowBtns);

function pushWindowBtns(event) {
    moveFlag = false; 
    event.target.style.opacity = '0.3';
}
function moveWindowBtns(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
    event.target.style.opacity = '0';
}
function startWindowBtns(event) {
    if (!moveFlag) {
        if (!musikSoundFlag[1]) sound[0].play();
        switch (event.target.id) {
            case 'btn-sw-start':
                menuOpenNum = null;
                secondStartGameFlag = 1; localStorage.setItem("secondStartGameKey4", secondStartGameFlag); 
                startWindow.style.display = 'none';
                // Изменение кнопок
                btnContinue.style.display = 'block'; 
                btnReset.style.display = 'block';
                btnLang.style.transform = 'translate(' + w_left_hide + '%, 0px)';
                langWindSW.style.transform = 'translate(' + w_left_hide + '%, 0px)';
                btnStart.style.display = 'none';
                // Hide lang wind
                if (langWindSW.style.display == 'block') langWindSW.style.display = 'none';
                // Show tutorial
                if (!finishTutorialFlag) {
                    btnsTutorial.style.display = 'block'; mesTutorial[numTutorial].style.display = 'block';
                    slowShowMes(mesTutorialMA, messagesMA);
                } // Start game
                else if (!dataChangeFlag) {
                    movePos4Func();
                    dataChange();
                    showAnimal();
                } // Show inter ad
				gdsdk.showAd();
            break;
            case 'btn-sw-continue':
                // Hide start window
                menuOpenNum = null;
                startWindow.style.display = 'none';
                // Hide lang wind
                if (langWindSW.style.display == 'block') langWindSW.style.display = 'none';
                // Запуск движений чара и изменения данных или показ сообщения нехватки чего-либо
                if (openWindow[2] == 0) {
                    if (joyNum >= jobJoy * (30 / joyMaxNum) && stmNum >= jobStm) contGame();
                    else {
                        dataChangeFlag = true;
                        if (stmNum < jobStm) showMesMainWind('#D68674', '#874D36', 0);
                    } 
                } else if (openWindow[2] == 1) {
                    if (moneyNum >= houseData[openWindow[1]][0] && stmNum < stmMaxNum) contGame();
                    else {
                        dataChangeFlag = true;
                        if (stmNum >= stmMaxNum) showMesMainWind('#8CD375', '#418435', 0);
                        else if (moneyNum < houseData[openWindow[1]][0]) showMesMainWind('#D68674', '#874D36', 2);
                    }                     
                } else if (openWindow[2] == 2) {
                    if (moneyNum >= entertData[openWindow[1]][0] && stmNum >= entertData[openWindow[1]][2] && joyNum < 30) contGame();
                    else {
                        dataChangeFlag = true;
                        if (joyNum >= 30) showMesMainWind('#8CD375', '#418435', 1);
                        else if (stmNum < entertData[openWindow[1]][2]) showMesMainWind('#D68674', '#874D36', 0);
                        else if (moneyNum < entertData[openWindow[1]][0]) showMesMainWind('#D68674', '#874D36', 2);
                    } 
                } else if (openWindow[2] == 3) {
                    if (completeStudy[openWindow[0]-4][openWindow[1]]) {
                        dataChangeFlag = true;
                        showMesMainWind('#8CD375', '#418435', 3);
                    } else if (moneyNum >= studyData[openWindow[1]][0] && joyNum >= studyData[openWindow[1]][1] * (30 / joyMaxNum) && stmNum >= studyData[openWindow[1]][2]) contGame();
                    else {
                        dataChangeFlag = true;
                        if (joyNum < studyData[openWindow[1]][1] * (30 / joyMaxNum)) showMesMainWind('#D68674', '#874D36', 1); 
                        else if (stmNum < studyData[openWindow[1]][2]) showMesMainWind('#D68674', '#874D36', 0); 
                        else if (moneyNum < studyData[openWindow[1]][0]) showMesMainWind('#D68674', '#874D36', 2); 
                    }  
                } // Show inter ad
				gdsdk.showAd();
            break;
			case 'btn-lang-window':
				langWindSW.style.display = 'block';
			break;  
            case 'btn-show-reset-window':
                resetWindow.style.display = 'block';
            break;
            case 'btn-more-games':
                window.location.replace("https://play.google.com/store/apps/dev?id=6043684000948739501");
            break;
        }
    } event.target.style.opacity = '0';
}
                        
// Обработчики кнопок в окне сброса прогресса ***********************************************************************************************
btnsResetWind.addEventListener(clickDownEvent, startResetBtns); 
btnsResetWind.addEventListener(clickMoveEvent, moveResetBtns); 
btnsResetWind.addEventListener(clickUpEvent, clickResetBtns);

function startResetBtns(event) {
    moveFlag = false;
    event.target.style.opacity = '0.3';
}
function moveResetBtns(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
    event.target.style.opacity = '0';
}
function clickResetBtns(event) {
    if (!moveFlag) {
        if (!musikSoundFlag[1]) sound[0].play(); 
        switch (event.target.id) {
            case 'btn-not-reset':
                resetWindow.style.display = 'none';
            break;
            case 'btn-reset':
                resetWindow.style.display = 'none';
                localStorage.clear();
                consentShowFlag = 'showed'; window.localStorage.setItem("consentWindKey4", consentShowFlag);
                window.location.reload();
            break;
        } 
    } event.target.style.opacity = '0';
}

// Обработчики кнопок в окне сброса выбора языка ******************************************************************************************
langWindSW.addEventListener(clickDownEvent, changeLangStartFunc);
langWindSW.addEventListener(clickMoveEvent, changeLangMoveFunc);
langWindSW.addEventListener(clickUpEvent, changeLangEndFunc);

function changeLangStartFunc(event) {
    moveFlag = false;
}
function changeLangMoveFunc(event) {
    if (isMobileFlag && !moveFlag) moveFlag = true;
}
function changeLangEndFunc(event) {
	if (!moveFlag) {
		switch(event.target.id) {	
			case 'btn-lang-eng-sw': selectLang(0); break; 
	        case 'btn-lang-rus-sw': selectLang(1); break; 
	        case 'btn-lang-por-sw': selectLang(2); break; 
		}
	}
}
function selectLang(num) {
	if (langNum !== num) {
		btnsLangSW[langNum].style.opacity = '0'; btnsLang[langNum].style.opacity = '0';
		for (let i = 0; i < lang_arr[langNum].length; i++) lang_arr[langNum][i].style.display = 'none';
		langNum = num; window.localStorage.setItem("langKey3", langNum);
		showText(lang_arr[langNum]);
		btnsLangSW[langNum].style.opacity = '0.3'; btnsLang[langNum].style.opacity = '0.3'; 
	} if (langWindSW.style.display == 'block') langWindSW.style.display = 'none'; 
	else if (langWindOpt.style.display == 'block') langWindOpt.style.display = 'none';
    // Text in progress joy
    if (openWindow[2] == 0) {
        if (langNum == 1) joyBarExpK.innerHTML = 'Опыт работы x ' + Math.floor(joyNum / 6) / 2;
        else if (langNum == 2) joyBarExpK.innerHTML = 'Exp Prof x ' + Math.floor(joyNum / 6) / 2;
        else joyBarExpK.innerHTML = 'Job Exp x ' + Math.floor(joyNum / 6) / 2;
    } else if (openWindow[2] == 3) {
        if (langNum == 1) joyBarExpK.innerHTML = 'Опыт обучения x ' + Math.floor(joyNum / 6) / 2;
        else if (langNum == 2) joyBarExpK.innerHTML = 'Exp de Estudo x ' + Math.floor(joyNum / 6) / 2;
        else joyBarExpK.innerHTML = 'Study Exp x ' + Math.floor(joyNum / 6) / 2;
    }
}