async function apicall(endpoint, data, method) {
    let x = $.ajax(endpoint, {
        type: method
        , data: data
        , enctype: 'multipart/form-data'
        , success: function (res) {
            return res;
        }
        , error: function (err) {
            return err;
        }
    });
    return x;
}

async function uploaderapicall(endpoint, formdata, method) {
    let x = await $.ajax({
        url: endpoint
        , type: 'POST'
        , data: formdata
        , async: false
        , cache: false
        , contentType: false
        , enctype: 'multipart/form-data'
        , processData: false
        , success: function (res) {
            return res;
        }
    });
    return x;
}

function generaterandomstring(size) {
    var stream_ = "ABcdefghijkl7890_CDELMNOPmnopqrt123654QRSTUVWFGHIJKXYZac";
    var namestring = "";
    for (var i = 0; i < size; i++) {
        var rand = Math.floor(Math.random() * 55);
        namestring += stream_[rand];
    }
    return namestring;
}

// add module
function showAddModule(event) {
    var dialog = document.getElementById('add_module');

    var leftPosition = 280;

    var topPosition = 60;

    dialog.style.left = `${leftPosition}px`;
    dialog.style.top = `${topPosition}px`;

    dialog.style.display = "block";
}

function closeAddModule() {
    document.getElementById('add_module').style.display = "none";
}

// add sub module
function showAddSubModule(event, moduleId) {
    var dialog = document.getElementById('add_sub_module');
    var moduleInput = document.getElementById('module_id');

    // Set the module ID in the hidden input field
    moduleInput.value = moduleId;

    var leftPosition = 280;
    var topPosition = 250;

    dialog.style.left = `${leftPosition}px`;
    dialog.style.top = `${topPosition}px`;

    dialog.style.display = "block";
}


function closeAddSubModule() {
    document.getElementById('add_sub_module').style.display = "none";
}

// add page
function showAddSubPage(event, subModuleId) {
    event.preventDefault();

    let createPageDialog = document.getElementById('create_page');
    if (!createPageDialog) {
        createPageDialog = document.createElement('dialog');
        createPageDialog.id = 'create_page';
        createPageDialog.classList.add('module_div');
        const csrfToken = document.querySelector('meta[name="csrf-token"]').getAttribute('content');

        createPageDialog.innerHTML = `
            <div class="modal-header">
                <div class="card-header">
                    <div class="main-icon">
                        <span class="material-symbols-outlined">
                            view_module
                        </span>
                    </div>
                    <h4>Create Page</h4>
                </div>
                <button type="button" class="close" onclick="closeAddPage()">
                    <span class="material-symbols-outlined">
                        close
                    </span>
                </button>
            </div>
            <div class="modal-body">
                <form action="/create-page" method="POST">
                    <input type="hidden" name="_token" value="${csrfToken}">
                    <input type="hidden" name="submodule_id" value="${subModuleId}">
                    <div class="text-field">
                        <label for="">*Page Name</label>
                        <input id="page_name" type="text" name="page_name" style="text-transform: capitalize;" required>
                    </div>
                    <div class="text-field">
                        <div style="display: grid;">
                            <label for="">*Icon</label>
                            <span style="color: red;font-size: 12px;margin-top: -5px;">*Note: Use the
                                <a href="https://fonts.google.com/icons" target="_blank">google icon</a>
                                name
                            </span>
                        </div>
                        <input id="page_icon" type="text" name="page_icon" required>
                    </div>
                    <div class="text-field">
                        <div style="display: grid;">
                            <label for="">*Path</label>
                        </div>
                        <input id="ppage_ath" type="text" name="page_path" required>
                    </div>
                    <div>
                        <label for="">Description</label><br>
                        <textarea name="description" id="description" style="width: 100%;"></textarea>
                    </div>
                    <button type="submit" class="create-user-btn" style="background-color: #595959;">Create Page</button>
                </form>
            </div>`;
        document.body.appendChild(createPageDialog);
    }

    createPageDialog.style.display = "block";

    var offset = event.target.getBoundingClientRect();
    createPageDialog.style.left = `${offset.right}px`;
    createPageDialog.style.top = `${offset.top}px`;

    createPageDialog.showModal();
}


function closeAddPage() {
    location.reload();
    const createPageDialog = document.getElementById('create_page');
    if (createPageDialog) {
        createPageDialog.close();
        createPageDialog.style.display = "none";
    }

    const modalContainer = document.querySelector('.modal-container');
    if (modalContainer) {
        modalContainer.style.pointerEvents = 'auto';
        modalContainer.style.opacity = '1';
    }
}

async function fetchhtmlview(conid, uniuqname) {
    u_name = uniuqname;
    var tbl = `<div class="container1">
                    <div id="table-header-menu-${uniuqname}" class="table-header-menu">
                        <input type="text" id="search-${uniuqname}" class="search_table" placeholder="Search">
                        <div id="table-header-buttons-${uniuqname}"></div>
                    </div>

                    <div class="table-container">
                        <div class="table1">
                            <div class="table-header" id="table-header-${uniuqname}">
                            </div>
                            <div id="table-body-${uniuqname}" class="table-body">

                            </div>
                            <div id="no-data-message-${uniuqname}" style="display: none; padding: 5px; border-bottom: 1px solid #ddd; font-size:11px;">
                                No Data Found
                            </div>
                        </div>
                    </div>
                    <div class="pagination1">
                        <button id="prev1-${uniuqname}" disabled>
                            <span class="material-symbols-outlined">
                                skip_previous
                            </span>
                        </button>
                        <span id="page-number-${uniuqname}">Page 1</span>
                        <button id="next1-${uniuqname}">
                            <span class="material-symbols-outlined">
                                skip_next
                            </span>
                        </button>
                    </div>
                    <div class="button-controls">
                        <button id="move-to-start-left-${uniuqname}"><i class="fa fa-fast-backward" aria-hidden="true"></i></button>
                        <button id="move-left-${uniuqname}"><i class="fa fa-step-backward" aria-hidden="true"></i></button>
                        <button id="move-right-${uniuqname}"><i class="fa fa-step-forward" aria-hidden="true"></i></button>
                        <button id="move-to-start-right-${uniuqname}"><i class="fa fa-fast-forward" aria-hidden="true"></i></button>
                    </div>
                </div>`;

    document.getElementById(conid).innerHTML = tbl;

}


async function removeclass(eleary, removeclass) {
    for (let i in eleary) {
        document.getElementById(eleary[i]).classList.remove(removeclass);
    }
    return true;

}

async function emptyval(eleary) {
    for (let i in eleary) {
        document.getElementById(eleary[i]).value = "";
    }
    return true;
}

const handleChange = async (id, endpoint, errorId) => {
    const value = document.getElementById(id).value;
    try {
        if (value) {
            let res = await apicall(`${endpoint}${value}`, "POST");
            document.getElementById(errorId).style.display =
                res.status === "true" ? "flex" : "none";
        }
    } catch (error) {
        console.error("Error:", error);
    }
};

let websiteCount = 2;
let emailCount = 2;
let mobileCount = 2;


// Website Adding Function
function addWebsite(id, type, value) {
    let container = document.getElementById(id);
    const divId = `${type === 'edt_' ? `${type}website-main` : `website-main`}-${websiteCount}`;
    const span = `${type === 'edt_' ? `${type}add_remove_web` : 'add_remove_web'}_${websiteCount}`;
    const addall = `${type === 'edt_' ? 'edt_web_div' : 'web_div'}`;
    const inpname = `${type === 'edt_' ? `${type}website[]` : 'website[]'}`

    let line = `
            <div class="text-field" id="${divId}" style="position: relative; margin-top: 15px;">
                <div>
                    <label for="" class='lable'>Website ${websiteCount}</label>
                    <span class="material-symbols-outlined" id="${span}" style="font-size: 20px;color: red;position: absolute;right: 20px;cursor: pointer;" onclick="removeaddfield('${divId}','${addall}','${websiteCount}','Website')">do_not_disturb_on</span>
                </div>
                <input type="url" class="website" name="${inpname}" value="${value ? value : ''}">
                <span class="err"></span>
            </div>`;

    container.insertAdjacentHTML("beforeend", line);

    websiteCount++;
}

function setPrimary(input, field) {
    const source = document.getElementById(input);
    const target = document.getElementById(field);

    if (source && target) {
        target.value = source.value;
    } else {
        console.warn("One or both elements not found:", input, field);
    }
}

// Email Adding Function
function addEmail(id, type, value) {
    let container = document.getElementById(id);
    const divId = `${type === 'edt_' ? `${type}email-main` : `email-main`}-${emailCount}`;
    const span = `${type === 'edt_' ? `${type}add_remove_email` : 'add_remove_email'}_${emailCount}`;
    const addall = `${type === 'edt_' ? 'edt_email_div' : 'email_div'}`;
    const inpname = `${type === 'edt_' ? `${type}email[]` : 'email[]'}`;
    const primaryid = `${type === 'edt_' ? `${type}email_primary` : 'email_primary'}_${emailCount}`;
    const primaryname = `${type === 'edt_' ? `${type}email_primary` : 'email_primary'}`;


    let line = `
                <div class="text-field" id="${divId}" style="position: relative;">
                    <label for="" class='lable'>*Email ${emailCount}</label>
                    <input type="email" class="email" name="${inpname}" required value="${value ? value : ''}" id="email-${emailCount}">
                    <div class="primary_sec">
                        <input type="radio" id="${primaryid}" name="${primaryname}"  onclick="setPrimary('email-${emailCount}','prim_email')">
                        <label for="">Primary Email</label>
                        <span class="material-symbols-outlined" id="${span}" style="font-size: 20px;color: red;cursor: pointer;" onclick="removeaddfield('${divId}','${addall}',${emailCount},'*Email')">do_not_disturb_on</span>
                    </div>
                    <span id="email-err-formate" class="err"></span>
                </div>`;

    container.insertAdjacentHTML("beforeend", line);

    emailCount++;
}

// Mobile Adding Function
function addMobile(id, type, value) {
    let container = document.getElementById(id);
    const divId = `${type === 'edt_' ? `${type}mobile-main` : `mobile-main`}-${mobileCount}`;
    const span = `${type === 'edt_' ? `${type}add_remove_mobile` : 'add_remove_mobile'}_${mobileCount}`;
    const addall = `${type === 'edt_' ? 'edt_phone_div' : 'phone_div'}`;
    const inpname = `${type === 'edt_' ? `${type}mobile[]` : 'mobile[]'}`;
    const primaryid = `${type === 'edt_' ? `${type}mobile_primary` : 'mobile_primary'}_${mobileCount}`;
    const primaryname = `${type === 'edt_' ? `${type}mobile_primary` : 'mobile_primary'}`;


    let line = `
                <div class="text-field" id="${divId}" style="position: relative;">
                    <label for="">*Phone ${mobileCount}</label>
                    <input type="text" class="mobile" name="${inpname}" maxlength="10" required value="${value ? value : ''}" id="mobile-${mobileCount}">
                    <div class="primary_sec">
                        <input type="radio" id="${primaryid}" name="${primaryname}" value="${mobileCount}" onclick="setPrimary('mobile-${emailCount}','prim_mobile')">
                        <label for="">Primary Mobile</label>
                        <span class="material-symbols-outlined" id="${span}" style="font-size: 20px;color: red;cursor: pointer;" onclick="removeaddfield('${divId}','${addall}',${mobileCount},'*Phone')">do_not_disturb_on</span>
                    </div>
                    <span id="mobile_no_err_formate" class="err"></span>
                </div>`;

    container.insertAdjacentHTML("beforeend", line);

    mobileCount++;
}

//Field Remove Function
function removeaddfield(id, container, counter, lable) {
    document.getElementById(id).remove();
    counter--;
    let labels = document.querySelectorAll(`#${container} .lable`);
    labels.forEach((label, index) => {
        label.textContent = `${lable} ${index + 1}`;
    });
}

function validatePassword(passwordId, strengthId, criteria, submitBtnId) {
    const passwordInput = document.getElementById(passwordId);
    const strengthFill = document.getElementById(strengthId);
    const passwordValue = passwordInput.value;

    let score = 0;

    Object.entries(criteria).forEach(([key, regex]) => {
        const item = document.getElementById(key);
        if (item) {
            if (regex.test(passwordValue)) {
                item.classList.add("valid");
                item.classList.remove("not-valid");
                score++;
            } else {
                item.classList.remove("valid");
                item.classList.add("not-valid");
            }
        }
    });

    const percent = (score / Object.keys(criteria).length) * 100;
    strengthFill.style.width = percent + "%";

    if (score <= 2) {
        strengthFill.style.background = "red";
    } else if (score <= 4) {
        strengthFill.style.background = "orange";
    } else {
        strengthFill.style.background = "green";
    }

    const submitBtn = document.getElementById(submitBtnId);
    submitBtn.disabled = score < Object.keys(criteria).length;

    return score >= Object.keys(criteria).length;
}

//Readmore
function createReadMore(text, maxLength = 10) {
    if (!text || text.length <= maxLength) {
        return text || '';
    }

    const shortText = text.substring(0, maxLength);
    const uniqueId = 'rm_' + Math.random().toString(36).substr(2, 9);

    return `
    <span class="short-text" id="short_${uniqueId}">${shortText} </span>
    <span class="full-text" id="full_${uniqueId}" style="display: none;">${text} </span>
    <a href="#" class="read-more-link" onclick="toggleReadMore(event, '${uniqueId}')" style="color: black; text-decoration: none; cursor: pointer;">...</a>
  `;
}

function toggleReadMore(e, id) {
    e.preventDefault();
    const shortText = document.getElementById('short_' + id);
    const fullText = document.getElementById('full_' + id);
    const link = e.target;

    if (fullText.style.display === 'none') {
        shortText.style.display = 'none';
        fullText.style.display = 'inline';
        link.textContent = '...';
    } else {
        shortText.style.display = 'inline';
        fullText.style.display = 'none';
        link.textContent = '...';
    }
}

