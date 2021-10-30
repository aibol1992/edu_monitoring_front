<template> 
  <b-row>
    <b-col lg="12" class="pt-2"> 
      <b-row>
        <b-col lg="10">           
          <h3 class="text-center">{{$t("enu.repUniver.title")}}</h3>
        </b-col>
        <b-col lg="2">
          <b-button class="float-right  no-print" @click="printPage" variant="outline-success">{{$t('enu.teacherDocList.FillDocPrint')}}</b-button>
        </b-col>
      </b-row>

      <table class="table-bordered" style="float: left; font-size: 16px;"  >  
        
        <tr class="text-center-row">
          <td rowspan="4"  style="max-width:60px; word-wrap:break-word;background-color:#E8FFE5">{{$t('enu.repUniver.departament')}}</td>
          <td rowspan="4"  style="max-width:80px; word-wrap:break-word; background-color:#E8FFE5">{{$t('enu.repUniver.registerSum')}}</td>
          <td colspan="2"  rowspan="3" style="max-width:80px; word-wrap:break-word; background-color:#E8FFE5">{{$t("enu.repUniver.totalAis")}}</td>
          <td colspan="8"  style="background-color:#CEFFC9"><strong>{{$t("enu.repUniver.professor")}}</strong></td>
          <td colspan="8"  style="background-color:#B0FFAD"><strong>{{$t("enu.repUniver.dosent")}}</strong></td>
          <td colspan="8"  style="background-color:#94FA92"><strong>{{$t("enu.repUniver.SeniorTeacher")}}</strong></td>
          <td colspan="8"  style="background-color:#89EE89"><strong>{{$t("enu.repUniver.teacher")}}</strong></td>          
        </tr>

        <tr class="text-center-row" >
          <td colspan="2" rowspan="2" style="max-width:80px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.totalDepParticipat")}}</td>
          <td colspan="4"  style="background-color:#CEFFC9">{{$t("enu.repUniver.participated")}}</td>
          <td colspan="2" rowspan="2"  style="background-color:#CEFFC9">{{$t("enu.repUniver.noParticipated")}}</td>
          <td colspan="2" rowspan="2" style=" background-color:#B0FFAD">{{$t("enu.repUniver.totalDepParticipat")}}</td>
          <td colspan="4" style=" background-color:#B0FFAD">{{$t("enu.repUniver.participated")}}</td>
          <td colspan="2" rowspan="2" style=" background-color:#B0FFAD">{{$t("enu.repUniver.noParticipated")}}</td>
          <td colspan="2" rowspan="2" style="background-color:#94FA92" >{{$t("enu.repUniver.totalDepParticipat")}}</td>
          <td colspan="4" style="background-color:#94FA92">{{$t("enu.repUniver.participated")}}</td>
          <td colspan="2" rowspan="2" style="background-color:#94FA92">{{$t("enu.repUniver.noParticipated")}}</td>
          <td colspan="2" rowspan="2" style="background-color:#89EE89">{{$t("enu.repUniver.totalDepParticipat")}}</td>
          <td colspan="4" style="background-color:#89EE89">{{$t("enu.repUniver.participated")}}</td>
          <td colspan="2" rowspan="2" style="background-color:#89EE89">{{$t("enu.repUniver.noParticipated")}}</td>
        </tr>

        <tr class="text-center-row">                       
          <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.reward")}}</td>
          <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noReward")}}</td>
          <td colspan="2" style=" background-color:#B0FFAD">{{$t("enu.repUniver.reward")}}</td>
          <td colspan="2" style=" background-color:#B0FFAD">{{$t("enu.repUniver.noReward")}}</td>   
          <td colspan="2" style="background-color:#94FA92">{{$t("enu.repUniver.reward")}}</td>
          <td colspan="2" style="background-color:#94FA92">{{$t("enu.repUniver.noReward")}}</td>
          <td colspan="2" style="background-color:#89EE89">{{$t("enu.repUniver.reward")}}</td>
          <td colspan="2" style="background-color:#89EE89">{{$t("enu.repUniver.noReward")}}</td>                      
        </tr>

        <tr class="text-center-row " >
          <td style="max-width:20px; word-wrap:break-word;"> {{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word;"> % </td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD"> {{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD"> % </td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">%</td>                
          <td style="max-width:20px; word-wrap:break-word; background-color:#94FA92">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#94FA92"> % </td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#94FA92">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#94FA92">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#94FA92">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#94FA92">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#94FA92">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#94FA92">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#89EE89">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#89EE89">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#89EE89">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#89EE89"> % </td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#89EE89">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#89EE89">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#89EE89">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#89EE89">%</td>         
        </tr>

       <tbody v-for="(da,d) in departments" :key="d">
          <tr>
            <td>{{$i18n.locale()=='kz' ? da.departmentName:da.departmentNameRu}}</td>
            <td></td>
            <td></td>
            <td></td>           
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
          </tr>        
        </tbody>

      </table>
            
    </b-col>        
  </b-row>         
  
    
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddDepartment from "@/components/enu/modal/AddDepartment";
import axios from 'axios';
import Vue from 'vue';
export default {
    name : "RefortUniversity",
    components:{
        AddDepartment
    },
    data(){
      return{
        departments:[],
                
      }
    },
    methods:{

      printPage(){
        window.print();            
      },       

      recordProvider(ctx){
          
        return [];
      },

      getReportData(){
          this.isBusy = true;
          axios.post(apiDomain+'/admin/enu/expert/fullrepcalc',{depId:0},{headers:getHeader()})
          .then(response=>{
            this.reportData=response.data;  
            console.log("reportData",this.reportData)             
          })
        .catch(() => {
            console.log(error.message)
            
        })
      },
        
      getRefs(refType){
          axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
          .then(response=>{
          
            if(refType==15){
                this.departments=response.data;
                  //  alert(JSON.stringify(response.data));
            }
            
                          
        })
        .catch(() => {
            console.log(error.message)
           
        }) 
      },
      
    },

    created(){    
        this.getRefs(15);
        this.getReportData();
    },  
    
    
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
    
   
</style>