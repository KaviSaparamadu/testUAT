        <!DOCTYPE html>
        <html lang="en">

        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <link rel="icon" type="image/x-icon" href="{{ Session::get('logo_short') }}">
            <title>{{ Session::get('company') }}</title>
            <meta name="csrf-token" content="{{ csrf_token() }}">

            <link rel="stylesheet" href="/src/css/cdn/bootstrap/4.0.0/bootstrap.min.css">
            <link rel="stylesheet" href="/src/css/cdn/bootstrap/3.4.1/bootstrap.min.css">
            <link rel="stylesheet" href="/src/css/cdn/fontawesome/all.css">
            <link rel="stylesheet" href="/src/css/cdn/fontawesome/font-awesome.min.css">
            <link rel="stylesheet" href="/src/css/cdn/datatables/jquery.dataTables.min.css">
            <link rel="stylesheet" href="/src/css/cdn/googleapis/googleicon.css">
            <link rel="stylesheet" href="/src/css/cdn/cloudflare/normalize.min.css">
            <link rel="stylesheet" href="/src/css/select2/select2.min.css" />
            <link rel="stylesheet" href="/src/css/cropper/cropper.min.css" />
            <link rel="stylesheet" href="/src/css/style.css">
            <link rel="stylesheet" href="/src/css/profile.css">
            <link rel="stylesheet" href="/src/css/table.css">
            <link rel="stylesheet" href="/src/css/tableschema.css">
            <link rel="stylesheet"
                href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/4.7.0/css/font-awesome.min.css">

            <script src="https://cdn.jsdelivr.net/npm/popper.js@1.12.9/dist/umd/popper.min.js"
                integrity="sha384-ApNbgh9B+Y1QKtv3Rn7W3mgPxhU9K/ScQsAP7hUibX39j7fakFPskvXusvfa0b4Q" crossorigin="anonymous">
            </script>

            <!-- jQuery library file -->
            <script type="text/javascript" src="https://code.jquery.com/jquery-3.5.1.js"></script>

            <!-- Datatable plugin JS library file -->
            <script type="text/javascript" src="https://cdn.datatables.net/1.10.22/js/jquery.dataTables.min.js"></script>
            <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@simonwep/pickr/dist/themes/classic.min.css" />
            <script src="https://cdn.jsdelivr.net/npm/@simonwep/pickr"></script>

            <!-- Select 2 CDN-->
            <link href="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/css/select2.min.css" rel="stylesheet" />
            <script src="https://cdn.jsdelivr.net/npm/select2@4.1.0-rc.0/dist/js/select2.min.js"></script>
            <script>
                function navigateToEmail() {
                    window.location.href = '/email';
                }
            </script>
            <!-- forgot password route -->
            {{-- <script>
                const forgotPasswordRoute = "{{ route('forgot-password.request') }}";
            </script> --}}
            <style>
                #translator-warn {
                    display: none;
                    width: 400px;
                    background-color: white;
                    color: black;
                    z-index: 10;
                    border: 1px solid gray;
                    margin: auto;
                    margin-top: 10%;
                    padding: 10px;
                    text-align: center;
                }

                .i_set {
                    top: 13px !important;
                    margin-left: 12px;
                }

                .i_set1 {
                    top: 16px !important;
                    margin-left: 12px;
                }
#rightSideModuleModal {
    position: fixed;
    top: 60px;
    left: -400px;        
    width: 400px;
    height: 50vh;
    background: white;
    box-shadow: 3px 0px 10px rgba(0, 0, 0, 0.3);
    transition: 0.0s ease-in-out;
    z-index: 999999;
    padding: 20px;
    overflow-y: auto;
}

/* Show state – move slightly right */
#rightSideModuleModal.show {
    left: 280px;  
}

#closeRightSideModal {
    position: absolute;
    top: 10px;
    right: 10px;
    background: none;
    border: none;
    font-size: 22px;
    cursor: pointer;
}

.right-modal-title {
    margin-top: 40px;
    font-size: 20px;
    font-weight: bold;
}

            </style>
        </head>

        <dialog id="translator-warn">
            <h3 style="margin: auto;align-self: center">Please wait...</h3>
        </dialog>
        <div class="container-main">
            <div class="navigation">
                <div class="top-name">
                    <ul style="margin-bottom: 0;background-color: #fff;">
                        <li>
                            <a href="#" style="padding: 5px;" id="menu-link">
                                <span class="icon"><img src="{{ Session::get('logo_short') }}"
                                        style="width: 40px;height: auto;margin-top: 0;"></span>
                                <span class="notrans title"
                                    style="color: #000;font-size: 16px;font-weight: 500;">{{ Session::get('company') }}</span>
                                <span class="material-symbols-outlined close-icon" id="close-icon"
                                    style="margin-left: auto; cursor: pointer; margin-top: 3px; margin-right: -10px;">
                                    <!-- close -->
                                    <img src="/src/img/arrow_menu_close.svg" width="32px">
                                </span>
                            </a>
                        </li>
                    </ul>
                </div>
                <ul class="menu_view">
                    <!-- modulre renderer start -->
                    @if (session('modules'))
                        @php
                            $modules = session('modules');
                        @endphp
                        @foreach ($modules as $module)
                            @if ($module->status == 1)
                                @if ($module->parent == 0)
                                    <li id="sub_show{{ $module->id }}">
                                        <a id="feat-btn{{ $module->id }}"
                                            @if ($module->path != '#') href="{{ $module->path }}?module={{ $module->id }}"
                                        onclick="showModule('{{ $module->name }}', '{{ $module->id }}')"
                                        @else href="#" onclick="moduleviewtoggle('{{ $module->id }}', '{{ $module->name }}')" @endif
                                            class="mainmod{{ $module->id }}" data-id="{{ $module->id }}"
                                            style="position: relative;" title="{{ $module->description }}">
                                            <span id="module_icon{{ $module->id }}">
                                                <img src="/src/img/icons/{{ $module->icon }}.svg"
                                                    style="font-size: 24px; position: relative; top: -6px;"
                                                    class="i_set">
                                            </span>
                                            <span class="title maint"
                                                id="module_name{{ $module->id }}">{{ $module->name }}</span>
                                            @if ($module->path == '#')
                                                <i id="arrow{{ $module->id }}" class="fa fa-sort-desc first"
                                                    aria-hidden="true"></i>
                                            @endif
                                        </a>
                                        @foreach ($modules as $submodule)
                                            @if ($submodule->parent != 0 && $submodule->level == 1 && $module->id == $submodule->parent)
                                                <ul class="feat-show{{ $module->id }} nsubs"
                                                    id="subModule{{ $module->id }}">
                                                    <li id="nav{{ $submodule->id }}">
                                                        <a @if ($submodule->path != '#') href="{{ $submodule->path }}?module={{ $submodule->id }}"
                                                        onclick="showBead('{{ $module->name }}', '{{ $submodule->name }}', this, '{{ $submodule->id }}')"
                                                        @else href="#"
                                                        onclick="displayModal({{ $submodule->id }}, '{{ $module->name }}', '{{ $submodule->name }}')" @endif
                                                            class="sub_menu" id="sub_menu{{ $submodule->id }}"
                                                            data-id="{{ $submodule->id }}"
                                                            title="{{ $submodule->description }}">
                                                            <span>
                                                                <img src="/src/img/icons/{{ $submodule->icon }}.svg"
                                                                    style="position: relative; top: -7px; width: 18px;"
                                                                    class="i_set1">
                                                                <!-- <span
                                                                        class="material-symbols-outlined">{{ $submodule->icon }}</span> -->
                                                            </span>
                                                            <span class="title ul-new">{{ $submodule->name }}</span>
                                                            @if ($submodule->path == '#')
                                                                <i id="arrow_r{{ $submodule->id }}"
                                                                    class="fa fa-caret-right arrow-icon"
                                                                    aria-hidden="true"></i>
                                                            @endif
                                                        </a>
                                                    </li>
                                                </ul>
                                            @endif
                                        @endforeach
                                    </li>
                                @endif
                            @endif
                        @endforeach
                    @endif
                    <!-- module renderer end -->

                    <!-- Hardcoded CREATE NEW MODULE Button -->
                    <li>
                        <a href="#" onclick="openAddModule()" style="position: relative;"> <span>
                                <img src="/src/img/GPIT Create Module Button.png"
                                    style="width: 22px; position: relative; top: -6px;" class="i_set">
                            </span>
                            <span class="title ul-new">Create New Module</span>
                        </a>
                    </li>
                </ul>

                <div style="height: 30px;background-color: #999;"></div>
            </div>
            <div class="topbar">
                <span class="toggle">
                    <span class="material-symbols-outlined menu-icon" id="menu-icon">
                        <img src="/src/img/arrow_menu_open.svg" width="32px">
                        <!-- menu -->
                    </span>

                </span>

                <!-- Page Path -->

                <div class="page-path" id="page-path" style="margin-left: -10px; display: none">
                    <span id="main-module"></span>
                    <span class="separator">/</span>
                    <span id="sub-module"></span>
                    <span class="separator">/</span>
                    <span id="sub-sub-module"></span>
                </div>

                <div id="breadcrumb" class="page-path" style="margin-left: 19px;">
                    <span id="module-name"></span>
                    <span id="seperator" style="display: none;">/</span>
                    <span id="submodule-name" onclick="opennavdrop('nav-modules1','arrow_down')"
                        style="cursor: pointer;"></span>
                    <span class="material-symbols-outlined" id="arrow_down"
                        style="margin-top: -4px; cursor: pointer;" onclick="opennavdrop('nav-modules1','arrow_down')">
                        arrow_drop_down
                    </span>
                    <dialog class="navigation-drop" id="nav-modules1">

                    </dialog>
                    <span id="seperator2" style="display: none;">/</span>
                    <span id="page-name" style="display: none; cursor: pointer;"
                        onclick="opennavdrop('nav-modules2','arrow_down1')"></span>
                    <span class="material-symbols-outlined" id="arrow_down1"
                        style="margin-top: -4px; cursor: pointer;"
                        onclick="opennavdrop('nav-modules2','arrow_down1')">
                        arrow_drop_down
                    </span>
                    <dialog class="navigation-drop2" id="nav-modules2">

                    </dialog>
                </div>

                <!-- Recent Tabs -->

                <div class="reset_tabs_main" id="carouselr">
                    <div>
                        <button id="previousr" class="previous"><img src="/src/img/chevron_left.svg"></button>
                    </div>

                    <div class="reset_tabs_border">
                        <div class="reset_tabs" id="contentr">
                            <div class="flex-container" id="tabHistory">
                            </div>
                        </div>
                    </div>

                    <div>
                        <button id="nextr" class="next"><img src="/src/img/chevron_right.svg"></button>
                    </div>

                    <div class="wrapper">
                        <div class="recent">
                            <h6 class="recent-text">Recent Page Tabs</h6>
                            <img src="/src/img/keyboard_arrow_down.svg" width="12%" class="recent_icon">
                        </div>
                    </div>
                </div>

                <!-- Language -->

                <!-- <div class="languange_sec"">
                    <select name="" id="">
                        <option value="English">English</option>
                        <option value="සිංහල">සිංහල</option>
                        <option value="தமிழ்">தமிழ்</option>
                        <option value="日本語">日本語</option>
                    </select>
                </div> -->

                <div class="dropdown languange">
                    <div class="dropdown_display" style="margin-right: 9.5vw; margin-top: 35px;">
                        <button onclick="toggleDropdown()" class="notrans dropbtn"
                            id="selectedOption">English</button>
                        <img src="/src/img/keyboard_arrow_down.svg" onclick="toggleDropdown()"
                            class="dropbtn dropdown_icon" id="selectedOption">
                    </div>
                    <div id="dropdownMenu" class="dropdown-content" style="margin-top: 35px">
                        <div class="notrans" onclick="selectOption(this)" data-lang-type="english">English</div>
                        <div class="notrans" onclick="selectOption(this)" data-lang-type="sinhala">සිංහල</div>
                        <div class="notrans" onclick="selectOption(this)" data-lang-type="tamil">தமிழ்</div>
                        <div class="notrans" onclick="selectOption(this)" data-lang-type="japanese">日本語</div>
                    </div>
                </div>


                <div class="email-button" style="margin-right: 10.2vw; margin-top: 35px; position: relative;">
                    <button class="notrans" style="padding: 0; border: none; background: none;"
                        onclick="toggleDropdown()">
                        <img src="/src/img/G PiT Email Button.svg" alt="Email" style="width: 80px; height: 80px;">
                    </button>

                    <!-- Dropdown menu -->
                    <div id="emailDropdown"
                        style="
                display: none;
                position: absolute;
                top: 70%; /* right below the button */
                left: 0;
                background-color: white;
                border: 1px solid #ccc;
                box-shadow: 0 2px 5px rgba(0,0,0,0.2);
                z-index: 1000;
                min-width: 130px;
            ">
                        <a href="#"
                            style="display: block; padding: 4px 10px; text-decoration: none; color: black; font-size: 12px;">Mail
                            Box</a>
                        <hr style="margin: 0; border: 0; border-top: 1px solid #ccc;">
                        <a href="#"
                            style="display: block; padding: 4px 10px; text-decoration: none; color: black; font-size: 12px;">Create
                            Email</a>


                    </div>
                </div>

                <!-- user image  -->

                <div class="user-sec" style="position: relative">
                    <div class="dropdown"
                        style="margin-bottom: -5px;position: absolute;right: 0;top: -40px; z-index: 9999;">
                        <button type="button" id="dropdownMenuButton" data-toggle="dropdown" aria-haspopup="true"
                            aria-expanded="false" style="border: 0; background-color: transparent;">
                            <span class="material-symbols-outlined">
                                <img src="/src/img/icons/account_circle.svg" style="width: 32px;">
                                <!-- account_circle -->
                            </span>
                        </button>
                        <div class="dropdown-menu" aria-labelledby="dropdownMenuButton">
                            <a href="#" class="dropdown-item" onclick="openModalPer(event)">Personal Info</a>
                            <a href="#" class="dropdown-item" onclick="openModalSec(event)">Security</a>
                            <a class="dropdown-item" href="/logout">Log out</a>
                        </div>

                        <div class="wrapper">

                        </div>
                    </div>
                    <span
                        style="position: absolute;right: 0;bottom: -55.5px;margin: 0;">{{ Session::get('username') }}
                        </p>
                </div>
            </div>

            <!-- Wrapper -->
            <div class="main">
                <div class="content">
                    @yield('content')
                </div>
            </div>

            <footer class="footer">
                <p class="gpit-p">Powered by <a href="#"><span class="notrans">G</span>PiT</a></p>
            </footer>
        </div>
        <!-- Right Side Create Module Modal -->
        <div id="rightSideModuleModal">
            <button id="closeRightSideModal">✖</button>
            <h3 class="right-modal-title">Create Module</h3>

            <form action="/create-module" method="POST">
                @csrf
                <div class="text-field">
                    <label>*Module Name</label>
                    <input type="text" name="module_name" required style="text-transform: capitalize;">
                </div>

                <div class="text-field">
                    <label>*Icon</label>
                    <span style="color:red;font-size:12px;">Use <a href="https://fonts.google.com/icons"
                            target="_blank">Google Icon</a> Name</span>
                    <input type="text" name="module_icon" required>
                </div>

                <div class="text-field">
                    <label>Path</label>
                    <input type="text" name="module_path">
                </div>

                <div class="text-field">
                    <label>Description</label>
                    <textarea name="description" style="width:100%;"></textarea>
                </div>

                <button type="submit" class="create-user-btn" style="background:#595959;">Create Module</button>
            </form>
        </div>

        <!-- Modal -->
        <div class="custom-modal" id="personal-info">
            <div class="custom-modal-content">
                <span class="close-btn-modal" onclick="closeModalPer()">
                    <span class="material-symbols-outlined">
                        close
                    </span>
                </span>
                <div class="card-header" style="margin-top: -25px;">
                    <div class="main-icon">
                        <ion-icon name="person-outline"></ion-icon>
                    </div>
                    <h4>User Info</h4>
                </div>
                <div style="padding-top: 10px;">
                    <input type="hidden" id="user_id" value="{{ session('userid') }}" readonly>
                    <form class="form-group" style="position: relative">
                        <label for="exampleInputEmail1">Email</label>
                        <input type="text" class="form-control" id="email" name="email" disabled
                            style="background-color: transparent">
                        <span class="material-symbols-outlined pro-edit" id="edit-email"
                            onclick="enableField('email')">
                            edit
                        </span>
                        <button class="save-btn-pro" id="save-btn-email">Save</button>
                    </form>
                    <form class="form-group" style="position: relative">
                        <label for="exampleInputEmail1">Name</label>
                        <input type="text" class="form-control" id="fullname" name="fullname" disabled
                            style="background-color: transparent">
                        <span class="material-symbols-outlined pro-edit" id="edit-fullname"
                            onclick="enableField('fullname')">
                            edit
                        </span>
                        <button class="save-btn-pro" id="save-btn-fullname">Save</button>
                    </form>
                </div>
            </div>
        </div>

        <!-- Security Modal -->
        <div class="custom-modal" id="security">
            <div class="custom-modal-content">
                <span class="close-btn-modal" onclick="closeModalSec()">
                    <span class="material-symbols-outlined">
                        close
                    </span>
                </span>
                <div class="card-header" style="margin-top: -25px;">
                    <div class="main-icon">
                        <span class="material-symbols-outlined">
                            lock
                        </span>
                    </div>
                    <h4>Security</h4>
                </div>
                <div style="margin-top: 15px">
                    <ul class="accordion-list">
                        <li>
                            <h3 data-toggle="modal">Change Password</h3>
                            <div class="answer" style="margin-top: 10px;">
                                <form id="changePasswordForm">
                                    @csrf
                                    <input type="hidden" id="user_id" value="{{ session('userid') }}" readonly>
                                    <div class="curr-pass">
                                        <label for="">*Current password</label>
                                        <input type="password" name="currpass" id="curr-pass" required>
                                        <i class="fa fa-eye-slash" aria-hidden="true" id="curr-view"
                                            onclick="passwordViewCurr()"></i>
                                        <i class="fa fa-eye" aria-hidden="true" onclick="passwordViewCurr()"
                                            id="curr-no-view" style="display:none;"></i>
                                        <span id="pass-err-curr" class="err"></span>
                                    </div>
                                    <div class="curr-pass">
                                        <label for="">*New password</label>
                                        <input type="password" name="password" id="password" required>
                                        <span id="pass-err" class="err" style="display: inline-block;"></span>
                                        <span id="pass-cha" class="err"></span>
                                        <i class="fa fa-eye-slash" aria-hidden="true" id="view"
                                            onclick="passwordViewnew()"></i>
                                        <i class="fa fa-eye" aria-hidden="true" onclick="passwordViewnew()"
                                            id="no-view" style="display:none;"></i>
                                    </div>
                                    <div class="curr-pass">
                                        <label for="">*Retype New password</label>
                                        <input type="password" id="confirm_password" required>
                                        <i class="fa fa-eye-slash" aria-hidden="true" id="view-con"
                                            onclick="passwordViewCon()"></i>
                                        <i class="fa fa-eye" aria-hidden="true" onclick="passwordViewCon()"
                                            id="no-view-con" style="display:none;"></i>
                                        <span id="con-pass-err" class="err"></span>
                                    </div>
                                    <div id="error-messages" class="error-container"></div>
                                    <button class="change-pass-btn" type="submit">Change
                                        Password
                                    </button>
                                </form>
                            </div>
                        </li>
                        <li>
                            <h3>My Pin</h3>
                            <div class="answer" style="padding-top: 10px;">
                                <form action="/set-pin" method="post" id="set-pin-form">
                                    <input type="hidden" id="user_id_pin" value="{{ session('userid') }}" readonly>
                                    <div class="text-field" style="position: relative;">
                                        <label for="">Choose Your Pin</label>
                                        <input type="text" name="pin" readonly class="pin_change"
                                            id="pin_change" maxlength="6">
                                        <span class="material-symbols-outlined next_pin">
                                            arrow_circle_right
                                        </span>
                                        <span class="material-symbols-outlined pre_pin" style="display: none">
                                            arrow_circle_left
                                        </span>
                                    </div>
                                    <div class="text-field">
                                        <label for="">*Confirm Pin</label>
                                        <input type="text" name="confirm_pin" class="pin_change" id="confirm_pin"
                                            maxlength="6" required>
                                        <span id="pin_error" style="display: none;" class="err">Pins do
                                            not match!</span>
                                    </div>
                                    <div class="text-field">
                                        <label for="">*Enter Password</label>
                                        <input type="password" name="password" id="password_input"
                                            style="border-bottom: 1px solid #eee !important; padding-top: 15px;"
                                            required>
                                        <span id="password_error" class="err" style="display: none">Incorrect
                                            Password!</span>
                                    </div>
                                    <button class="change-pass-btn" type="submit">Change
                                        Pin
                                    </button>
                                </form>
                            </div>
                        </li>
                        <li>
                            <h3 data-toggle="modal">Forgot Password</h3>
                            <div class="answer" style="margin-top: 10px;">
                                <form id="forgotPasswordForm">
                                    @csrf
                                    <input type="hidden" id="user_id_fp" value="{{ session('userid') }}" readonly>
                                    <div class="fp_username">
                                        <label for="">*Username</label>
                                        <input type="text" class="form-control" id="email" name="email"
                                            style="background-color: transparent" required>
                                    </div>

                                    <div id="error-messages" class="error-container"></div>
                                    <button class="change-pass-btn" type="submit">Confirm Username
                                    </button>

                                </form>
                            </div>
                        </li>
                        <li>
                            <h3>Two Step Verification</h3>
                            <div class="answer"></div>
                        </li>
                        <li>
                            <h3>Login Notification</h3>
                        </li>
                        <li style="margin-bottom: 0">
                            <h3>Auto Logout Time</h3>
                            <div class="answer">
                                <form action="">
                                    <div class="text-field" style="padding-top: 10px; display: flex; gap: 5px;">
                                        <input type="hidden" id="user_id_pin" value="{{ session('userid') }}"
                                            readonly>
                                        <input type="number" name="logout_time" id="logout_time"
                                            oninput="this.value = this.value.replace(/[^0-9]/g, '')">
                                        <span>Min</span>
                                    </div>
                                    <div style="text-align: right;">
                                        <button class="auto_logout_btn">Save</button>
                                    </div>
                                </form>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <script>
            @if (session('modules'))
                @php
                    $modules = session('modules');
                    $modulesById = collect($modules)->keyBy('id');
                @endphp

                const currentPath = window.location.pathname;
                let moduleName = '';
                let subModuleName = '';
                let pageName = '';

                @foreach ($modules as $module)
                    @if ($module->path != '#' && $module->status == 1)
                        @php
                            $parsedPath = parse_url($module->path, PHP_URL_PATH);
                            $parent = isset($modulesById[$module->parent]) ? $modulesById[$module->parent] : null;
                            $grandParent = $parent && isset($modulesById[$parent->parent]) ? $modulesById[$parent->parent] : null;
                        @endphp

                        @if ($parsedPath)
                            if (currentPath === '{{ $parsedPath }}') {
                                @if ($grandParent)
                                    moduleName = {!! json_encode($grandParent->name) !!};
                                    subModuleName = {!! json_encode($parent->name) !!};
                                    pageName = {!! json_encode($module->name) !!};
                                @elseif ($parent)
                                    moduleName = {!! json_encode($parent->name) !!};
                                    subModuleName = {!! json_encode($module->name) !!};
                                @else
                                    moduleName = {!! json_encode($module->name) !!};
                                    subModuleName = 'None';
                                @endif
                            }
                        @endif
                    @endif
                @endforeach

                const moduleElem = document.getElementById('module-name');
                const subModuleElem = document.getElementById('submodule-name');
                const pageElem = document.getElementById('page-name');
                const seperatorElem = document.getElementById('seperator');
                const seperatorElem2 = document.getElementById('seperator2');
                const arrowDown = document.getElementById('arrow_down');
                const arrowDown1 = document.getElementById('arrow_down1');

                moduleElem.textContent = moduleName;

                if (subModuleName !== 'None' && subModuleName !== '') {
                    subModuleElem.textContent = subModuleName;
                    seperatorElem.style.display = 'inline';
                    arrowDown.style.display = 'inline';
                } else {
                    subModuleElem.textContent = '';
                    seperatorElem.style.display = 'none';
                    arrowDown.style.display = 'none';
                }

                if (pageName !== '') {
                    pageElem.style.display = 'inline';
                    pageElem.textContent = pageName;
                    seperatorElem2.style.display = 'inline';
                    arrowDown1.style.display = 'inline';
                } else {
                    pageElem.style.display = 'none';
                    seperatorElem2.style.display = 'none';
                    arrowDown1.style.display = 'none';
                }
            @endif
        </script>
        <script src=""></script>
        <script>
            // function toggleDropdown() {
            //     document.getElementById("dropdownMenu").classList.toggle("show");
            // }

            // window.onclick = function(e) {
            //     if (!e.target.closest('.dropdown')) {
            //         document.getElementById("dropdownMenu").classList.remove('show');
            //     }
            // }

            // function toggleEmailDropdown() {
            //     const menu = document.getElementById("emailDropdownMenu");
            //     menu.style.display = (menu.style.display === "block") ? "none" : "block";
            // }

            // function navigateToEmailOption(option) {
            //     if (option === "ibox") {
            //         window.location.href = "/email/ibox";
            //     } else if (option === "mail_setting") {
            //         window.location.href = "/email";
            //     }

            //     document.getElementById("emailDropdownMenu").style.display = "none";
            // }
            function toggleDropdown() {
                const dropdown = document.getElementById('emailDropdown');
                if (dropdown.style.display === 'none' || dropdown.style.display === '') {
                    dropdown.style.display = 'block';
                } else {
                    dropdown.style.display = 'none';
                }
            }

            function openAddModule() {
                document.getElementById("rightSideModuleModal").classList.add("show");
            }

            function closeRightSideModal() {
                document.getElementById("rightSideModuleModal").classList.remove("show");
            }

            document.getElementById("closeRightSideModal").addEventListener("click", closeRightSideModal);
        </script>

        // Optional: Close dropdown if clicked outside
        window.addEventListener('click', function(e) {
        const button = document.querySelector('.email-button button');
        const dropdown = document.getElementById('emailDropdown');
        if (!button.contains(e.target) && !dropdown.contains(e.target)) {
        dropdown.style.display = 'none';
        }
        });
        </script>

        <script src="/prod.js"></script>
        <script src="/src/js/cropper/cropper.min.js"></script>
        <script src="/src/js/profile.js"></script>
        <script src="/src/js/pin.js"></script>
        <script type="text/javascript" src="/src/js/jquery.js"></script>
        <script src="/src/js/shared.js"></script>
        <script type="text/javascript" src="https://cdn.datatables.net/1.10.22/js/jquery.dataTables.min.js"></script>
        <script type="module" src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.esm.js"></script>
        <script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script>
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@4.0.0/dist/js/bootstrap.min.js"
            integrity="sha384-JZR6Spejh4U02d8jOt6vLEHfe/JQGiRRSQQxSfFWpi1MquVdAyjUar5+76PVCmYl" crossorigin="anonymous">
        </script>
        <script src="/src/js/select2/select2.min.js"></script>
        <script src="./src/js/side.js"></script>
        {{-- <script src="/src/js/forgotpassword.js"></script> --}}
        <?php
        if (isset(app('view')->getSections()['pagefunction'])) {
            $js_page = app('view')->getSections()['pagefunction'];
            if ($js_page) {
                echo '<script src="./src/js/pagefunctions/' . $js_page . '"></script>';
            }
        }
        ?>
        <script type="text/javascript" src="/src/js/navigation.js"></script>
        <script src="./src/js/lang.js"></script>
        @yield('modal')
        @yield('indscripts')
        <script src="./src/js/handlepermission.js"></script>
        <div class="extraModal" id="extraMod">


        </div>
        </body>

        </html>
