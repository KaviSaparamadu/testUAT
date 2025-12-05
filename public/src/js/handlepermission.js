let prod = returnprod()?returnprod():false;

if(true){
    setLockIcon();
}
async function setLockIcon(){
    let tabs = document.getElementsByClassName('item');
    let module = tabs[0]?tabs[0].getAttribute("data-module-id"):0;
    let res = await apicall(`/api/get-tab-lock?module=${module}`);
    let locked = res[0]?res[1]:[];
    for(let a in tabs) {
        if(tabs[a].parentElement && tabs[a].parentElement.id=='content'){
            let tab_seq= tabs[a].getAttribute("data-tab");
            let filtered = locked.filter((i)=>i.tab==tab_seq);
            if(filtered.length==1){
                let tabName = tabs[a].innerText;
                tabs[a].innerHTML = `${tabName}&nbsp;<span class="material-symbols-outlined closelock" onclick="openmodule(this)">lock</span>`;
            }else{
                let tabName = tabs[a].innerText;
                tabs[a].innerHTML = `${tabName}&nbsp;<span class="material-symbols-outlined openlock" onclick="lockmodule(this)">lock_open_right</span>`;
            }
        }
    }
}

async function lockmodule(ele){
    let parent = ele.parentElement;
    let module = parent.getAttribute('data-module-id');
    let tab = parent.getAttribute('data-tab');
    let data = {
        module:module,
        tab:tab
    }
    let res = await apicall(`/api/set-tab-lock/`,data,'POST');
    if(res[0]){
        let tabName = ele.parentElement.innerText;
        let tabnamear = tabName.split('\nlock_open_right');
        console.log(tabnamear);
        ele.parentElement.innerHTML = `${tabnamear[0]}&nbsp;<span class="material-symbols-outlined closelock" onclick="openmodule(this)">lock</span>`;
    }else{
        alert('System Error');
    }
}

async function openmodule(ele){
    let parent = ele.parentElement;
    let module = parent.getAttribute('data-module-id');
    let tab = parent.getAttribute('data-tab');
    let data = {
        module:module,
        tab:tab
    }
    let res = await apicall(`/api/remove-tab-lock/`,data,'POST');
    if(res[0]){
        let tabName = ele.parentElement.innerText;
        let tabnamear = tabName.split('\nlock');
        console.log(tabnamear);
        ele.parentElement.innerHTML = `${tabnamear[0]}&nbsp;<span class="material-symbols-outlined openlock" onclick="lockmodule(this)">lock_open_right</span>`;
    }else{
        alert('System Error');
    }
}
