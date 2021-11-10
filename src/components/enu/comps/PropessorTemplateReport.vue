<template> 
  <b-row>
    <b-col lg="12" class="pt-2"> 
    
      <br>

      <table class="table-bordered" style="float: left; font-size: 16px;"  >  
        
        <tr class="text-center-row">         
          <td colspan="8"  style="background-color:#CEFFC9"><strong>{{$t("enu.repUniver.professor")}}</strong></td>
         
        </tr>

        <tr class="text-center-row" >
          <td colspan="2" rowspan="2" style="max-width:80px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.totalDepParticipat")}}</td>
          <td colspan="4"  style="background-color:#CEFFC9">{{$t("enu.repUniver.participated")}}</td>
          <td colspan="2" rowspan="2"  style="background-color:#CEFFC9">{{$t("enu.repUniver.noParticipated")}}</td>
                
        </tr>

        <tr class="text-center-row">                       
          <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.reward")}}</td>
          <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noReward")}}</td>
         
                          
        </tr>

        <tr class="text-center-row " >
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
          <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
          
        
        </tr>

       <tbody >
          <tr>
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
    name : "PropessorTemplateReport",
    components:{
        AddDepartment
    },
    data(){
      return{
        propesors:0
                
      }
    },
    methods:{

     

      
      
    },

     mounted(){
        
        axios.post(apiDomain+'/admin/enu/statictics/report',{},{headers:getHeader()})
        .then((response) => {            
           this.propesors=response.data;
          //  alert(JSON.stringify(response.data));
        })
        .catch(error => {
            this.isBusy = false
            alert(error.message);
            return [];
        });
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
    
   
</style>