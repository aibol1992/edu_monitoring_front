<template>
    <div class="w-100">жүктелуде . . . </div>   
</template>
<script>
    import axios from 'axios';
    import {mapActions} from 'vuex';
    import {apiDomain,getHeader} from "../config/config";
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
                            //this.$router.push({name:'Deliveries'});
                            window.location.href = "/#/users";         
                            return;
                        }
                        if(r.roleName=='ROLE_TEACHER'){
                            // alert("ROLE");
                            this.$router.push({name:'TeacherDocList'});
                            //window.location.href = "/#/teacherdoclist";         
                            //return;
                        }
                           if(r.roleName=='ROLE_SENIORTEACHER'){
                            //alert("keldi goy");
                            this.$router.push({name:'TeacherDocList'});
                            //window.location.href = "/#/teacherdoclist";         
                            //return;
                        }
                           if(r.roleName=='ROLE_ASPROFESSOR'){
                            //alert("keldi goy");
                            this.$router.push({name:'TeacherDocList'});
                            //window.location.href = "/#/teacherdoclist";         
                            //return;
                        }
                           if(r.roleName=='ROLE_PROFESSOR'){
                            //alert("keldi goy");
                            this.$router.push({name:'TeacherDocList'});
                            //window.location.href = "/#/teacherdoclist";         
                            //return;
                        }
                           if(r.roleName=='ROLE_DECAN'){
                            //alert("keldi goy");
                            this.$router.push({name:'TeacherDocList'});
                            //window.location.href = "/#/teacherdoclist";         
                            //return;
                        }
                           if(r.roleName=='ROLE_HEADCATHEDRA'){
                            //alert("keldi goy");
                            this.$router.push({name:'TeacherDocList'});
                            //window.location.href = "/#/teacherdoclist";         
                            //return;
                        }
                        if(r.roleName=='ROLE_CHECKER'){
                            //alert("keldi goy");
                            this.$router.push({name:'CommissionList'});
                            //window.location.href = "/#/teacherdoclist";         
                            //return;
                        }
                        if(r.roleName=='ROLE_ASRECTOR'){
                            // alert("recktorga keldi goy");
                            this.$router.push({name:'ProRecktorPage'});
                            // window.location.href = "/#/ProRecktorPage";         
                            // return;
                        }
                        if(r.roleName=='ROLE_QUALITYCHECK'){
                            // alert("recktorga keldi goy");
                            this.$router.push({name:'QualityCheckPage'});
                            // window.location.href = "/#/ProRecktorPage";         
                            // return;
                        }
                        if(r.roleName=='ROLE_SUPERVISER'){
                            // alert("recktorga keldi goy");
                            this.$router.push({name:'SuperviserTecherForReport'});
                            // window.location.href = "/#/ProRecktorPage";         
                            // return;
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
                    //console.log(error.message)
                    // this.$bvToast.toast(error.message, {
                    //     title: 'алдаа',
                    //     autoHideDelay: 5000
                    // })
                })   
            }
        },
        created(){
            let promise = axios.get(apiDomain+'/admin/login/getlogineduser',{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.getLoginedUser(result);
                //alert(JSON.stringify(result));
               
            }).catch(error => {
                alert(error.message);
                this.$router.push({name:'Home'});
            });
        }
    }
</script>