<template>
  <b-row>  
    <b-col lg="12" class="pt-2"> 
      <b-row>               
        <b-col>
          <b-row>
            <b-col lg="1"> 
              <h5 class="text-center" >{{$t('enu.blockForm.academicYear')}}</h5 >         
            </b-col>
            <b-col lg="11">
              <h3 class="text-center" >{{$t("enu.repUniver.title")}}</h3>  
            </b-col> 
          </b-row>        
        </b-col>        
      </b-row> 
      <b-col >
        
        <b-row>          
          <b-col lg="2" sm="auto"  >         
            <select  class="form-control" v-model="yearId" @change="getReportData()" >          
              <option v-for="(y,k) in years" :key="k" :value="y.yearId">{{y.yearVal}}</option>  
            </select>
          </b-col>          
          <br><br>
        </b-row>
        
        <b-row>

          <b-col>      
            <table class="table-bordered">

              <!-- HEADER title-row -->
              <th colspan="64" class="text-center" >{{$t("enu.report.titleTable")}}</th>
              <tr class="text-center-row"  style="left; font-size: 13px">
                <td rowspan="4"  style="max-width:60px; word-wrap:break-word;background-color:#E8FFE5">{{$t('enu.repUniver.departament')}}</td>
                <td rowspan="3"  colspan="2" style="max-width:80px; word-wrap:break-word; background-color:#E8FFE5">{{$t('enu.repUniver.registerSum')}}</td>
                <td colspan="2"  rowspan="3" style="max-width:80px; word-wrap:break-word; background-color:#d7d0d8">{{$t("enu.repUniver.totalAis")}}</td>
                <td colspan="6"  style="background-color:#d7d0d8"><strong>{{$t("enu.repUniver.allTeacherUniver")}}</strong></td>
                <td colspan="8"  style="background-color:#CEFFC9"><strong>{{$t("enu.repUniver.professor")}}</strong></td>
                <td colspan="8"  style="background-color:#B0FFAD"><strong>{{$t("enu.repUniver.dosent")}}</strong></td>
                <td colspan="8"  style="background-color:#CEFFC9"><strong>{{$t("enu.repUniver.SeniorTeacher")}}</strong></td>
                <td colspan="8"  style="background-color:#B0FFAD"><strong>{{$t("enu.repUniver.teacher")}}</strong></td>                         
              </tr>

              <!-- HEADER particip-noParticip -->
              <tr class="text-center-row text-size-1">              
                <td colspan="4" style="background-color:#d7d0d8">{{$t("enu.repUniver.participated")}}</td>
                <td colspan="2" rowspan="2" style="background-color:#d7d0d8">{{$t("enu.repUniver.noParticipated")}}</td>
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
              </tr>

              <!-- HEADER reward-noReward -->
              <tr class="text-center-row text-size-1"> 
                <td colspan="2" style="background-color:#d7d0d8">{{$t("enu.repUniver.reward")}}</td>
                <td colspan="2" style="background-color:#d7d0d8">{{$t("enu.repUniver.noReward")}}</td>                        
                <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.reward")}}</td>
                <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noReward")}}</td>
                <td colspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.reward")}}</td>
                <td colspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.noReward")}}</td>   
                <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.reward")}}</td>
                <td colspan="2" style="background-color:#CEFFC9">{{$t("enu.repUniver.noReward")}}</td>
                <td colspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.reward")}}</td>
                <td colspan="2" style="background-color:#B0FFAD">{{$t("enu.repUniver.noReward")}}</td>                                 
              </tr>

              <!-- HEADER Count-Persent -->
              <tr class="text-center-row text-size-1 ">
                <td style="max-width:20px; word-wrap:break-word; background-color:#E8FFE5">{{$t("enu.repUniver.participat")}}</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#E8FFE5">%</td>
                <td style=" background-color:#d7d0d8">{{$t("enu.repUniver.participat")}}</td>              
                <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8"> % </td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">{{$t("enu.repUniver.participat")}}</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">%</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">{{$t("enu.repUniver.participat")}}</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8"> % </td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">{{$t("enu.repUniver.participat")}}</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#d7d0d8">%</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">{{$t("enu.repUniver.participat")}}</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#CEFFC9">%</td>
                <td style="max-width:20px; word-wrap:break-word; background-color:#B0FFAD">{{$t("enu.repUniver.participat")}}</td>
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
              </tr>
            

              <tbody v-for="(da,d) in departments" :key="d">

                <tr class="text-center-row text-size-2" >

                  <td style="background-color:#E8FFE5">{{$i18n.locale()=='kz' ? da.departmentName:da.departmentNameRu}}</td>
                  <td style="background-color:#E8FFE5">{{da.teacherCount}}</td>
                  <td style="background-color:#E8FFE5">%</td>
                  <td style="background-color:#d7d0d8">{{da.relTeacherCount}}</td>
                  <td style="background-color:#d7d0d8">{{rounded(da.countRelPersent)}}%</td>    
                
                  <!-- sum teachers -->               
                  <td style="background-color:#d7d0d8">{{da.rewTeacherCount}}</td>
                  <td style="background-color:#d7d0d8">{{rounded(da.countRewPersent)}}%</td>
                  <td style="background-color:#d7d0d8">{{da.noRewTeachersCount>0 ? da.noRewTeachersCount:0 }}</td>
                  <td style="background-color:#d7d0d8">{{rounded((da.noRewTeachersCount>0 ? da.noRewTeachersCount:0)*100/da.teacherCount)}}%</td>
                  <td style="background-color:#d7d0d8">{{da.noParticipantCount}}</td>
                  <td style="background-color:#d7d0d8">{{rounded(da.noParticipantCount*100/da.teacherCount)}}%</td>
                  
                  <!-- Professor -->                  
                  <td style="background-color:#CEFFC9">{{da.professor}}</td>
                  <td style="background-color:#CEFFC9">%</td>
                  <td style="background-color:#CEFFC9">{{da.rewProfessor}}</td>
                  <td style="background-color:#CEFFC9">{{rounded(da.rewProfessor*100/da.professor)}}%</td>
                  <td style="background-color:#CEFFC9">{{da.noRewProfessor}}</td>
                  <td style="background-color:#CEFFC9">{{rounded(da.noRewProfessor*100/da.professor)}}%</td>
                  <td style="background-color:#CEFFC9">{{da.professor-da.relProfessor}}</td>
                  <td style="background-color:#CEFFC9">{{rounded((da.professor-da.relProfessor)*100/da.professor) ? rounded((da.professor-da.relProfessor)*100/da.professor):0}}%</td>

                  <!-- asProfessor -->
                  <td style="background-color:#B0FFAD">{{da.asProfessor}}</td>
                  <td style="background-color:#B0FFAD">100%</td>
                  <td style="background-color:#B0FFAD">{{da.rewAsProfessor}}</td>
                  <td style="background-color:#B0FFAD">{{rounded(da.rewAsProfessor*100/da.asProfessor)}}%</td>
                  <td style="background-color:#B0FFAD">{{da.noRewAsProfessor}}</td>
                  <td style="background-color:#B0FFAD">{{rounded((da.noRewAsProfessor)*100/(da.asProfessor))}}%</td>
                  <td style="background-color:#B0FFAD">{{da.asProfessor-da.relAsProfessor}}</td>
                  <td style="background-color:#B0FFAD">{{rounded((da.asProfessor-da.relAsProfessor)*100/da.asProfessor)}}%</td>

                  <!-- seniorTeacher -->
                  <td style="background-color:#CEFFC9">{{da.seniorTeacher}}</td>
                  <td style="background-color:#CEFFC9">100%</td>
                  <td style="background-color:#CEFFC9">{{da.rewSeniorTeacher}}</td>
                  <td style="background-color:#CEFFC9">{{rounded(da.rewSeniorTeacher*100/da.seniorTeacher)}}%</td>
                  <td style="background-color:#CEFFC9">{{da.noRewSeniorTeacher}}</td>
                  <td style="background-color:#CEFFC9">{{rounded((da.noRewSeniorTeacher)*100/(da.seniorTeacher))}}%</td>
                  <td style="background-color:#CEFFC9">{{da.seniorTeacher-da.relSeniorTeacher}}</td>
                  <td style="background-color:#CEFFC9">{{rounded((da.seniorTeacher-da.relSeniorTeacher)*100/da.seniorTeacher)}}%</td>

                  <!-- teacher -->
                  <td style="background-color:#B0FFAD">{{da.teacher}}</td>
                  <td style="background-color:#B0FFAD">100%</td>
                  <td style="background-color:#B0FFAD">{{da.rewTeacher}}</td>
                  <td style="background-color:#B0FFAD">{{rounded(da.rewTeacher*100/da.teacher)}}%</td>
                  <td style="background-color:#B0FFAD">{{da.noRewTeacher}}</td>
                  <td style="background-color:#B0FFAD">{{rounded((da.noRewTeacher)*100/da.teacher) ? rounded((da.relTeacher-da.rewTeacher)*100/da.teacher):0}}%</td>
                  <td style="background-color:#B0FFAD">{{da.teacher-da.relTeacher}}</td>
                  <td style="background-color:#B0FFAD">{{rounded((da.teacher-da.relTeacher)*100/da.teacher)}}%</td>                  
                  
                </tr> 

              </tbody>          

              <tr class="text-center-row text-size-2" style="background-color:#ffe8b7" >
                <td><strong>{{$t("enu.repUniver.sum")}}</strong></td>

                <!-- sumAllTeacher -->
                <td>
                  {{sumAllTeacher=                
                    (sumProfessor=this.departments.reduce((total,department) =>total+department.professor,0))
                    +
                    (sumAsProfessor=this.departments.reduce((total,department) =>total+department.asProfessor,0))
                    +
                    (sumSeniorTeacher=this.departments.reduce((total,department) =>total+department.seniorTeacher,0))
                    +
                    (sumTeacher=this.departments.reduce((total,department) =>total+department.teacher,0))
                  }}</td>
                <td>100%</td>
                <td>
                  {{sumAllRelTeacher=                
                    (sumRelProfessor=this.departments.reduce((total,department) =>total+department.relProfessor,0))
                    +
                    (sumRelAsProfessor=this.departments.reduce((total,department) =>total+department.relAsProfessor,0))
                    +
                    (sumRelSeniorTeacher=this.departments.reduce((total,department) =>total+department.relSeniorTeacher,0))
                    +
                    (sumRelTeacher=this.departments.reduce((total,department) =>total+department.relTeacher,0))
                  }}                
                </td>
                <td>{{rounded(sumAllRelTeacher*100/sumAllTeacher)}}%</td>              
                <td>
                  {{ sumAllRewTeacher=                  
                    (sumRewProfessor=this.departments.reduce((total,department) =>total+department.rewProfessor,0))
                    +
                    (sumRewAsProfessor=this.departments.reduce((total,department) =>total+department.rewAsProfessor,0))
                    +
                    (sumRewSeniorTeacher=this.departments.reduce((total,department) =>total+department.rewSeniorTeacher,0))
                    +
                    (sumRewTeacher=this.departments.reduce((total,department) =>total+department.rewTeacher,0))

                  }}
                </td>
                <td>{{rounded(sumAllRewTeacher*100/sumAllTeacher)}}%</td>
                <td>{{sumAllRelTeacher-sumAllRewTeacher}}</td>
                <td>{{rounded((sumAllRelTeacher-sumAllRewTeacher)*100/sumAllTeacher)}}%</td>
                <td>{{sumAllTeacher-sumAllRelTeacher}}</td>
                <td>{{rounded((sumAllTeacher-sumAllRelTeacher)*100/sumAllTeacher)}}%</td>
                
                  <!-- Professor --> 
                <td>{{sumProfessor}}</td>
                <td>100%</td>
                <td>{{sumRewProfessor}}</td>
                <td>{{rounded(sumRewProfessor*100/sumProfessor)}}%</td>
                <td>{{sumRelProfessor-sumRewProfessor}}</td>
                <td>{{rounded((sumRelProfessor-sumRewProfessor)*100/sumProfessor)}}%</td>
                <td>{{sumProfessor-sumRelProfessor}}</td>
                <td>{{rounded((sumProfessor-sumRelProfessor)*100/sumProfessor)}}%</td> 
                    <!-- Dosent --> 
                <td>{{sumAsProfessor}}</td>
                <td>100%</td>
                <td>{{sumRewAsProfessor}}</td>
                <td>{{rounded(sumRewAsProfessor*100/sumAsProfessor)}}%</td>
                <td>{{sumRelAsProfessor-sumRewAsProfessor}}</td>
                <td>{{rounded((sumRelAsProfessor-sumRewAsProfessor)*100/sumAsProfessor)}}%</td>
                <td>{{sumAsProfessor-sumRelAsProfessor}}</td>
                <td>{{rounded((sumAsProfessor-sumRelAsProfessor)*100/sumAsProfessor)}}%</td>              
                    <!-- SeniorTeacher --> 
                <td>{{sumSeniorTeacher}}</td>
                <td>100%</td>
                <td>{{sumRewSeniorTeacher}}</td>
                <td>{{rounded(sumRewSeniorTeacher*100/sumSeniorTeacher)}}%</td>
                <td>{{sumRelSeniorTeacher-sumRewSeniorTeacher}}</td>
                <td>{{rounded((sumRelSeniorTeacher-sumRewSeniorTeacher)*100/sumSeniorTeacher)}}%</td>
                <td>{{sumSeniorTeacher-sumRelSeniorTeacher}}</td>
                <td>{{rounded((sumSeniorTeacher-sumRelSeniorTeacher)*100/sumSeniorTeacher)}}%</td>
                <!-- Teacher --> 
                <td>{{sumTeacher}}</td>
                <td>100%</td>
                <td>{{sumRewTeacher}}</td>
                <td>{{rounded(sumRewTeacher*100/sumTeacher)}}%</td>
                <td>{{sumRelTeacher-sumRewTeacher}}</td>
                <td>{{rounded((sumRelTeacher-sumRewTeacher)*100/sumTeacher)}}%</td>
                <td>{{sumTeacher-sumRelTeacher}}</td>
                <td>{{rounded((sumTeacher-sumRelTeacher)*100/sumTeacher)}}%</td>
                          
              </tr> 
              
            </table>
           
            <br>
            <div class="text-center text-success my-2" v-if="departments==0">           
              <b-spinner class="align-middle"  style="width: 3rem; height: 3rem;" ></b-spinner>              
              <strong variant="primary">Жүктелуде...</strong>              
            </div>
          </b-col>
          <HeadCathReportTemplate/> 
          <DecanReportTemplate/> 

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
import HeadCathReportTemplate from "@/components/enu/comps/HeadCathReportTemplate";
import DecanReportTemplate from "@/components/enu/comps/DecanReportTemplate";
import axios from 'axios';
import {EventBus} from '@/EventBus.js';

export default {
  name : "RefortUniversity",

  components:{      
      HeadCathReportTemplate,
      DecanReportTemplate
  },
  
  data(){
    return{
      departments:[],
      years:[],        
      yearId:1,

    }
  },
  methods:{

    printPage(){
      window.print();            
    },

    getRefs(refType){          
      axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})          
      .then(response=>{              
        if(refType==22){
          this.years=response.data;              
          //   alert(JSON.stringify(response.data));
        }             
      })
      .catch(() => {
        // console.log(error.message)
        alert("kate");
      })
    },

    getReportData(){                 
      axios.post(apiDomain+'/admin/enu/statictics/repData',{yearId:this.yearId},{headers:getHeader()})
      .then(response=>{       
        this.departments=response.data;          
        EventBus.$emit('changeYear',this.yearId);                
      })
      .catch(() => {
          // console.log(error.message)
          alert("server kate");
      })
    },     

    rounded(number){
      return Math.round(parseFloat(number) * 100) / 100;
    }

  },

  created(){
    this.getRefs(22);
    this.getRefs(23);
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

    .text-size-1{
     font-size: 13px
     }
    .text-size-2{
     font-size: 12px
     }
    
</style>