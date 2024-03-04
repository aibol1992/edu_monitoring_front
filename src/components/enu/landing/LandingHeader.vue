<template>
    <div>
        <b-navbar toggleable="lg" type="dark" class="fixed-top header-color" >
            <!--style="background: linear-gradient(90deg,#0a8323 0,#06ca2d)" -->
            <b-navbar-brand href="/#/home">
                <b-navbar-brand href="/#/home">
                    <img width="140" src="@/assets/logo-bl.svg" alt="Kitten">
                </b-navbar-brand>
            </b-navbar-brand>

            <b-navbar-toggle target="nav-collapse" class="pt-3"></b-navbar-toggle>
            <b-collapse id="nav-collapse" is-nav>
                <b-navbar-nav>
                    <b-nav-item href="/#/home">
                        <span class="text-uppercase text-light h5">{{ $t('enu.landing.mainMenu.top100') }}</span>
                    </b-nav-item>
                </b-navbar-nav>
                <!-- Right aligned nav items -->
                <b-navbar-nav class="ml-auto">
                    <b-button size="sm" variant="light" class="mr-3 " v-b-modal.loginModal>
                        <b-icon icon="person" aria-hidden="true"></b-icon>                         
                        {{ $t('system.loginTxt') }}</b-button>
                    <b-nav-item class="ml-auto mr-3" href="/#/contactus">
                        <b-icon icon="telephone" font-scale="1.7" aria-hidden="true"></b-icon>
                    </b-nav-item>
                    <!-- <b-button size="danger" class="mr-2" v-b-modal.userModal>{{$t('system.regTxt')}}</b-button> -->
                    <b-nav-item-dropdown right>
                        <template #button-content>
                            <b-icon icon="globe" aria-hidden="true"></b-icon>
                            {{ $t('mainMenu.currentLang') }}
                        </template>
                        <b-dropdown-item href="javascript:void(0)" v-for="locale in $i18n.locales()" :key="'i81n-' + locale"
                            @click="$i18n.set(locale)">
                            <b-icon icon="globe" aria-hidden="true"></b-icon>
                            {{ " " + locale }}
                        </b-dropdown-item>
                    </b-nav-item-dropdown>
                </b-navbar-nav>
            </b-collapse>
        </b-navbar>        

        <b-modal id="loginModal" :title="$t('system.loginTxt')" hide-footer>
            <b-form v-on:submit.prevent="handleLoginFormSubmit">
                <b-form-row class="mb-3">

                    <b-col sm="auto" md="12">
                        <label for="userName">{{ $t('system.login.userName') }}</label>
                        <b-form-input id="userName" v-model="login.username" type="text" required></b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12">
                        <label for="userPassword">{{ $t('system.login.userPassword') }}</label>
                        <div v-if="!passwordHidden">
                            <b-input-group>
                                <b-form-input id="userPassword" v-model="login.password" type="password"
                                    required></b-form-input>
                                <b-input-group-prepend is-text>
                                    <b-icon icon="eye" @click="hidePassword"></b-icon>
                                </b-input-group-prepend>

                            </b-input-group>
                        </div>
                        <div v-if="passwordHidden">
                            <b-input-group>
                                <b-form-input id="userPassword" v-model="login.password" type="text"
                                    required></b-form-input>
                                <b-input-group-prepend is-text>
                                    <b-icon icon="eye-slash" @click="showPassword"></b-icon>
                                </b-input-group-prepend>
                            </b-input-group>
                        </div>
                    </b-col>

                </b-form-row>
                <b-button type="submit" class="mr-2 btn-clr">{{ $t('system.loginTxt') }}</b-button>

            </b-form>
        </b-modal>
    </div>
</template>
<script>
import axios from 'axios';
import { apiDomain, getHeader } from "@/config/config";
import Vue from 'vue'
const authUser = {};
export default {
    components: {
        // Datepicker
    },
    name: "LandingHeader",
    data() {
        return {
            login: {
                username: '',
                password: ''
            },
            //begining of the form submission
            userForm: {

                userId: 0,
                lastName: "",
                firstName: "",
                userEmail: "",
                userPhone: "",
                userPassword: "",
                userRoleId: 7,
                userType: 0,
                loanLimit: 0,
                departmentId: 0,
                cathedraId: 0,
                docCats: [],
                reuserPassword: ""
            },
            departments: [],
            workPositions: [],
            educations: [],
            isPost: false,
            cathedraes: [],
            passwordHidden: false
        }



    },
    methods: {
        hidePassword() {
            this.passwordHidden = true;
        },
        showPassword() {
            this.passwordHidden = false;
        },
        
        resetUserForm() {
            this.userForm = {
                thirdName: "",
                positionId: 0,
                dateOfBirth: "",
                workExperience: "",
                isFifteen: 0,
                educationInfo: "",
                educationDegreeId: 0,
                constAdress: "",


                givenOrg: 0,
                passwordNumber: 0,
                idCardNumber: 0,
                idCardDate: "",

                prize: "",
                userId: 0,
                lastName: "",
                firstName: "",
                userEmail: "",
                userPhone: "",
                userPassword: "",
                userRoleId: 7,
                userType: 0,
                loanLimit: 0,
                cathedraId: 0,
                departmentId: 0,
                docCats: [],
                reuserPassword: ""
            }
        },
        onModalShown() {
            this.getRefData("department");
            this.getRefData("cathedra");
            this.getRefData("workPosition");
            this.getRefData("educationDegree");


        },
        getRefData(refName) {
            axios.post(apiDomain + '/login/enu/landing/getrefs', { refType: refName }, { headers: getHeader() })
                .then(response => {
                    // if(refType==3){
                    // this.userRoles=this.userRoles.concat(response.data);
                    // }
                    if (refName == 'department') {
                        this.departments = response.data;
                    }

                    if (refName == 'cathedra') {
                        this.cathedraes = response.data;
                    }
                    if (refName == 'workPosition') {
                        this.workPositions = response.data;
                    }
                    if (refName == 'educationDegree') {

                        this.educations = response.data;
                    }

                })
                .catch(error => {
                    this.$bvToast.toast(error.message, {
                        title: 'қате',
                        autoHideDelay: 5000
                    })
                })
        },

        handleLoginFormSubmit() {

            axios.post(apiDomain + '/login', { "username": this.login.username, "password": this.login.password }, { headers: getHeader() })
                .then(response => {

                    authUser.access_token = response.data.token;

                    //authUser.refresh_token = response.data.refresh_token;
                    if (authUser.access_token) {
                        window.localStorage.setItem('authUser', JSON.stringify(authUser));
                        this.$router.push({ name: 'AfterAuth' });
                    } else {

                        this.$bvToast.toast(Vue.i18n.translate('enu.systemlog.logpassError'), {
                            variant: 'danger',
                            title: Vue.i18n.translate('system.errorTitle'),
                            toaster: 'b-toaster-top-center',
                            autoHideDelay: 2000
                        })

                        window.localStorage.clear();

                    }
                })
                .catch(() => {

                    this.$bvToast.toast(Vue.i18n.translate('enu.systemlog.logpassError'), {
                        variant: 'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 2000
                    })
                    window.localStorage.clear();
                })


        }

    }
}

</script>
<style>
.header-color {
    background-color:  #15a877ed
}

.text-clr {
    color: #089667ed;
    font-size:0.9em
}

.btn-clr {
    background-color:#15a877ed
}
.btn-outline-clr {
    border-color: #07b192ed;
    color: #07b192ed;
    background-color: #ffffffed;
}
.custom-pagination .page-item.active .page-link {
  background-color: #15a877ed; 
  border-color: #1bba9eed;
  color: #fff
}
.custom-pagination .page-item .page-link {
color: #6c757d
}
</style>