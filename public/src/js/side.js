// Toggle classes for menu
let navigation = document.querySelector(".navigation");
let main = document.querySelector(".main");
let topbar = document.querySelector(".topbar");
let footer = document.querySelector(".footer");
let arrows = document.querySelectorAll(".first");
let resetTabs = document.querySelector(".reset_tabs");
let languageSec = document.querySelector(".languange_sec");
let restMain = document.querySelector(".reset_tabs_main");

// Open icon
document.getElementById("menu-icon").addEventListener("click", async function () {
    if (window.innerWidth <= 767) {
        navigation.style.width = "280px";
        main.style.width = "calc(100% - 280px)";
        main.style.left = "280px";
        topbar.style.width = "calc(100% - 280px)";
        topbar.style.left = "280px";
        footer.style.width = "calc(100% - 280px)";
        footer.style.left = "280px";
        document.getElementById("page-path").style.display = "none";
        document.getElementById("menu-icon").style.display = "none";
        document.getElementById("close-icon").style.display = "block";
        document
            .querySelectorAll(".dropdown_display")
            .forEach((el) => (el.style.display = "none"));

        document
            .querySelectorAll(".page-path")
            .forEach((el) => (el.style.display = "none"));

        if (resetTabs) resetTabs.style.width = "calc(100vw - 657px)";
        if (languageSec) languageSec.style.marginRight = "269px";

    } else {
        navigation.classList.remove("active");
        main.classList.remove("active");
        topbar.classList.remove("active");
        footer.classList.remove("active");
        arrows.forEach((arrow) => arrow.classList.remove("remove"));
        document.getElementById("menu-icon").style.display = "none";
        document.getElementById("close-icon").style.display = "block";

        if (resetTabs) resetTabs.style.transition = "width 0.3s ease";
        if (restMain) restMain.style.transition = "left 0.3s ease";
        if (languageSec)
            languageSec.style.transition = "margin-right 0.3s ease";

        setTimeout(() => {
            if (restMain) restMain.style.left = "";
            if (resetTabs) resetTabs.style.width = "";
            if (languageSec) languageSec.style.marginRight = "249px";

        }, 100);
        setTimeout(() => {
            document
                .getElementById("contentr")
                .scrollBy({left: 550, behavior: "smooth"});
        }, 500);
    }
});


// Close icon
document.getElementById("close-icon").addEventListener("click", function () {
    if (window.innerWidth <= 767) {
        navigation.style.width = "60px";
        main.style.width = "calc(100% - 60px)";
        main.style.left = "60px";
        topbar.style.width = "calc(100% - 60px)";
        topbar.style.left = "60px";
        footer.style.width = "calc(100% - 60px)";
        footer.style.left = "60px";
        document.getElementById("page-path").style.display = "block";
        document.getElementById("menu-icon").style.display = "block";
        document.getElementById("close-icon").style.display = "none";
        document.querySelectorAll(".dropdown_display").forEach((el) => {
            el.style.display = "flex";
            el.style.alignItems = "center";
            el.style.gap = "6px";
            el.style.marginTop = "20px";
            el.style.marginRight = "20vw";
        });
        if (resetTabs) resetTabs.style.width = "calc(100vw - 445px)";
        if (restMain) restMain.style.left = "335px";
        if (languageSec) languageSec.style.marginRight = "280px";


    } else {
        navigation.classList.add("active");
        main.classList.add("active");
        topbar.classList.add("active");
        footer.classList.add("active");
        arrows.forEach((arrow) => arrow.classList.add("remove"));
        document.getElementById("menu-icon").style.display = "block";
        document.getElementById("close-icon").style.display = "none";

        if (resetTabs) resetTabs.style.transition = "width 0.3s ease";
        if (restMain) restMain.style.transition = "left 0.3s ease";
        if (languageSec)
            languageSec.style.transition = "margin-right 0.3s ease";

        setTimeout(() => {
            if (resetTabs) resetTabs.style.width = "calc(100vw - 520px)";
            if (restMain) restMain.style.left = "115px";
            if (languageSec) languageSec.style.marginRight = "280px";

        }, 100);
    }
});

$(document).ready(function () {
    // Load opened submodule from localStorage
    let openedSubmodule = localStorage.getItem("openedSubmodule");

    if (openedSubmodule) {
        // Retrieve saved styles for the opened submodule from localStorage
        let element = $(`.feat-show${openedSubmodule}`);
        let subModule = $(`#sub_show${openedSubmodule}`);
        let moduleTitle = $(`#module_name${openedSubmodule}`);
        let feetBtn = $(`#feat-btn${openedSubmodule}`);
        let moduleIcon = $(`#module_icon${openedSubmodule}`);

        // Apply saved styles from localStorage
        element.addClass("show").css("display", "block");
        // subModule.css("border", "2px solid #aaa");
        moduleTitle.css("font-weight", "bold");
        feetBtn.css(
            "background-color",
            localStorage.getItem(`feat-btn${openedSubmodule}-bg`) || ""
        ); // Apply stored background color
        feetBtn.css(
            "color",
            localStorage.getItem(`feat-btn${openedSubmodule}-color`) || ""
        ); // Apply stored text color

        element.find("li").css("background-color", "white");
        moduleIcon.find(".material-symbols-outlined").css("font-weight", "500");
        element.find(".icon1, .title").css("color", "black");
        element.find(".arrow-icon").css("color", "black");
    }

    // Handle click event on the feat-btn links
    $('a[id^="feat-btn"]').on("click", function () {
        let clickedId = $(this).attr("id"); // Get the clicked button's ID
        let clickedSubmoduleId = clickedId.replace("feat-btn", ""); // Extract submodule ID

        localStorage.setItem("openedSubmodule", clickedSubmoduleId); // Store the clicked submodule ID in localStorage

        // Check if the clicked button already has the background color
        let currentBgColor = $(this).css("background-color");
        if (currentBgColor === "rgb(255, 255, 255)") {
            // Check if it's white
            // If it does, remove the background color
            $(this).css({
                "background-color": "", // Remove background color
                color: "", // Reset text color
            });
            // Store the reset state in localStorage
            localStorage.removeItem(`feat-btn${clickedSubmoduleId}-bg`);
            localStorage.removeItem(`feat-btn${clickedSubmoduleId}-color`);
        } else {
            // Otherwise, apply the background color and text color
            $(this).css({
                "background-color": "white", // Set background to white
                color: "black", // Set text color to black for visibility
            });
            // Store the state in localStorage
            localStorage.setItem(`feat-btn${clickedSubmoduleId}-bg`, "white");
            localStorage.setItem(
                `feat-btn${clickedSubmoduleId}-color`,
                "black"
            );
        }

        // Optionally reset the styles for other buttons
        $('a[id^="feat-btn"]').not(this).css({
            "background-color": "", // Reset background color of other feat-btn elements
            color: "", // Reset text color of other feat-btn elements
        });

        // Reset the styles in localStorage for other feat-btns
        $('a[id^="feat-btn"]')
            .not(this)
            .each(function () {
                let otherId = $(this).attr("id").replace("feat-btn", "");
                localStorage.removeItem(`feat-btn${otherId}-bg`);
                localStorage.removeItem(`feat-btn${otherId}-color`);
            });
    });
});

async function moduleviewtoggle(modid, mainModuleName) {
    await closeOtherItems(`.feat-show${modid}`);

    let element = $(`.feat-show${modid}`);
    let subModule = $(`#sub_show${modid}`);
    let moduleTitle = $(`#module_name${modid}`);
    let moduleIcon = $(`#module_icon${modid} img`);

    // Remove borders and bold effect from all submodules
    $("[id^='sub_show']").css("border", "none");
    $("[id^='module_name']").css("font-weight", "normal");

    // Set background color of all li elements under the ul to white
    $(".feat-show").find("li").css("background-color", "white");

    // Change the color of the corresponding name, icon, and arrow to black
    $(".feat-show").find(".icon1, .title").css("color", "black");
    $(".feat-show").find(".arrow-icon").css("color", "black");

    // Remove invert filter from all icons
    $("[id^='module_icon'] img").css("filter", "none");

    if (!element.hasClass("show")) {
        element.addClass("show").css("display", "block");
        moduleTitle.css("font-weight", "bold");
        localStorage.setItem("openedSubmodule", modid);

        element.find("li").css("background-color", "white");
        element.find(".icon1, .title").css("color", "black");
        element.find(".arrow-icon").css("color", "black");

        // Apply invert filter to the clicked icon
        moduleIcon.css("filter", "invert(1)");
    } else {
        element.removeClass("show").css("display", "none");
        subModule.css("border", "none");
        moduleTitle.css("font-weight", "normal");
        localStorage.removeItem("openedSubmodule");

        element.find("li").css("background-color", "transparent");
        element.find(".icon1, .title").css("color", "");
        element.find(".arrow-icon").css("color", "");

        // Remove invert filter
        moduleIcon.css("filter", "none");
    }

    event.preventDefault();
    updateBreadcrumb(mainModuleName);
    updateBreadcrumbVisibility();
}

window.addEventListener("load", function () {
    loadBreadcrumb();

    const openedSubmodule = localStorage.getItem("openedSubmodule");
    if (openedSubmodule) {
        $(`.feat-show${openedSubmodule}`)
            .removeClass("show")
            .css("display", "none");
        localStorage.removeItem("openedSubmodule"); // Ensure it doesn't persist after refresh
    }

    // Reset background color of all modules to default
    $(".sub-module").css("background-color", ""); // Change '' to your default color if needed
});

async function closeOtherItems(excludeClass) {
    let elements = document.querySelectorAll(".nsubs");

    elements.forEach((el) => {
        if (
            !el.classList.contains(excludeClass.replace(".", "")) &&
            el.classList.contains("show")
        ) {
            el.classList.remove("show");
            el.style.display = "none";
        }
    });
}

$(document).ready(function () {
    // Toggle classes for feat-show
    $(".feat-btn").click(function (event) {
        $(".feat-show").toggleClass("show");
        closeOtherItems(".feat-show");
        event.preventDefault();
        localStorage.setItem("openedItem", "0");
    });
});

// display user modal
function displayUserModal(event) {
    event.preventDefault();
}

// display system setting modal
async function displaySystemModal(event) {
    var systemDialog = document.getElementById("system_setting_dialog");
    if (
        systemDialog.style.display === "none" ||
        systemDialog.style.display === ""
    ) {
        systemDialog.style.display = "block";
    } else {
        systemDialog.style.display = "none";
    }
    event.preventDefault();
}

async function displayModal(event, mainModuleName, subModuleName) {
    await deletemodal();
    // Detect if the user is on a mobile device
    if (window.innerWidth <= 768) {
        navigation.style.width = "60px";
        main.style.width = "calc(100% - 60px)";
        main.style.left = "60px";
        topbar.style.width = "calc(100% - 60px)";
        topbar.style.left = "60px";
        footer.style.width = "calc(100% - 60px)";
        footer.style.left = "60px";

    }

    const containerDiv = document.createElement("div");
    containerDiv.classList.add("modal-container");

    const tempDiv = document.createElement("dialog");
    tempDiv.classList.add("system_setting_dialog");

    const arrowDiv = document.createElement("div");
    arrowDiv.classList.add("arrow");

    containerDiv.appendChild(tempDiv);
    containerDiv.appendChild(arrowDiv);

    var navele = document.getElementById("nav" + event);
    var offset = navele.getBoundingClientRect();

    // Hide the arrow icon based on the event id
    let arrowIcon = document.getElementById("arrow_r" + event);
    if (arrowIcon) {
        arrowIcon.style.display = "none"; // Hide the arrow icon
    }

    tempDiv.style.left = `${offset.right}px`;

    let res = await apicall(`/getsubmodules?id=${event}`, [], "GET");
    let modules = res["modules"];

    // let ht = `<ul>`;
    let ht = `<h5 style="text-align: center;">${mainModuleName} / ${subModuleName}</h5><ul>`;
    for (let x in modules) {
        ht += `<li class="page_module">
                    <a href='${modules[x].path}?module=${modules[x].id}' onclick="updateBreadcrumb('${mainModuleName}', '${subModuleName}', '${modules[x].name}')" title='${modules[x].description}'>
                        <span class="material-symbols-outlined">${modules[x]["icon"]}</span><span class="sub_module_name">${modules[x].name}</span>
                    </a>
                </li>`;
    }
    ht += `</ul>`;

    tempDiv.innerHTML = ht;

    navele.insertAdjacentElement("afterend", containerDiv);

    tempDiv.showModal();

    let contentHeight = tempDiv.scrollHeight + 2;
    if (contentHeight > window.innerHeight * 0.8) {
        contentHeight = window.innerHeight * 0.8;
    }
    tempDiv.style.height = `${contentHeight}px`;

    let dialogTop = offset.top - contentHeight / 2 + navele.clientHeight / 2;
    tempDiv.style.top = `${Math.max(0, dialogTop)}px`;

    let linkElement = document.getElementById("nav" + event);
    if (linkElement) {
        linkElement.style.backgroundColor = "#aaaaaa";
    }

    // **Option 1: Click outside to close using `backdrop` click**
    tempDiv.addEventListener("click", (e) => {
        if (e.target === tempDiv) {
            tempDiv.close();
            containerDiv.remove();
            let arrowIcon = document.getElementById("arrow_r" + event);
            if (arrowIcon) {
                arrowIcon.style.display = "block";
            }
            let linkElement = document.getElementById("nav" + event);
            if (linkElement) {
                linkElement.style.backgroundColor = "";
            }
        }
    });

    // **Option 2: Escape key to close**
    tempDiv.addEventListener("cancel", () => {
        tempDiv.close();
        containerDiv.remove();
        let arrowIcon = document.getElementById("arrow_r" + event);
        if (arrowIcon) {
            arrowIcon.style.display = "block";
        }
        let linkElement = document.getElementById("nav" + event);
        if (linkElement) {
            linkElement.style.backgroundColor = "";
        }
    });

    updateBreadcrumb(mainModuleName, subModuleName);
    updateBreadcrumbVisibility();
}

document.addEventListener("DOMContentLoaded", function () {
    const highlightedBeadId = localStorage.getItem("highlightedId");
    const highlightedModuleId = localStorage.getItem("highlightedModuleId");

    if (highlightedBeadId) {
        const beadElement = document.querySelector(
            `.sub_menu[data-id='${highlightedBeadId}']`
        );
        if (beadElement) {
            beadElement.style.backgroundColor = "#e91e63";
        }
    }

    if (highlightedModuleId) {
        const moduleElement = document.querySelector(
            `.mainmod${highlightedModuleId}`
        );
        if (moduleElement) {
            moduleElement.style.backgroundColor = "#e91e63";
        }
    }
});

function showBead(mainModuleName, subModuleName, element, subModuleId) {
    updateBreadcrumb(mainModuleName, subModuleName);
    updateBreadcrumbVisibility();

    document.querySelectorAll(".sub_menu").forEach(function (link) {
        link.style.backgroundColor = "";
    });

    if (element) {
        element.style.backgroundColor = "#e91e63";
        localStorage.setItem("highlightedId", subModuleId);
        localStorage.removeItem("highlightedModuleId");
    }
}

function showModule(mainModuleName, moduleId) {
    updateBreadcrumb(mainModuleName);
    updateBreadcrumbVisibility();

    document.querySelectorAll('a[id^="feat-btn"]').forEach(function (link) {
        link.style.backgroundColor = "";
    });

    const element = document.querySelector(`.mainmod${moduleId}`);
    if (element) {
        element.style.backgroundColor = "#e91e63";
        localStorage.setItem("highlightedModuleId", moduleId);
        localStorage.removeItem("highlightedId");
    }
}

// Ensure closeOtherItems and highlight the module after page refresh
document.addEventListener("DOMContentLoaded", async function () {
    const highlightedModuleId = localStorage.getItem("highlightedModuleId");

    if (highlightedModuleId) {
        // Ensure elements are ready before calling closeOtherItems
        setTimeout(async () => {
            await closeOtherItems(`.mainmod${highlightedModuleId}`);

            // Reapply background color for persistence
            const element = document.querySelector(
                `.mainmod${highlightedModuleId}`
            );
            if (element) {
                element.style.backgroundColor = "#e91e63";
            }
        }, 50); // Small delay to ensure DOM readiness
    }
});

function deletemodal() {
    var containers = document.getElementsByClassName("modal-container");
    if (containers.length > 0) {
        for (const container of containers) {
            try {
                container.remove();
            } catch (e) {

            }
        }
    }
}

function updateBreadcrumb(mainModule, subModule = "", subSubModule = "") {
    if (document.getElementById("main-module")) {
        document.getElementById("main-module").innerText = mainModule;
    }
    if (document.getElementById("sub-module")) {
        document.getElementById("sub-module").innerText = subModule;
    }
    if (document.getElementById("sub-sub-module")) {
        document.getElementById("sub-sub-module").innerText = subSubModule;
    }

    localStorage.setItem(
        "breadcrumb",
        JSON.stringify({
            mainModule: mainModule,
            subModule: subModule,
            subSubModule: subSubModule,
        })
    );

    localStorage.removeItem("highlightedId");
    localStorage.removeItem("highlightedModuleId");
}

function loadBreadcrumb() {
    const breadcrumb = JSON.parse(localStorage.getItem("breadcrumb"));
    if (breadcrumb) {
        if (document.getElementById("main-module")) {
            document.getElementById("main-module").innerText =
                breadcrumb.mainModule;
        }
        if (document.getElementById("sub-module")) {
            document.getElementById("sub-module").innerText =
                breadcrumb.subModule;
        }
        if (document.getElementById("sub-sub-module")) {
            document.getElementById("sub-sub-module").innerText =
                breadcrumb.subSubModule;
        }
        updateBreadcrumbVisibility();
    }
}

function updateBreadcrumbVisibility() {
    const mainModuleElement = document.getElementById("main-module");
    const subModuleElement = document.getElementById("sub-module");
    const subSubModuleElement = document.getElementById("sub-sub-module");

    if (mainModuleElement && mainModuleElement.innerText) {
        mainModuleElement.style.display = "inline";
    } else {
        mainModuleElement.style.display = "none";
    }

    if (subModuleElement && subModuleElement.innerText) {
        subModuleElement.style.display = "inline";
    } else {
        subModuleElement.style.display = "none";
    }

    if (subSubModuleElement && subSubModuleElement.innerText) {
        subSubModuleElement.style.display = "inline";
    } else {
        subSubModuleElement.style.display = "none";
    }

    const separatorSpans = document.querySelectorAll(
        ".page-path span.separator"
    );
    separatorSpans.forEach((span, index) => {
        span.style.display = "none";
    });

    if (
        mainModuleElement &&
        mainModuleElement.innerText &&
        subModuleElement &&
        subModuleElement.innerText
    ) {
        separatorSpans[0].style.display = "inline";
    }

    if (
        subModuleElement &&
        subModuleElement.innerText &&
        subSubModuleElement &&
        subSubModuleElement.innerText
    ) {
        separatorSpans[1].style.display = "inline";
    }
}

window.addEventListener("load", loadBreadcrumb);

function openModalPer(event) {
    event.preventDefault();
    document.getElementById("personal-info").style.display = "block";
}

function closeModalPer() {
    document.getElementById("personal-info").style.display = "none";
}

function openModalSec(event) {
    event.preventDefault();
    document.getElementById("security").style.display = "block";
}

function closeModalSec() {
    document.getElementById("security").style.display = "none";
}

$(document).ready(function () {
    $(".accordion-list > li > .answer").hide();

    $(".accordion-list > li > h3").click(function () {
        var $parentLi = $(this).parent();

        if ($parentLi.hasClass("active")) {
            $parentLi.removeClass("active").find(".answer").slideUp();
        } else {
            $(".accordion-list > li.active .answer").slideUp();
            $(".accordion-list > li.active").removeClass("active");
            $parentLi.addClass("active").find(".answer").slideDown();
        }
        return false;
    });
});

document
    .getElementById("changePasswordForm")
    .addEventListener("submit", function (e) {
        e.preventDefault(); // Prevent page refresh

        let userId = document.getElementById("user_id").value;
        let currPass = document.getElementById("curr-pass").value;
        let newPass = document.getElementById("password").value;
        let confirmPass = document.getElementById("confirm_password").value;
        let csrfToken = document.querySelector('input[name="_token"]').value;

        // Clear previous error messages
        document.getElementById("error-messages").innerHTML = "";

        fetch("/changePassword", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "X-CSRF-TOKEN": csrfToken,
            },
            body: JSON.stringify({
                user_id: userId,
                currpass: currPass,
                password: newPass,
                password_confirmation: confirmPass, // Laravel's "confirmed" rule
            }),
        })
            .then((response) => response.json())
            .then((data) => {
                if (data.success) {
                    // Clear previous error messages
                    document.getElementById("error-messages").innerHTML = "";


                    // Redirect to logout route after successful password change
                    window.location.href = "/logout"; // Redirect to logout
                } else {
                    // Display errors
                    let errorMessages = "<ul>";
                    if (data.errors.currpass) {
                        errorMessages += `<span class="err">${data.errors.currpass}</span>`;
                    }
                    if (data.errors.password) {
                        errorMessages += `<span class="err">${data.errors.password[0]}</span>`;
                    }
                    if (data.errors.password_confirmation) {
                        errorMessages += `<span class="err">${data.errors.password_confirmation[0]}</span>`;
                    }
                    errorMessages += "</ul>";

                    // Display the error messages in the error-messages div
                    document.getElementById("error-messages").innerHTML =
                        errorMessages;
                }
            })
            .catch((error) => {
                console.error("Request Failed:", error);
                document.getElementById("error-messages").innerHTML =
                    "<p>An error occurred while processing the request.</p>";
            });
    });

$(document).ready(async function () {
    const getdata = await apicall(`/get-user-details`, 'GET');
    if (getdata[0]) {
        let data = getdata[1];
        if (data[0] && data[0].email && data[0].fullname) {
            $("#email").val(data[0].email);
            $("#fullname").val(data[0].fullname);
        }
    }
});

function enableField(fieldId) {
    var field = document.getElementById(fieldId);
    var editIcon = document.getElementById("edit-" + fieldId);
    var saveButton = document.getElementById("save-btn-" + fieldId);

    // Enable the input field and focus
    field.disabled = false;
    field.style.backgroundColor = "#fff"; // Optional: Change background color to white when enabled
    field.focus(); // Focus the input field when it is enabled

    // Hide the edit icon and show the save button
    editIcon.style.display = "none";
    saveButton.style.display = "inline-block"; // Display the save button
}

const maxResizable = 100; // Change this value to any number you want
const styleSheet = document.createElement("style");
document.head.appendChild(styleSheet);

let styles = "";
for (let i = 4; i <= maxResizable; i++) {
    styles += `.resizable${i} { width: 160px; }\n`;
}

styleSheet.innerHTML = styles;

window.onload = function () {
    // openDefaultTab();

    const urlParams = new URLSearchParams(window.location.search);
    const tab = urlParams.get("tab");

    if (tab) {
        openTabFromUrl(tab);
    } else {
        let firstTab = document.querySelector(".item");
        if (firstTab) {
            let defaultTabName = firstTab
                .getAttribute("onclick")
                .match(/'([^']+)'/)[1];
            openTab(null, defaultTabName);
            firstTab.classList.add("active");


            const tabName = firstTab.getAttribute("data-tab");
            const displayName = firstTab.textContent.trim();
            const moduleId = firstTab.getAttribute("data-module-id");
            const pageUrl = firstTab.getAttribute("data-page-url");

            updateTabHistory(displayName, tabName, moduleId, pageUrl);
            let savedTabs =
                JSON.parse(localStorage.getItem("tabHistory")) || [];
            renderTabHistory(savedTabs);
        }
    }
};

function openTabFromUrl(tab) {
    const tabLink = document.querySelector(`[onclick*="'${tab}'"]`);
    if (tabLink) {
        openTab(null, tab);
        tabLink.classList.add("active");
    }
}

function openTab(evt, tabName) {
    var i, tabcontent, tablinks;

    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    tablinks = document.getElementsByClassName("item");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].classList.remove("active");
    }

    let selectedTab = document.getElementById(tabName);
    if (selectedTab) selectedTab.style.display = "block";

    if (evt) {
        evt.currentTarget.classList.add("active");
    } else {
        let activeTabButton = document.querySelector(
            `[onclick*="'${tabName}'"]`
        );
        if (activeTabButton) activeTabButton.classList.add("active");
    }

    history.pushState(null, null, "?tab=" + tabName);
}

// Recent Tabs
const historyContainer = document.getElementById("tabHistory");
const recentContainer = document.querySelector(".recent");

// Create dropdown container
const dropdownMenu = document.createElement("div");
dropdownMenu.classList.add("custom-dropdown");
dropdownMenu.style.display = "none"; // Start hidden
document.body.appendChild(dropdownMenu);

// Function to render recent dropdown
function renderRecentDropdown() {
    dropdownMenu.innerHTML = ""; // Clear old items

    const savedTabs = JSON.parse(localStorage.getItem("tabHistory")) || [];
    const uniqueTabs = [];
    const seenDisplayNames = new Set();

    savedTabs
        .slice()
        .reverse()
        .forEach((tab) => {
            if (!seenDisplayNames.has(tab.displayName)) {
                seenDisplayNames.add(tab.displayName);
                uniqueTabs.push(tab);
            }
        });

    uniqueTabs.forEach((tab) => {
        const item = document.createElement("div");
        item.classList.add("dropdown-item");
        item.textContent = tab.displayName;

        item.addEventListener("click", () => {
            window.location.href = `${tab.pageUrl}?module=${tab.moduleId}#${tab.tabName}`;
        });

        dropdownMenu.appendChild(item);
    });
}

// Toggle dropdown on recentContainer click
recentContainer.addEventListener("click", () => {
    const rect = recentContainer.getBoundingClientRect();
    dropdownMenu.style.left = rect.left + "px";
    dropdownMenu.style.top = "35px";
    dropdownMenu.style.display =
        dropdownMenu.style.display === "none" ? "block" : "none";
});

document.addEventListener("click", (e) => {
    if (
        !recentContainer.contains(e.target) &&
        !dropdownMenu.contains(e.target)
    ) {
        dropdownMenu.style.display = "none";
    }
});

// On page load, load tab history
window.addEventListener("DOMContentLoaded", () => {
    const savedTabs = JSON.parse(localStorage.getItem("tabHistory")) || [];
    renderTabHistory(savedTabs);
    renderRecentDropdown();

    const urlParams = new URLSearchParams(window.location.search);
    const moduleId = urlParams.get("module");
    const tabName = window.location.hash.substring(1);

    if (moduleId && tabName) {
        openTabFromUrl(tabName, moduleId); // Define this if you need it
    }
});

// Listen for tab clicks and update history
document.querySelectorAll(".item").forEach((tab) => {
    tab.addEventListener("click", function (e) {
        const tabName = this.getAttribute("data-tab");
        const displayName = this.textContent.trim();
        const moduleId = this.getAttribute("data-module-id");
        const pageUrl = this.getAttribute("data-page-url");


        updateTabHistory(displayName, tabName, moduleId, pageUrl);
        openTab(e, tabName, moduleId, pageUrl); // Define this based on your app
    });
});

// Update tab history and render UI
function updateTabHistory(displayName, tabName, moduleId, pageUrl) {
    let savedTabs = JSON.parse(localStorage.getItem("tabHistory")) || [];

    savedTabs = savedTabs.filter(
        (tab) => !(tab.tabName === tabName && tab.moduleId === moduleId)
    );

    savedTabs.push({displayName, tabName, moduleId, pageUrl});

    if (savedTabs.length > 10) {
        savedTabs = savedTabs.slice(savedTabs.length - 10);
    }

    localStorage.setItem("tabHistory", JSON.stringify(savedTabs));

    renderTabHistory(savedTabs);
    renderRecentDropdown(); // Also update dropdown
}

// Render tab history list
function renderTabHistory(tabs) {
    historyContainer.innerHTML = "";

    const carousel = document.getElementById("carouselr");
    const container = document.getElementById("contentr");

    if (tabs.length === 0) {
        if (carousel) carousel.style.display = "none";
    } else {
        if (carousel) carousel.style.display = "flex";

        tabs.forEach((tab) => {
            let t_name = tab.displayName;
            let t_name_ar = t_name.split("lock_open_right");
            addTabToHistory(
                t_name_ar[0],
                tab.tabName,
                tab.moduleId,
                tab.pageUrl
            );
        });

        setTimeout(() => {
            container.scrollLeft = container.scrollWidth;
        }, 0);
    }
}

document.getElementById("menu-link").addEventListener("click", function (e) {
    // Check if the close icon was clicked
    if (e.target.closest("#close-icon")) {
        e.preventDefault(); // prevent link default behavior

        // Perform close action here
    } else {

        // Navigate or handle menu click
    }
});

// Add tab to visible history container
function addTabToHistory(displayName, tabName, moduleId, pageUrl) {
    const newTab = document.createElement("a");

    newTab.href = `${pageUrl}?module=${moduleId}#${tabName}`;
    newTab.textContent = displayName;
    newTab.classList.add("tab-history-item");

    historyContainer.appendChild(newTab);
}

// recent tabs for dropdown end

// recent tabs slider

let currentPosition = 0;

const contentContainer = document.getElementById("contentr");
const tabContainer = document.getElementById("tabHistory");

document.getElementById("nextr").addEventListener("click", () => {
    const container = document.getElementById("contentr");
    container.scrollBy({left: 150, behavior: "smooth"});
});

document.getElementById("previousr").addEventListener("click", () => {
    const container = document.getElementById("contentr");
    container.scrollBy({left: -150, behavior: "smooth"});
});

function updateSlider() {
    const tabs = tabContainer.querySelectorAll(".tab-history-item");
    if (tabs.length === 0) return;

    let offset = 0;

    for (let i = 0; i < currentPosition; i++) {
        const tab = tabs[i];
        const style = getComputedStyle(tab);
        const marginRight = parseFloat(style.marginRight || 0);
        offset += tab.offsetWidth + marginRight;
    }

    let totalWidth = 0;
    tabs.forEach((tab) => {
        const style = getComputedStyle(tab);
        const marginRight = parseFloat(style.marginRight || 0);
        totalWidth += tab.offsetWidth + marginRight;
    });

    const visibleWidth = contentContainer.offsetWidth;
    const maxOffset = Math.max(0, totalWidth - visibleWidth);
    offset = Math.min(offset, maxOffset);

    tabContainer.style.transform = `translateX(-${offset + 10}px)`;
    tabContainer.style.transition = "transform 0.3s ease";
}

function calculateVisibleTabs() {
    const containerWidth = contentContainer.offsetWidth;
    const tabs = tabContainer.querySelectorAll(".tab-history-item");
    let total = 0;
    let visibleCount = 0;

    for (let tab of tabs) {
        const style = getComputedStyle(tab);
        const marginRight = parseFloat(style.marginRight || 0);
        const width = tab.offsetWidth + marginRight;

        if (total + width <= containerWidth) {
            total += width;
            visibleCount++;
        } else {
            break;
        }
    }

    return visibleCount;
}

// recent tabs slider end

// Open tab from the URL when the page is loaded
function addTabToHistory(displayName, tabName, moduleId, pageUrl) {
    const newTab = document.createElement("a");

    newTab.href = `${pageUrl}?module=${moduleId}&tab=${tabName}`;
    newTab.textContent = displayName;
    newTab.classList.add("tab-history-item");

    const closeButton = document.createElement("button");
    closeButton.classList.add("close-tab-btn");

    const icon = document.createElement("span");
    icon.classList.add("material-symbols-outlined");
    icon.textContent = "close";

    closeButton.appendChild(icon);

    closeButton.addEventListener("click", function (e) {
        e.stopPropagation();
        e.preventDefault();

        let savedTabs = JSON.parse(localStorage.getItem("tabHistory")) || [];
        savedTabs = savedTabs.filter(
            (t) =>
                !(
                    t.tabName === tabName &&
                    t.moduleId === moduleId &&
                    t.pageUrl === pageUrl
                )
        );
        localStorage.setItem("tabHistory", JSON.stringify(savedTabs));

        historyContainer.removeChild(newTab);
    });

    newTab.appendChild(closeButton);
    historyContainer.appendChild(newTab);
}

// End Recent Tabs

function loadPageContent(pageUrl, moduleId) {


    fetch(`${pageUrl}?module=${moduleId}`)
        .then((response) => response.text())
        .then((data) => {
            document.getElementById("content").innerHTML = data;
        })
        .catch((error) => console.error("Error loading content:", error));
}

function openEmployee(evt, tabName1) {
    var i, tabcontent1, tablinks1;

    tabcontent1 = document.getElementsByClassName("tabcontent1");
    for (i = 0; i < tabcontent1.length; i++) {
        tabcontent1[i].style.display = "none";
    }

    tablinks1 = document.getElementsByClassName("tablinks1");
    for (i = 0; i < tablinks1.length; i++) {
        tablinks1[i].className = tablinks1[i].className.replace(" active", "");
    }

    document.getElementById(tabName1).style.display = "block";

    if (evt) {
        evt.currentTarget.className += " active";
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var defaultTab = document.querySelector(".tablinks1");
    if (defaultTab) {
        openEmployee(
            {currentTarget: defaultTab},
            defaultTab.getAttribute("data-tab")
        );
    }
});


// tab slider

const gap = 16;

const carousel = document.getElementById("carousel"),
    content = document.getElementById("content"),
    next = document.getElementById("next"),
    prev = document.getElementById("prev"),
    prevMultiple = document.getElementById("prevMultiple"),
    nextMultiple = document.getElementById("nextMultiple");

let itemWidth = 0;

function updateItemWidth() {
    if (content) {
        const firstItem = content.querySelector(":scope > *");
        if (firstItem) {
            itemWidth = firstItem.offsetWidth + gap;
        }
    }
}

function updateButtons() {
    if (carousel && content) {
        const atStart = carousel.scrollLeft <= 0;
        const atEnd =
            carousel.scrollLeft + carousel.offsetWidth >=
            content.scrollWidth - 1;

        if (prev && next && prevMultiple && nextMultiple) {
            prev.style.display = atStart ? "none" : "flex";
            prevMultiple.style.display = atStart ? "none" : "flex";
            next.style.display = atEnd ? "none" : "flex";
            nextMultiple.style.display = atEnd ? "none" : "flex";
        }
    }
}

function updateButtonsAfterDelay() {
    setTimeout(updateButtons, 400);
}

window.addEventListener("resize", () => {
    updateItemWidth();
    updateButtons();
});

updateItemWidth();
updateButtons();

if (next && prev && prevMultiple && nextMultiple) {
    next.addEventListener("click", () => {
        carousel.scrollBy({left: itemWidth, behavior: "smooth"});
        updateButtonsAfterDelay();
    });

    prev.addEventListener("click", () => {
        carousel.scrollBy({left: -itemWidth, behavior: "smooth"});
        updateButtonsAfterDelay();
    });

    prevMultiple.addEventListener("click", () => {
        carousel.scrollTo({left: 0, behavior: "smooth"});
        updateButtonsAfterDelay();
    });

    nextMultiple.addEventListener("click", () => {
        carousel.scrollTo({left: content.scrollWidth, behavior: "smooth"});
        updateButtonsAfterDelay();
    });
}

let scrollTimeout;

if (carousel) {
    carousel.addEventListener("scroll", () => {
        if (scrollTimeout) clearTimeout(scrollTimeout);
        scrollTimeout = setTimeout(updateButtons, 100);
    });
}
