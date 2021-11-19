<template>
  <b-row>  
    <b-col lg="12" class="pt-2"> 

      <b-row>
        <b-col>                    
          <h3 class="text-center">{{$t("enu.repUniver.title")}}</h3> 
        </b-col>
      </b-row> 

      <b-col>     
        <b-row>      
          <table class="table-bordered">
            <th colspan="64" class="text-center" >{{$t("enu.report.titleTable")}}</th>
            <tr class="text-center-row"  style="left; font-size: 13px">
              <td rowspan="4"  style="max-width:60px; word-wrap:break-word;background-color:#E8FFE5">{{$t('enu.repUniver.departament')}}</td>
              <td rowspan="4"  style="max-width:80px; word-wrap:break-word; background-color:#E8FFE5">{{$t('enu.repUniver.registerSum')}}</td>
              <td colspan="2"  rowspan="3" style="max-width:80px; word-wrap:break-word; background-color:#E8FFE5">{{$t("enu.repUniver.totalAis")}}</td>
              <td colspan="8"  style="background-color:#CEFFC9"><strong>{{$t("enu.repUniver.professor")}}</strong></td>
              <td colspan="8"  style="background-color:#B0FFAD"><strong>{{$t("enu.repUniver.dosent")}}</strong></td>
              <td colspan="8"  style="background-color:#CEFFC9"><strong>{{$t("enu.repUniver.SeniorTeacher")}}</strong></td>
              <td colspan="8"  style="background-color:#B0FFAD"><strong>{{$t("enu.repUniver.teacher")}}</strong></td> 
              <td colspan="8"  style="background-color:#d7d0d8"><strong>{{$t("enu.repUniver.allTeacherUniver")}}</strong></td>        
            </tr>
            <tr class="text-center-row text-size-1">
              <td colspan="2" rowspan="2" style="max-width:80px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.totalDepParticipat")}}</td>
              <td colspan="4" style="background-color:#CEFFC9">{{$t("enu.repUniver.participated")}}</td>
              <td colspan="2" rowspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noParticipated")}}</td>
              <td colspan="2" rowspan="2" style=" background-color:#B0FFAD">{{$t("enu.repUniver.totalDepParticipat")}}</td>
              <td colspan="4" style="background-color:#B0FFAD">{{$t("enu.repUniver.participated")}}</td>
              <td colspan="2" rowspan="2" style=" background-color:#B0FFAD">{{$t("enu.repUniver.noParticipated")}}</td>
              <td colspan="2" rowspan="2" style="background-color:#CEFFC9" >{{$t("enu.repUniver.totalDepParticipat")}}</td>
              <td colspan="4" style="background-color:#CEFFC9">{{$t("enu.repUniver.participated")}}</td>
              <td colspan="2" rowspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noParticipated")}}</td>
              <td colspan="2" rowspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.totalDepParticipat")}}</td>
              <td colspan="4" style="background-color:#B0FFAD">{{$t("enu.repUniver.participated")}}</td>
              <td colspan="2" rowspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.noParticipated")}}</td>         
              <td colspan="4" style="background-color:#d7d0d8">{{$t("enu.repUniver.participated")}}</td>
              <td colspan="2" rowspan="2" style="background-color:#d7d0d8">{{$t("enu.repUniver.noParticipated")}}</td>
            </tr>
            <tr class="text-center-row text-size-1">                       
              <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.reward")}}</td>
              <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noReward")}}</td>
              <td colspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.reward")}}</td>
              <td colspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.noReward")}}</td>   
              <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.reward")}}</td>
              <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noReward")}}</td>
              <td colspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.reward")}}</td>
              <td colspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.noReward")}}</td> 
              <td colspan="2" style="background-color:#d7d0d8">{{$t("enu.repUniver.reward")}}</td>
              <td colspan="2" style="background-color:#d7d0d8">{{$t("enu.repUniver.noReward")}}</td>                      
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
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD"> {{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD"> % </td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">%</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">%</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">%</td>                
              <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9"> % </td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">%</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD"> % </td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">%</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">%</td> 
              <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">%</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8"> % </td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">{{$t("enu.repUniver.participat")}}</td>
              <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">%</td>
                        
            </tr>

            <tbody v-for="(da,d) in departments" :key="d">

              <tr class="text-center-row text-size-2" >

                <td style="background-color:#E8FFE5">{{$i18n.locale()=='kz' ? da.departmentName:da.departmentNameRu}}</td>
                <td style="background-color:#E8FFE5">{{da.professor + da.asProfessor + da.seniorTeacher + da.teacher}}</td>
                <td style="background-color:#E8FFE5">{{da.relProfessor + da.relAsProfessor + da.relSeniorTeacher + da.relTeacher}}</td>
                <td style="background-color:#E8FFE5">{{Math.round((da.relProfessor + da.relAsProfessor + da.relSeniorTeacher + da.relTeacher)*100/(da.professor + da.asProfessor + da.seniorTeacher + da.teacher))}}%</td>    

                <!-- Professor -->                  
                <td style="background-color:#CEFFC9">{{da.professor}}</td>
                <td style="background-color:#CEFFC9">100%</td>
                <td style="background-color:#CEFFC9">{{da.rewProfessor}}</td>
                <td style="background-color:#CEFFC9">{{Math.round((da.rewProfessor)*100/(da.professor))}}%</td>
                <td style="background-color:#CEFFC9">{{da.relProfessor-da.rewProfessor}}</td>
                <td style="background-color:#CEFFC9">{{Math.round((da.relProfessor-da.rewProfessor)*100/da.professor)}}%</td>
                <td style="background-color:#CEFFC9">{{da.professor-da.relProfessor}}</td>
                <td style="background-color:#CEFFC9">{{Math.round((da.professor-da.relProfessor)*100/da.professor) ? Math.round((da.professor-da.relProfessor)*100/da.professor):0}}%</td>

                <!-- asProfessor -->
                <td style="background-color:#B0FFAD">{{da.asProfessor}}</td>
                <td style="background-color:#B0FFAD">100%</td>
                <td style="background-color:#B0FFAD">{{da.rewAsProfessor}}</td>
                <td style="background-color:#B0FFAD">{{Math.round(da.rewAsProfessor*100/da.asProfessor)}}%</td>
                <td style="background-color:#B0FFAD">{{da.relAsProfessor-da.rewAsProfessor}}</td>
                <td style="background-color:#B0FFAD">{{Math.round((da.relAsProfessor-da.rewAsProfessor)*100/(da.asProfessor))}}%</td>
                <td style="background-color:#B0FFAD">{{da.asProfessor-da.relAsProfessor}}</td>
                <td style="background-color:#B0FFAD">{{Math.round((da.asProfessor-da.relAsProfessor)*100/da.asProfessor)}}%</td>

                <!-- seniorTeacher -->
                <td style="background-color:#CEFFC9">{{da.seniorTeacher}}</td>
                <td style="background-color:#CEFFC9">100%</td>
                <td style="background-color:#CEFFC9">{{da.rewSeniorTeacher}}</td>
                <td style="background-color:#CEFFC9">{{Math.round(da.rewSeniorTeacher*100/da.seniorTeacher)}}%</td>
                <td style="background-color:#CEFFC9">{{da.relSeniorTeacher-da.rewSeniorTeacher}}</td>
                <td style="background-color:#CEFFC9">{{Math.round((da.seniorTeacher-da.relSeniorTeacher)*100/(da.seniorTeacher))}}%</td>
                <td style="background-color:#CEFFC9">{{da.seniorTeacher-da.relSeniorTeacher}}</td>
                <td style="background-color:#CEFFC9">{{Math.round((da.seniorTeacher-da.relSeniorTeacher)*100/da.seniorTeacher)}}%</td>

                <!-- teacher -->
                <td style="background-color:#B0FFAD">{{da.teacher}}</td>
                <td style="background-color:#B0FFAD">100%</td>
                <td style="background-color:#B0FFAD">{{da.rewTeacher}}</td>
                <td style="background-color:#B0FFAD">{{Math.round(da.rewTeacher*100/da.teacher)}}%</td>
                <td style="background-color:#B0FFAD">{{da.relTeacher-da.rewTeacher}}</td>
                <td style="background-color:#B0FFAD">{{Math.round((da.relTeacher-da.rewTeacher)*100/da.teacher) ? Math.round((da.relTeacher-da.rewTeacher)*100/da.teacher):0}}%</td>
                <td style="background-color:#B0FFAD">{{da.teacher-da.relTeacher}}</td>
                <td style="background-color:#B0FFAD">{{Math.round((da.teacher-da.relTeacher)*100/da.teacher)}}%</td>

                <!-- sum teachers -->
                <!-- <td style="background-color:#d7d0d8">{{da.relProfessor + da.relAsProfessor + da.relSeniorTeacher + da.relTeacher}}</td>
                <td style="background-color:#d7d0d8">100%</td> -->
                <td style="background-color:#d7d0d8">{{da.rewProfessor+da.rewAsProfessor+da.rewSeniorTeacher+da.rewTeacher}}</td>
                <td style="background-color:#d7d0d8">{{Math.round((da.rewProfessor+da.rewAsProfessor+da.rewSeniorTeacher+da.rewTeacher)*100/(da.relProfessor + da.relAsProfessor + da.relSeniorTeacher + da.relTeacher))}}%</td>
                <td style="background-color:#d7d0d8">{{(da.relProfessor-da.rewProfessor)+(da.relAsProfessor-da.rewAsProfessor)+(da.relSeniorTeacher-da.rewSeniorTeacher)+(da.relTeacher-da.rewTeacher)}}</td>
                <td style="background-color:#d7d0d8">{{Math.round(((da.relProfessor-da.rewProfessor)+(da.relAsProfessor-da.rewAsProfessor)+(da.relSeniorTeacher-da.rewSeniorTeacher)+(da.relTeacher-da.rewTeacher))*100/(da.relProfessor + da.relAsProfessor + da.relSeniorTeacher + da.relTeacher))}}%</td>
                <td style="background-color:#d7d0d8">{{(da.professor + da.asProfessor + da.seniorTeacher + da.teacher)-(da.relProfessor + da.relAsProfessor + da.relSeniorTeacher + da.relTeacher)}}</td>
                <td style="background-color:#d7d0d8">{{Math.round(((da.professor + da.asProfessor + da.seniorTeacher + da.teacher)-(da.relProfessor + da.relAsProfessor + da.relSeniorTeacher + da.relTeacher))*100/(da.relProfessor + da.relAsProfessor + da.relSeniorTeacher + da.relTeacher))}}%</td>
                
              </tr> 

            </tbody>          

            <tr class="text-center-row text-size-2" style="background-color:#ffe8b7" >
              <td><strong>{{$t("enu.repUniver.sum")}}</strong></td>
              <td>{{sumProfessor}}</td>
              <td>{{sumRelDecan=this.departments.reduce((total,department) =>total+department.relDecan,0)}}</td>
              <td>{{Math.round(sumRelDecan*100/sumDecan)}}%</td>
              <td>{{sumProfessor=this.departments.reduce((total,department) =>total+department.professor,0)}}</td>
              <td>100%</td>
              <td>{{sumRewProfessor=this.departments.reduce((total,department) =>total+department.rewProfessor,0)}}</td>
              <td>{{Math.round(sumRewProfessor*100/sumRelProfessor)}}%</td>
              <td>{{sumRelProfessor-sumRewProfessor}}</td>
              <td>{{Math.round((sumRelProfessor-sumRewProfessor)*100/sumRelProfessor)}}%</td>
              <td>{{sumProfessor-sumRelProfessor}}</td>
              <td>{{Math.round((sumProfessor-sumRelProfessor)*100/sumRelProfessor)}}%</td> 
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
          </table>
          <HeadCathReportTemplate :refreshRecordTable="refreshRecordTable"/> 
          <DecanReportTemplate :refreshRecordTable="refreshRecordTable"/> 
                         
        </b-row>
           <b-col>                                   
            <b-button class="float-right  mr-2 no-print" @click="printPage" variant="outline-success">{{$t('enu.teacherDocList.FillDocPrint')}}</b-button>
          </b-col>   
      </b-col>
              
    </b-col>     
    
  </b-row> 
  
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddDepartment from "@/components/enu/modal/AddDepartment";
import HeadCathReportTemplate from "@/components/enu/comps/HeadCathReportTemplate";
import DecanReportTemplate from "@/components/enu/comps/DecanReportTemplate";
import axios from 'axios';
import Vue from 'vue';
export default {

  name : "RefortUniversity",

  components:{
      AddDepartment,
      HeadCathReportTemplate,
      DecanReportTemplate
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

    detectSum(){
     

    }

  },
     
  mounted(){
      this.isBusy = true;
      axios.post(apiDomain + '/admin/enu/statictics/report',{},{headers:getHeader()})
      .then((response) => {
          this.isBusy=false;
          this.departments=response.data;
          // alert(JSON.stringify(response.data));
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

    .text-size-1{
     font-size: 13px
     }
    .text-size-2{
     font-size: 12px
     }
    
</style>