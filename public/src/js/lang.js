var defaultlang = 'english'
var wordlist = [];
getdefaultlang();

async function getdefaultlang() {
    let res = await apicall(`/getdefaultlang`, [], 'GET');
    if (res[0]) {
        defaultlang = res[1]['value'];
    }
}

async function setlang(lang) {
    await apicall(`/setdefaultlang`, {lang: lang}, 'GET');
    defaultlang = await lang;
    return true;
}


async function selectOption(el) {
    let lanattr = el.getAttribute("data-lang-type");
    if (lanattr != defaultlang) {
        document.getElementById('translator-warn').style.display = 'block';
        const allElements = document.querySelectorAll('*');
        for (let i in allElements) {
            if (!isnottranslate(allElements[i].classList)) {
                if (allElements[i].tagName != undefined && allElements[i].tagName != 'BODY' && allElements[i].tagName != 'TITLE' && allElements[i].tagName != 'IMG' && allElements[i].tagName != 'SCRIPT' && allElements[i].tagName != 'INPUT' && allElements[i].tagName != 'TEXTAREA' && allElements[i].tagName != 'HTML' && allElements[i].tagName != 'LINK' && allElements[i].tagName != 'META' && allElements[i].tagName != 'HEAD' && allElements[i].tagName != 'STYLE') {
                    if (allElements[i].childElementCount == 0) {
                        if (allElements[i].id) {
                            if (allElements[i].innerText != '') {
                                let x = Number(allElements[i].innerText);
                                if (!x) {
                                    let temp = {
                                        tag_name: allElements[i].tagName,
                                        ele: allElements[i].id,
                                        text: allElements[i].innerText ? allElements[i].innerText.trim().replace(/\n/g, '') : ''
                                    }
                                    wordlist.push(temp);
                                }
                            }

                        } else {
                            if (allElements[i].innerText != '') {
                                let x = Number(allElements[i].innerText);
                                if (!x) {
                                    allElements[i].id = generatestring()
                                    let temp1 = {
                                        tag_name: allElements[i].tagName,
                                        ele: allElements[i].id,
                                        text: allElements[i].innerText ? allElements[i].innerText.trim().replace(/\n/g, '') : ''
                                    }
                                    wordlist.push(temp1)
                                }
                            }
                        }
                    }
                }
            }
        }
        await dotranslate(lanattr);
        document.getElementById('translator-warn').style.display = 'none';
        document.getElementById("selectedOption").innerText = el.innerText;
        document.getElementById("dropdownMenu").classList.remove("show");
    }
}

async function dotranslate(lang) {
    for (let n in wordlist) {
        if (wordlist[n].text != "") {
            let res1 = await apicall(`/getword?word=${wordlist[n].text}&lang=${lang}`, [], 'GET');
            if (res1[0]) {
                document.getElementById(wordlist[n].ele).innerText = res1[1];
            } else {
                let res = await apicall(`https://ocr.gpit.io/translator.php?lang=${lang}&deflang=${defaultlang}&str=${wordlist[n].text}`);
                document.getElementById(wordlist[n].ele).innerText = res[0];
                let res2 = await apicall(`/setword?lang=${lang}&word=${wordlist[n].text}&translated=${res[0]}`);
            }
        }
    }
    setlang(lang);
    return true;
}

function isnottranslate(classes) {
    var state = false;
    for (let i in classes) {
        if (classes[i] == 'notrans' || classes[i] == 'material-symbols-outlined') {
            state = true;
        }
    }
    return state;
}

function generatestring() {
    var string_ = `ABCDEFGHIJKLMNOPQRSTXYUVWZabcdefghijklomnopqrt_1236547890`;
    let lenstr = string_.length;
    let genstring = '';
    for (let i = 0; i < 10; i++) {
        let arindex = randomInteger(1, (lenstr - 1));
        genstring += string_[arindex];

    }
    return genstring;
}

function randomInteger(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

