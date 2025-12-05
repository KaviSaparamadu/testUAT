setnavigationdropdown();

async function setnavigationdropdown() {
    var path = window.location.pathname;
    let data = {
        module_path: path,
    };
    let res = await apicall(`/getnavmodules`, data, "POST");
    if (res[0]) {
        let ht1 = `<ul style="list-style-type: none;">`;
        let mod1 = res[1];
        for (let i in mod1) {
            ht1 += `<li><a href="${mod1[i]["path"]}">${mod1[i]["name"]}</a></li>`;
        }
        ht1 += `</ul>`;
        document.getElementById("nav-modules1").innerHTML = ht1;

        let ht2 = `<ul style="list-style-type: none;">`;
        let mod2 = res[2];
        for (let y in mod2) {
            ht2 += `<li><a href="${mod2[y]["path"]}">${mod2[y]["name"]}</a></li>`;
        }
        ht2 += `</ul>`;
        document.getElementById("nav-modules2").innerHTML = ht2;
    } else {
        console.error("failed...");
    }
}

function togglenavshow() {
    document.getElementById("nav-modules2").style.display = "none";
    document.getElementById("nav-modules1").style.display = "none";
}


async function opennavdrop(ele, pos_ele) {
    togglenavshow();

    var modal_nav = document.getElementById(ele);
    modal_nav.style.display = "block";

    setTimeout(() => {
        document.addEventListener("click", handleOutsideClick);
    }, 0);
}

// Remove navs
function togglenavshow() {
    document.getElementById("nav-modules2").style.display = "none";
    document.getElementById("nav-modules1").style.display = "none";
    document.removeEventListener("click", handleOutsideClick);
}

function handleOutsideClick(event) {
    const nav1 = document.getElementById("nav-modules1");
    const nav2 = document.getElementById("nav-modules2");

    if (
        !nav1.contains(event.target) &&
        !nav2.contains(event.target)
    ) {
        togglenavshow();
    }
}

