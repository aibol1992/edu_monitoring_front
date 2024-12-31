<template>
    <div >
        <b-navbar toggleable="lg" type="dark" class="fixed-top pt-4 " >
            <!--style="background: linear-gradient(90deg,#0a8323 0,#06ca2d)" -->
            <b-navbar-brand href="/#/home">
                <b-navbar-brand href="/#/home">
                    <!-- <img width="140" src="@/assets/logo-bl.svg" alt="Kitten"> -->
                </b-navbar-brand>
            </b-navbar-brand>

            <b-navbar-toggle target="nav-collapse" class="pt-3"></b-navbar-toggle>
            <b-collapse id="nav-collapse" is-nav>
                <b-navbar-nav>
                    <b-nav-item href="/#/home">
                        <span class="h5" style="color:black;  font-weight: normal">{{ $t('enu.landing.mainMenu.top100') }}</span>
                    </b-nav-item>
                </b-navbar-nav>
                <!-- Right aligned nav items -->
                <b-navbar-nav class="ml-auto">
                   
                    <b-nav-item-dropdown right>
                        <template #button-content>
                            <b-icon icon="telephone" aria-hidden="true"></b-icon>
                            {{ $t('enu.system.contactUsTxt') }}
                        </template>
                        <b-dropdown-item>
                            <template #default>
                                <p>ААЖ-ның сұрақтары бойынша / По вопросам работы АИС:</p>
                                <p>Садвокасов Рустем Калиаскарович, Tел: 31-215, Email: <a href="mailto:sadvokassov_rk@enu.kz">sadvokassov_rk@enu.kz</a></p>
                                <hr>
                                <p>ААЖ-ның техникалық сұрақтары бойынша / По техническим вопросам работы АИС:</p>
                                <p>Бесембаева Айғаным Қанағатқызы, Tел: 31-182, Email: <a href="mailto:bessembayeva_ak_1@enu.kz">bessembayeva_ak_1@enu.kz</a></p>
                            </template>
                        </b-dropdown-item>
                    </b-nav-item-dropdown>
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
    background-color:  #203277;
}

.text-clr {
    color: #203277;;
    font-size:0.9em
}

.btn-clr {
    background-color:#203277;
}
.btn-outline-clr {
    border-color: #203277;
    color: #203277;
    background-color: #ffffffed;
}
.custom-pagination .page-item.active .page-link {
  background-color: #203277; 
  border-color:#203277;
  color: #fff
}
.custom-pagination .page-item .page-link {
color: #6c757d
}
</style>