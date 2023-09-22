<template>
  <div class="pt-4">
  <b-navbar toggleable="lg" type="dark" variant="info" class="fixed-top">    
    <b-navbar-brand href="#" >{{$t('logoName')}}</b-navbar-brand>
    <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>
    
    <b-collapse id="nav-collapse" is-nav>
      <b-navbar-nav>  
        <b-nav-item v-if="hasRole('ROLE_ADMIN') " href="/#/users">{{$t('mainMenu.users')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_ADMIN') " href="/#/documentcategorylist">{{$t('mainMenu.documentCategoryList')}}</b-nav-item>
        <!-- <b-nav-item v-if="hasRole('ROLE_ADMIN') " href="/#/AllRealTeachForAdmin">{{$t('mainMenu.AllRealTeachForAdmin')}}</b-nav-item> -->
        <b-nav-item v-if="hasRole('ROLE_ADMIN') " href="/#/logTeacher">{{$t('mainMenu.logTeacher')}}</b-nav-item>        
        <b-nav-item v-if="hasRole('ROLE_TEACHER') || hasRole('ROLE_DECAN') || hasRole('ROLE_HEADCATHEDRA')"  href="/#/teacherdoclist">{{$t('mainMenu.fillDocument')}}</b-nav-item>   
        <b-nav-item v-if="hasRole('ROLE_CHECKER') " href="/#/CommissionList">{{$t('mainMenu.CommissionList')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_ASRECTOR') " href="/#/ProRecktorPage">{{$t('mainMenu.ProRecktorPage')}}</b-nav-item>
        <!-- <b-nav-item v-if="hasRole('ROLE_QUALITYCHECK') " href="/#/QualityCheckPage">{{$t('mainMenu.QualityCheckPage')}}</b-nav-item> -->
        <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/SuperviserDecanForReport">{{$t('mainMenu.SuperviserDecanForReport')}}</b-nav-item>       
        <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/SuperviserHeadCathedraForReport">{{$t('mainMenu.SuperviserHeadCathedraForReport')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/SuperviserMilitoryForHead">{{$t('mainMenu.SuperviserMilitoryForHead')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/SuperviserTecherForReport">{{$t('mainMenu.SuperviserTecherForReport')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/SuperviserNotHaveDegreTecher">{{$t('mainMenu.SuperviserNotHaveDegreTecher')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/SuperviserMilitoryForHaveDegre">{{$t('mainMenu.SuperviserMilitoryForHaveDegre')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/SuperviserMilitoryForNotHaveDegre">{{$t('mainMenu.SuperviserMilitoryForNotHaveDegre')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/AllComplaintList">{{$t('mainMenu.Complaintlist')}}</b-nav-item>
       
       
        <!-- <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/CountParticipant">{{$t('mainMenu.CountParticipant')}}</b-nav-item> -->       
        <!-- <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/DecanReportTemplate">{{$t('mainMenu.DecanReportTemplate')}}</b-nav-item> -->
        <!-- <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/TextEditer">{{$t('mainMenu.TextEditer')}}</b-nav-item> -->
        <!-- <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/AllComplaintList">{{$t('mainMenu.Complaintlist')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_SUPERVISER') " href="/#/logTeacher">{{$t('mainMenu.logTeacher')}}</b-nav-item>  -->
        <b-nav-item v-if="hasRole('ROLE_QUALITYCHECK') " href="/#/ForStatiaDecan">{{$t('report.Decan')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_QUALITYCHECK') " href="/#/ForStatiaHeadCathedra">{{$t('report.HeadCathedra')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_QUALITYCHECK') " href="/#/ForStatia">{{$t('report.ForStatiaHaveDegre')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_QUALITYCHECK') " href="/#/ForStatiaNotHaveDegre">{{$t('report.ForStatiaNotHaveDegre')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_QUALITYCHECK') " href="/#/ForStatiaMilitoryHead">{{$t('report.ForStatiaMilitoryHead')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_QUALITYCHECK') " href="/#/ForStatiaMilitoryHaveDegre">{{$t('report.ForStatiaMilitoryHaveDegre')}}</b-nav-item>
        <b-nav-item v-if="hasRole('ROLE_QUALITYCHECK') " href="/#/ForStatiaMilitoryNotHaveDegre">{{$t('report.ForStatiaMilitoryNotHaveDegre')}}</b-nav-item>
         
      </b-navbar-nav>

      <!-- Right aligned nav items -->
      <b-navbar-nav class="ml-auto">
        <b-nav-item-dropdown right >
          <template #button-content>
             <b-icon icon="globe" aria-hidden="true"></b-icon>
            {{$t('mainMenu.currentLang')}}           
          </template>
          <b-dropdown-item href="javascript:void(0)" v-for="locale in $i18n.locales()" :key="'i81n-' + locale" @click="$i18n.set(locale)">
            <b-icon icon="globe" aria-hidden="true"/>
            {{locale}}
          </b-dropdown-item>
          
        </b-nav-item-dropdown> 
        
        <b-nav-item-dropdown right>          
          <template #button-content>
            <b-icon icon="person-circle" scale="1.3" aria-hidden="true" ></b-icon> 
            {{loginedUser.lastName}} {{loginedUser.firstName}}
          </template>
          <!-- <b-dropdown-item href="javascript:void(0)">Құпия сөз</b-dropdown-item> -->
          <b-dropdown-item href="javascript:void(0)" variant="info" @click="logOut">
            <b-icon icon="power" aria-hidden="true"></b-icon>
            {{$t('logOut')}}
          </b-dropdown-item>
          
          
        </b-nav-item-dropdown>
       
      </b-navbar-nav>
    </b-collapse>
  </b-navbar>
  <OrderLoan v-if="showOrderLoanModal"></OrderLoan>
</div>  
</template>

<script>
import {mapActions,mapState} from 'vuex';
import axios from 'axios';
import {apiDomain,getHeader} from "../config/config";
//  import { mdbContainer, mdbRow, mdbCol } from 'mdbvue';
import OrderLoan from "./OrderLoan.vue";
export default {
  name: 'AppHeader',
  data(){
    return {
      statisticData:null,
      showOrderLoanModal : false
    }
  },
  components:{
    OrderLoan,
    // mdbContainer,
    // mdbRow,
    // mdbCol
  },
  methods:{
    showLoanModal(){
      this.showOrderLoanModal=true;
      this.$bvModal.show("orderLoanModal");
    },
    getStatistic(){
      this.statisticData=null;
       axios.get(apiDomain+'/admin/getstatistic',{headers:getHeader()})
      .then(response=>{
          this.statisticData=response.data;

      })
      .catch(() => {
          //alert(error.message)    
      })
    },
    logOut : function(){
      //alert("Server taliin token arilgahaa martavaa Bek chuhal shvv!!! ");
     
      axios.post(apiDomain+'/logout')
     .then(function () {
        //alert("logout success");
        window.localStorage.removeItem("authUser");
        window.localStorage.clear();
        window.location.href = "/#/home";    
     })
     .catch(function () {
        //alert(err)
        window.localStorage.removeItem("authUser");
        window.localStorage.clear();
        window.location.href = "/#/home";
     })
       
    },
    ...mapActions([
        'setDeliveryRefs',
        'setDeliveryFormObject'
    ]),
    newDelivery(){
      //alert("hey");
      let reqData = {deliveryId:0};
      this.setDeliveryFormObject(reqData);
      this.setDeliveryRefs(2);
      this.setDeliveryRefs(9);
      this.setDeliveryRefs(10);
      this.setDeliveryRefs(7);
      this.setDeliveryRefs(11);
      this.setDeliveryRefs(12);
      this.setDeliveryRefs(13);
      this.setDeliveryRefs(14);
      if(this.$route.name.trim()!='NewDelivery'){
        this.$router.push({name:'NewDelivery'});
      }
        
    },
   
    doCalculation1(){
      //alert("yes");
      let roleName1='ADMIN';
      let roleName2="MANAGER";
      if(this.hasRole(roleName1) || this.hasRole(roleName2)){
        this.$router.push({name:'Calculation'});
      }
      else{
        this.$bvToast.toast("Зөвхөн админ болон менежжер энэ үйлдэлийг хийх боломжтой", {
            title: 'Қате туралы ақпарат',
            autoHideDelay: 5000
        })  
      }
    },
    hasRole(roleName){
      if(this.loginedUser){
        if(this.loginedUser.roles){
          let roleNames = this.loginedUser.roles;
          if(roleNames.length>0){
            // alert(JSON.stringify(roleNames));
            for(let r=0;r<roleNames.length;r++){
              
              if(roleNames[r].roleName===roleName){
                
                return true;              
              }
            }
          }
          else{
            return false;
          }
        }
      }
      
      return false;
    }
    
  },
  created(){
    this.setDeliveryRefs(1);
    this.setDeliveryRefs(2);
    this.setDeliveryRefs(9);
    this.setDeliveryRefs(10);
  },
  computed:{
    ...mapState([
        'loginedUser'
    ]),
  }
}
</script>
<style scoped>
  .pulse {
  
  display: inline-block;
  margin-top: 5px;

  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: #007bff;
  cursor: pointer;
  box-shadow: 0 0 0 rgba(204,169,44, 0.4);
  animation: pulse 1s infinite;
}
.pulse:hover {
  animation: none;
}

@-webkit-keyframes pulse {
  0% {
    -webkit-box-shadow: 0 0 0 0 rgba(204,169,44, 0.4);
  }
  70% {
      -webkit-box-shadow: 0 0 0 10px rgba(204,169,44, 0);
  }
  100% {
      -webkit-box-shadow: 0 0 0 0 rgba(204,169,44, 0);
  }
}
@keyframes pulse {
  0% {
    -moz-box-shadow: 0 0 0 0 rgba(204,169,44, 0.4);
    box-shadow: 0 0 0 0 rgba(204,169,44, 0.4);
  }
  70% {
      -moz-box-shadow: 0 0 0 10px rgba(204,169,44, 0);
      box-shadow: 0 0 0 10px rgba(204,169,44, 0);
  }
  100% {
      -moz-box-shadow: 0 0 0 0 rgba(204,169,44, 0);
      box-shadow: 0 0 0 0 rgba(204,169,44, 0);
  }
}
</style>
