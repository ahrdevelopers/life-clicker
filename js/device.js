"use strict";
window["GD_OPTIONS"] = {
	"gameId": "9dc27a7cb24a46a685a254f94a9e7f2e",
	"onEvent": function(event) {
		switch (event.name) {
			case "SDK_READY":
				gdsdk.preloadAd('rewarded');
				break;
			case "SDK_GAME_START":
				// advertisement done, resume game logic and unmute audio
				onResume();
                if (!musikSoundFlag[0] && musik[musikTrackNum].paused && visibilityFlag) musik[musikTrackNum].play();
				break;
			case "SDK_GAME_PAUSE":
				// pause game logic / mute audio
				onPause();
                if (!musikSoundFlag[0]) musik[musikTrackNum].pause();
				break;
			case "SDK_GDPR_TRACKING":
				// this event is triggered when your user doesn't want to be tracked
				break;
			case "SDK_GDPR_TARGETING":
				// this event is triggered when your user doesn't want personalised targeting of ads and such
				break;
			// STARTED ADS
			case "STARTED":
				showAdFlag = true; 
                intrstCount = 0;
				break;
			// CLOSE ADS
			case "ALL_ADS_COMPLETED":
				showAdFlag = false;
				if (adNameFlag == 'reward') {
					gdsdk.preloadAd('rewarded');
					// Close mesReward
                    if (messagesMA.style.display == 'block') {
                        slowHideMes(mesReward, messagesMA); rewardImgs[rewardNum].style.display = 'none';
                        if (menuOpenNum == null) contGameReward(); // Continue game
                    } 
				} if (!musikSoundFlag[0] && musik[musikTrackNum].paused && visibilityFlag) musik[musikTrackNum].play();
				break;
			// REWARDED REWARD
			case "SDK_REWARDED_WATCH_COMPLETE":
				console.log('SDK_REWARDED_WATCH_COMPLETE!');
				// Getting reward
                if (messagesMA.style.display == 'block') {
                    if (rewardNum == 0) {
                        moneyNum += rewardMoney; window.localStorage.setItem("moneyKey4", moneyNum); 
                        moneyMainQuant.innerHTML = numFormat.format(Math.round(moneyNum));
                    } else {
                        // Open menu shop
                        openMenu(5); contGameRewardFlag = true;
                        // Show books info wind
                        booksExpInfoWind.style.display = 'block';
                        expNumBooksInfo = addBooksExp[rewardNum-1];
                        if (langNum == 1) infoBookExpQuant.innerHTML = expNumBooksInfo + ' Опыта';
                        else infoBookExpQuant.innerHTML = expNumBooksInfo + ' Exp';
                    }
                } // Getting reward in shop 
                else if (menu_windows[5].style.display == 'block') {
                    watchAdsPurchNum[numSelectItem-5] -= 1;
                    if (watchAdsPurchNum[numSelectItem-5] <= 0) {
                        watchAdsPurchNum[numSelectItem-5] = watchAdsPurchConst[numSelectItem-5];
                        // Receiving money and sp 
                        if (numSelectItem < 8) {
                            if (numSelectItem == 5) moneyNum += moneyShopItemNum; 
                            else if (numSelectItem == 6) moneyNum += moneyShopItemNum * 3; 
                            else if (numSelectItem == 7) moneyNum += moneyShopItemNum * 6;
                            moneyMainQuant.innerHTML = numFormat.format(Math.round(moneyNum)); 
                            quantMoneyShop.innerHTML = numFormat.format(Math.round(moneyNum));
                            window.localStorage.setItem("moneyKey4", moneyNum);
                        } else {
                            if (numSelectItem == 8) menuCharSPNum += spShopItemNum; 
                            else if (numSelectItem == 9) menuCharSPNum += spShopItemNum * 3; 
                            else if (numSelectItem == 10) menuCharSPNum += spShopItemNum * 6;
                            quantSPElem.innerHTML = menuCharSPNum; 
                            quantSpShop.innerHTML = menuCharSPNum;
                            window.localStorage.setItem("menuCharSPNumKey4", menuCharSPNum);
                        } 
                    } 
                    if (langNum == 1) {
                        if (watchAdsPurchNum[numSelectItem-5] == 1 || watchAdsPurchNum[numSelectItem-5] == 5) {
                            numAdsShop.innerHTML = watchAdsPurchNum[numSelectItem-5] + ' раз';
                        } else numAdsShop.innerHTML = watchAdsPurchNum[numSelectItem-5] + ' раза';
                    } else if (langNum == 2) numAdsShop.innerHTML = watchAdsPurchNum[numSelectItem-5] + ' vezes';
                    else numAdsShop.innerHTML = watchAdsPurchNum[numSelectItem-5] + ' times';
                    window.localStorage.setItem("watchAdsPurchNumKey4", JSON.stringify(watchAdsPurchNum));
                }
				break;
		}
	},
};
(function(d, s, id) {
	var js, fjs = d.getElementsByTagName(s)[0];
	if (d.getElementById(id)) return;
	js = d.createElement(s);
	js.id = id;
	js.src = './patch/gamedistribution/main.js?html5.api.gamedistribution.com/main.min.js';
	fjs.parentNode.insertBefore(js, fjs);
}(document, 'script', 'gamedistribution-jssdk'));


// Banner Ads *******************************************************************************************************************************
// window.gdsdk
// .showAd(window.gdsdk.AdType.Display, { containerId: "bannerAd"})
// 	.then(() => console.info('showAd(window.gdsdk.AdType.Display) resolved.'))
// 	.catch(error => console.info(error));



// CLOSE APP ################################################################################################################################
let visibilityFlag = true;

document.addEventListener("visibilitychange", () => {
	if (document.visibilityState === "visible") {
		onResume();
        if (!musikSoundFlag[0] && musik[musikTrackNum].paused && !showAdFlag) musik[musikTrackNum].play();
        visibilityFlag = true;
	} else {
		onPause();
        if (!musikSoundFlag[0]) musik[musikTrackNum].pause();
        visibilityFlag = false;
	}
});

function onPause() {
    // Остановка движков
    if (menuOpenNum == null && messagesMA.style.display !== 'block') stopGame();
}
function onResume() {
    // Продолжение действий чара
    if (menuOpenNum == null && messagesMA.style.display !== 'block') contGame();
}



// Hide load wind and show main window ########################################################################################################
window.onload = function() {
    showWordsFunc();
}


