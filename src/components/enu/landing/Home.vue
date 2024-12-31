<template>    
    <div >       
        <h2 class="mb-4 mt-5 pt-5 ml-5 text-left" v-if="$i18n.locale()=='kz'" >Хабарландыру</h2>
        <b-card  v-if="$i18n.locale()=='kz'"  bg-variant="white" text-variant="black" class="ml-4" style="border: none; min-height: 200px; max-height: 1000px; max-width: 1200px;"  >
            <b-card-text v-for="(d,i) in contents" :key="i">
                <p v-html="d.contentText" ></p>
            </b-card-text>       
        </b-card>    
    
        <h2 class="mb-4 mt-5 pt-5 ml-5 text-left"  v-if="$i18n.locale()=='ru'">  Объявление</h2>
        <b-card  v-if="$i18n.locale()=='ru'" bg-variant="white" text-variant="black" class="ml-4" style="border: none; min-height: 200px; max-height: 1000px; max-width: 1200px;">
            <b-card-text v-for="(d,i) in contents" :key="i">
                <p v-html="d.contentTextRu"></p>
            </b-card-text>
        </b-card>
        <b-row >
            <b-col class="pt-1 ">
                <b-button size="lg" class="ml-5  px-4" variant="primary" v-b-modal.loginModal @click="resetInput">
                <!-- <b-icon icon="person" aria-hidden="true"></b-icon>                          -->
                {{ $t('system.loginTxt') }}</b-button>

            </b-col>
            
        </b-row>
        <b-modal id="loginModal" headerClass= "p-2 border-bottom-0"   hide-footer>
            <div class="text-center">
                <label  class="text-center mb-4" style="font-size:150%;">{{ $t('system.loginSystem') }}</label>
            </div>
            
            <b-form v-on:submit.prevent="handleLoginFormSubmit">
                <b-form-row class="mb-3">

                    <b-col sm="auto" md="12" class="text-center" >
                        <label  for="userName">{{ $t('system.login.userName') }}</label>
                            <b-form-input  id="userName" v-model="login.username" type="text"  :placeholder="$t('system.login.userName')">                          
                        </b-form-input>
                    </b-col>
                    <b-col sm="auto" md="12" class="text-center">
                        <label for="userPassword">{{ $t('system.login.userPassword') }}</label>
                        <div v-if="!passwordHidden">
                            <b-input-group>
                                <b-form-input id="userPassword" v-model="login.password" type="password"
                                    required :placeholder="$t('system.login.userPassword')"></b-form-input>
                                <b-input-group-prepend is-text>
                                    <b-icon icon="eye" @click="hidePassword"></b-icon>
                                </b-input-group-prepend>

                            </b-input-group>
                        </div>
                        <div v-if="passwordHidden">
                            <b-input-group>
                                <b-form-input id="userPassword" v-model="login.password" type="text"
                                    required :placeholder="$t('system.login.userPassword')"></b-form-input>
                                <b-input-group-prepend is-text>
                                    <b-icon icon="eye-slash" @click="showPassword"></b-icon>
                                </b-input-group-prepend>
                            </b-input-group>
                        </div>
                    </b-col>

                </b-form-row>
                <div class="text-center">
                    <b-button type="submit" class="btn-clr px-4">{{ $t('system.loginTxt') }}</b-button>
                </div>

            </b-form>
        </b-modal>
        
    </div>
    
</template>
<script>
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
import Vue from 'vue';
const authUser = {};
export default {
    name : "Home",
    components:{
              
    },
    
    data(){
        return{        
            contents:[],  
            login: {
                username: '',
                password: ''
            },
            passwordHidden: false      
            
        }
    },

    methods:{
        resetInput(){
            this.login={
                username: '',
                password: ''
            }
        },
        hidePassword() {
            this.passwordHidden = true;
        },
        showPassword() {
            this.passwordHidden = false;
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
    },
    created(){
       
        axios.post(apiDomain+'/login/enu/landing/getrefs',{refType:'announcement'},{})
        .then(response=>{
            this.contents=response.data;
            //  alert (JSON.stringify(response.data));
        })
        .catch(error => {
            //console.log(error.message)
            this.$bvToast.toast(error.message, {
                title: 'қате',
                autoHideDelay: 5000
            })
        }) 
    },
    mounted() {
        document.body.classList.add('home-page-body');
    },
    beforeDestroy() {
        document.body.classList.remove('home-page-body');
    }
   
}
</script>
<style >
    .home-page-body {
        background-image: url('home_img.svg');
        background-size: cover;
        background-repeat: no-repeat;
        background-attachment: fixed;
        background-position: center;
    }
</style>
