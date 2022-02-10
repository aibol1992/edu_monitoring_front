<template>
  <b-row>  
    <b-col lg="12" class="pt-2"> 
           
             
      <table class="table-bordered">
        <th colspan="64" class="text-center" >Декан</th>

        <tr class="text-center-row"  style="left; font-size: 13px">
          <td rowspan="4"  style="max-width:60px; word-wrap:break-word;background-color:#E8FFE5">{{$t('enu.repUniver.departament')}}</td>
          <td rowspan="4"  style="max-width:80px; word-wrap:break-word; background-color:#E8FFE5">{{$t('enu.repUniver.registerSum')}}</td>
          <td colspan="2"  rowspan="3" style="max-width:80px; word-wrap:break-word; background-color:#E8FFE5">{{$t("enu.repUniver.totalAis")}}</td>
          <td colspan="8"  style="background-color:#CEFFC9"><strong>Декан</strong></td>
                
        </tr>
        <tr class="text-center-row text-size-1">
          <td colspan="2" rowspan="2" style="max-width:80px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.totalDepParticipat")}}</td>
          <td colspan="4" style="background-color:#CEFFC9">{{$t("enu.repUniver.participated")}}</td>
          <td colspan="2" rowspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noParticipated")}}</td>
          
        </tr>
        <tr class="text-center-row text-size-1">                       
          <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.reward")}}</td>
          <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noReward")}}</td>                       
        </tr>
        <tr class="text-center-row text-size-1 ">
          <td style=" background-color:#E8FFE5"> {{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#E8FFE5"> % </td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
        </tr>

        <tbody v-for="(da,d) in departments" :key="d">

          <tr class="text-center-row text-size-2" >

            <td style="background-color:#E8FFE5">{{$i18n.locale()=='kz' ? da.departmentName:da.departmentNameRu}}</td>
            <td style="background-color:#E8FFE5">{{da.decan}}</td>
            <td style="background-color:#E8FFE5">{{da.relDecan}}</td>
            <td style="background-color:#E8FFE5">{{rounded(da.relDecan*100/da.decan)}}%</td>  

            <!-- Professor -->                  
            <td style="background-color:#CEFFC9">{{da.relDecan}}</td>
            <td style="background-color:#CEFFC9">100%</td>
            <td style="background-color:#CEFFC9">{{da.rewDecan}}</td>
            <td style="background-color:#CEFFC9">{{rounded((da.rewDecan)*100/(da.decan))}}%</td>
            <td style="background-color:#CEFFC9">{{da.relDecan-da.rewDecan}}</td>
            <td style="background-color:#CEFFC9">{{rounded((da.relDecan-da.rewDecan)*100/da.decan)}}%</td>
            <td style="background-color:#CEFFC9">{{da.decan-da.relDecan}}</td>
            <td style="background-color:#CEFFC9">{{rounded((da.decan-da.relDecan)*100/da.decan) ? rounded((da.decan-da.relDecan)*100/da.decan):0}}%</td>

          </tr> 
        </tbody>          

        <tr class="text-center-row text-size-2" style="background-color:#ffe8b7" >
           <td><strong>{{$t("enu.repUniver.sum")}}</strong></td>
          <td>{{sumDecan=this.departments.reduce((total,department) =>total+department.decan,0) }}</td>
          <td>{{sumRelDecan=this.departments.reduce((total,department) =>total+department.relDecan,0)}}</td>
          <td>{{rounded(sumRelDecan*100/sumDecan)}}%</td>
          <td>{{sumRelDecan}}</td>
          <td>100%</td>
          <td>{{sumRewDecan=this.departments.reduce((total,department) =>total+department.rewDecan,0)}}</td>
          <td>{{rounded(sumRewDecan*100/sumRelDecan)}}%</td>
          <td>{{sumRelDecan-sumRewDecan}}</td>
          <td>{{rounded((sumRelDecan-sumRewDecan)*100/sumRelDecan)}}%</td>
          <td>{{sumDecan-sumRelDecan}}</td>
          <td>{{rounded((sumDecan-sumRelDecan)*100/sumRelDecan)}}%</td>        
        </tr> 

      </table> 
      <br>
        <div class="text-center text-info my-2" v-if="departments==0">           
              <b-spinner class="align-middle" ></b-spinner>              
                           
            </div>          
    </b-col>
    
  </b-row> 
  
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddDepartment from "@/components/enu/modal/AddDepartment";
import axios from 'axios';
import {EventBus} from '@/EventBus.js';
import Vue from 'vue';
export default {

  name : "RefortUniversity",

  components:{
      AddDepartment
  },
  data(){
    return{
      departments:[],
      yearId:1 
    }
  },
  methods:{

    printPage(){
      window.print();            
    },
    rounded (number){
    return Math.round(parseFloat(number) * 100) / 100;
    },  
    getReportData(year){  
      this.yearId=year;            
      axios.post(apiDomain+'/admin/enu/statictics/reportdecan',{yearId:this.yearId},{headers:getHeader()})
      .then(response=>{        
        this.departments=response.data;
        
         // alert(this.yearId);
        // console.log("reportData",this.departments)  
                 
      })
      .catch(() => {
          console.log(error.message)
          alert("server kate");
      })
    }, 
  },
 
  mounted(){
     var vm = this; 
    EventBus.$on("changeYear",(year)=> vm.getReportData(year));
  },

  created(){ 
    this. getReportData();
  }
        
}


</script>

<style scoped>
    
    @media print
    {    
        .no-print, .no-print *
        {
            display:none !important;
        }
    }
     @media print
    {    
        .show-print, .show-print *
        {
            display: block !important;
            width:100% !important;
        }
    }
    .text-center-row>th,
      .text-center-row>td {
        text-align: center;
      }

    .text-size-1{
     font-size: 13px
     }
    .text-size-2{
     font-size: 12px
     }
    


</style>