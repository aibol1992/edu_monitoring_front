<template>
    <div class="w-100">жүктелуде . . . </div>   
</template>
<script>
    import axios from 'axios';
    import {mapActions} from 'vuex';
    import {apiDomain,getHeader} from "../config/config";
    import Vue from 'vue';
    export default {
        name:"Auth",
        methods:{
            ...mapActions([
                'setLoginedUser'
            ]),
            getLoginedUser(result){
                axios.post(apiDomain+'/admin/delivery/getlogineduser',{},{headers:getHeader()})
                .then(response=>{
                    
                    //state.loginedUser=response.data;
                    window.localStorage.setItem("loginedUser",JSON.stringify(response.data));
                     //alert("mina hota "+ window.localStorage.getItem("loginedUser"));
                     this.setLoginedUser();
                     result.roles.forEach(r => {
                        if(r.roleName=='ROLE_ADMIN'){                            
                            window.location.href = "/#/users";         
                            return;
                        }
                        if(r.roleName=='ROLE_TEACHER'){ 
                            this.$router.push({name:'TeacherDocList'});                            
                        }
                        if(r.roleName=='ROLE_SENIORTEACHER'){
                            this.$router.push({name:'TeacherDocList'});                            
                        }
                        if(r.roleName=='ROLE_ASPROFESSOR'){
                            this.$router.push({name:'TeacherDocList'});
                        }
                        if(r.roleName=='ROLE_PROFESSOR'){
                            this.$router.push({name:'TeacherDocList'});                            
                        }
                        if(r.roleName=='ROLE_DECAN'){                            
                            this.$router.push({name:'TeacherDocList'});                            
                        }
                        if(r.roleName=='ROLE_HEADCATHEDRA'){                           
                            this.$router.push({name:'TeacherDocList'});
                        }
                        if(r.roleName=='ROLE_CHECKER'){
                            this.$router.push({name:'CommissionList'});
                        }
                        if(r.roleName=='ROLE_ASRECTOR'){                            
                            this.$router.push({name:'ProRecktorPage'});                            
                        }
                        if(r.roleName=='ROLE_QUALITYCHECK'){                            
                            this.$router.push({name:'SuperviserForStatia'});                            
                        }
                        if(r.roleName=='ROLE_SUPERVISER'){
                            this.$router.push({name:'SuperviserTecherForReport'});
                        }
                        // if(r.roleName=='ROLE_SUPERVISER'){
                        //     // alert("recktorga keldi goy");
                        //     this.$router.push({name:'SuperviserForStatia'});
                        //     // window.location.href = "/#/ProRecktorPage";         
                        //     // return;
                        // }
                     
                        
                    });
                })
                .catch(error => {
                    // console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        title: 'Қате',
                        autoHideDelay: 5000
                    })
                })   
            }
        },
        created(){
            let promise = axios.get(apiDomain+'/admin/login/getlogineduser',{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.getLoginedUser(result);
                //alert(JSON.stringify(result));
                
            }).catch(()=> {   
                alert("ИИН или пароль не неправильный");                     
                this.$router.push({name:'Home'});
                window.localStorage.clear();
            });

            
        }
    }
</script>