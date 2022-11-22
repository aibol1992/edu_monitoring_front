<template>  
    <b-row>   
        <!-- <b-col class="text-center text-info my-2">           
            <b-spinner class="align-middle"  style="width: 3rem; height: 3rem;" ></b-spinner>              
            <strong variant="info">Жүктелуде...</strong>              
        </b-col> -->
        <b-col lg="12">
            <b-col lg="1">                     
                <br> <b-button  @click="toSuperviserTecherForReport" variant="btn btn-outline-info" class="mr-2 no-print">{{$t('system.backbutton')}}</b-button> 
            </b-col>

            <h5 class="text-center text pl-2">{{$t('enu.refUniver.reportUniversity')}}</h5><br>
            <b-col lg="3">                    
                <select class="form-control w-100"
                    id="departmentId"
                    v-model="departmentId"  
                    @change="getReportData()"
                    :placeholder="$t('system.searchText')"
                    >
                    <option value=0>{{$t('enu.docDepartmentList.reportListDefault')}}</option>
                    <option v-for="(d,k) in departments" :key="k" :value="d.departmentId"> 
                    {{$i18n.locale()=='kz' ? d.departmentName : d.departmentNameRu}}    
                    </option>
                </select>                
            </b-col>
        </b-col>

        <b-col lg="12"> 
            <b-col lg="12" class="pt-2">
                <table  class=" table-bordered" >                    
                    <tr> 
                        <th class="align-middle text-center" colspan="4" >{{$t('enu.repUniver.dateTitle')}}</th>                          
                        <th class="align-middle text-center" rowspan="2" >{{$t('enu.repUniver.intervalPercent')}}</th>
                        <th class="align-middle text-center" rowspan="2" style="width:20%;">{{$t('enu.repUniver.sumCurrentPoint')}}</th>
                        <th class="align-middle text-center" rowspan="2">{{$t('enu.repUniver.sizeRewards')}}</th>
                    </tr>
                    <tr>
                        <th class="align-middle text-center"  style="width:10%;">{{$t('enu.repUniver.countProfessor')}}</th>
                        <th class="align-middle text-center"  style="width:10%;">{{$t('enu.repUniver.countAsProfessor')}}</th>
                        <th class="align-middle text-center"  style="width:10%;">{{$t('enu.repUniver.countSeniorTeacher')}}</th>
                        <th class="align-middle text-center"  style="width:10%;">{{$t('enu.repUniver.countTeacher')}}</th>                  
                    </tr>
                    <tbody>
                        
                        <tr>
                            <td>{{reportData.PROFESSOR.zerotoninetynine}}</td>
                            <td>{{reportData.ASPROFESSOR.zerotoninetynine}}</td>
                            <td>{{reportData.SENIORTEACHER.zerotoninetynine}}</td> 
                            <td>{{reportData.TEACHER.zerotoninetynine}}</td> 
                            <td> {{sum[0].persent}} %</td><td>{{sum[0].ball}} балл</td><td>{{sum[0].money}} тенге</td>                                                 
                        </tr>
                                           
                        <tr>
                            <td>{{reportData.PROFESSOR.twohundred}}</td>
                            <td>{{reportData.ASPROFESSOR.twohundred}}</td>
                            <td>{{reportData.SENIORTEACHER.twohundred}}</td> 
                            <td>{{reportData.TEACHER.twohundred}}</td>
                            <td> {{sum[1].persent}} %</td><td>{{sum[1].ball}} балл</td><td>{{sum[1].money}} тенге</td>                             
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.threhundred}}</td>
                            <td>{{reportData.ASPROFESSOR.threhundred}}</td>
                            <td>{{reportData.SENIORTEACHER.threhundred}}</td> 
                            <td>{{reportData.TEACHER.threhundred}}</td>                            
                            <td> {{sum[2].persent}} %</td><td>{{sum[2].ball}} балл</td><td>{{sum[2].money}} тенге</td>                              
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.fourhundred}}</td>
                            <td>{{reportData.ASPROFESSOR.fourhundred}}</td>
                            <td>{{reportData.SENIORTEACHER.fourhundred}}</td> 
                            <td>{{reportData.TEACHER.fourhundred}}</td> 
                            <td> {{sum[3].persent}} %</td><td>{{sum[3].ball}} балл</td><td>{{sum[3].money}} тенге</td>                             
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.fivehundred}}</td>
                            <td>{{reportData.ASPROFESSOR.fivehundred}}</td>
                            <td>{{reportData.SENIORTEACHER.fivehundred}}</td> 
                            <td>{{reportData.TEACHER.fivehundred}}</td> 
                            <td> {{sum[4].persent}} %</td><td>{{sum[4].ball}} балл</td><td>{{sum[4].money}} тенге</td>                             
                        </tr>                       
                        <tr>
                            <td>{{reportData.PROFESSOR.sevenhundred}}</td>
                            <td>{{reportData.ASPROFESSOR.sevenhundred}}</td>
                            <td>{{reportData.SENIORTEACHER.sevenhundred}}</td> 
                            <td>{{reportData.TEACHER.sevenhundred}}</td> 
                            <td> {{sum[5].persent}} %</td><td>{{sum[5].ball}} балл</td><td>{{sum[5].money}} тенге</td>                            
                        </tr>
                       
                        <tr>
                            <td>{{reportData.PROFESSOR.million}}</td>
                            <td>{{reportData.ASPROFESSOR.million}}</td>
                            <td>{{reportData.SENIORTEACHER.million}}</td> 
                            <td>{{reportData.TEACHER.million}}</td>  
                            <td> {{sum[6].persent}} %</td><td>{{sum[6].ball}} балл</td><td>{{sum[6].money}} тенге</td>                              
                        </tr>
                        <tr>
                            <td>
                                   Итого: 
                                {{
                                    Number(reportData.PROFESSOR.zerotoninetynine ? reportData.PROFESSOR.zerotoninetynine : 0)  +                                   
                                    Number(reportData.PROFESSOR.twohundred ? reportData.PROFESSOR.twohundred : 0 )+ 
                                    Number(reportData.PROFESSOR.threhundred ? reportData.PROFESSOR.threhundred : 0) + 
                                    Number(reportData.PROFESSOR.fourhundred ? reportData.PROFESSOR.fourhundred: 0) + 
                                    Number(reportData.PROFESSOR.fivehundred ? reportData.PROFESSOR.fivehundred :0) +                                   
                                    Number(reportData.PROFESSOR.sevenhundred ? reportData.PROFESSOR.sevenhundred : 0) +                                     
                                    Number(reportData.PROFESSOR.million ? reportData.PROFESSOR.million : 0)
                                }}
                            </td>
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.ASPROFESSOR.zerotoninetynine ? reportData.ASPROFESSOR.zerotoninetynine:0) +                                    
                                    Number(reportData.ASPROFESSOR.twohundred ? reportData.ASPROFESSOR.twohundred:0) +
                                    Number(reportData.ASPROFESSOR.threhundred ? reportData.ASPROFESSOR.threhundred:0)  + 
                                    Number(reportData.ASPROFESSOR.fourhundred ? reportData.ASPROFESSOR.fourhundred:0) + 
                                    Number(reportData.ASPROFESSOR.fivehundred ? reportData.ASPROFESSOR.fivehundred:0) + 
                                    Number(reportData.ASPROFESSOR.sevenhundred ? reportData.ASPROFESSOR.sevenhundred:0) +                                     
                                    Number(reportData.ASPROFESSOR.million ? reportData.ASPROFESSOR.million:0)
                                 }} 
                            </td>
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.SENIORTEACHER.zerotoninetynine ? reportData.SENIORTEACHER.zerotoninetynine:0) +                                    
                                    Number(reportData.SENIORTEACHER.twohundred ? reportData.SENIORTEACHER.twohundred:0) +
                                    Number(reportData.SENIORTEACHER.threhundred ? reportData.SENIORTEACHER.threhundred:0)  + 
                                    Number(reportData.SENIORTEACHER.fourhundred ? reportData.SENIORTEACHER.fourhundred:0) + 
                                    Number(reportData.SENIORTEACHER.fivehundred ? reportData.SENIORTEACHER.fivehundred:0) +                                   
                                    Number(reportData.SENIORTEACHER.sevenhundred ? reportData.SENIORTEACHER.sevenhundred:0) +                                  
                                    Number(reportData.SENIORTEACHER.million ? reportData.SENIORTEACHER.million:0)
                                 }} 
                            </td> 
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.TEACHER.zerotoninetynine ? reportData.TEACHER.zerotoninetynine:0) +                                   
                                    Number(reportData.TEACHER.twohundred ? reportData.TEACHER.twohundred:0) +
                                    Number(reportData.TEACHER.threhundred ? reportData.TEACHER.threhundred:0)  + 
                                    Number(reportData.TEACHER.fourhundred ? reportData.TEACHER.fourhundred:0) + 
                                    Number(reportData.TEACHER.fivehundred ? reportData.TEACHER.fivehundred:0) + 
                                    Number(reportData.TEACHER.sevenhundred ? reportData.TEACHER.sevenhundred:0) +                                     
                                    Number(reportData.TEACHER.million ? reportData.TEACHER.million:0)
                                 }} 
                            </td> 
                            <td></td>
                            <td></td>
                            <td>Ʃ=
                                
                                {{ 
                                    (
                                    Number(reportData.PROFESSOR.zerotoninetynine ? reportData.PROFESSOR.zerotoninetynine : 0)  +
                                    Number(reportData.ASPROFESSOR.zerotoninetynine ? reportData.ASPROFESSOR.zerotoninetynine:0) +
                                    Number(reportData.SENIORTEACHER.zerotoninetynine ? reportData.SENIORTEACHER.zerotoninetynine:0) +  
                                    Number(reportData.TEACHER.zerotoninetynine ? reportData.TEACHER.zerotoninetynine:0)
                                    ) * Number(sum[0].money)

                                     +                                   

                                    (
                                    Number(reportData.PROFESSOR.twohundred ? reportData.PROFESSOR.twohundred : 0 ) +
                                    Number(reportData.ASPROFESSOR.twohundred ? reportData.ASPROFESSOR.twohundred:0) + 
                                    Number(reportData.SENIORTEACHER.twohundred ? reportData.SENIORTEACHER.twohundred:0) +
                                    Number(reportData.TEACHER.twohundred ? reportData.TEACHER.twohundred:0) 
                                    ) * Number(sum[1].money)                           
                                
                                    +

                                    (
                                    Number(reportData.PROFESSOR.threhundred ? reportData.PROFESSOR.threhundred : 0) + 
                                    Number(reportData.ASPROFESSOR.threhundred ? reportData.ASPROFESSOR.threhundred:0)  +
                                    Number(reportData.SENIORTEACHER.threhundred ? reportData.SENIORTEACHER.threhundred:0)  +
                                    Number(reportData.TEACHER.threhundred ? reportData.TEACHER.threhundred:0)
                                    ) * Number(sum[2].money)

                                    +   
                                 
                                    (
                                    Number(reportData.PROFESSOR.fourhundred ? reportData.PROFESSOR.fourhundred: 0) + 
                                    Number(reportData.ASPROFESSOR.fourhundred ? reportData.ASPROFESSOR.fourhundred:0) + 
                                    Number(reportData.SENIORTEACHER.fourhundred ? reportData.SENIORTEACHER.fourhundred:0) + 
                                    Number(reportData.TEACHER.fourhundred ? reportData.TEACHER.fourhundred:0)
                                    ) * Number(sum[3].money)

                                    +

                                    (
                                    Number(reportData.PROFESSOR.fivehundred ? reportData.PROFESSOR.fivehundred :0) + 
                                    Number(reportData.ASPROFESSOR.fivehundred ? reportData.ASPROFESSOR.fivehundred:0) +
                                    Number(reportData.SENIORTEACHER.fivehundred ? reportData.SENIORTEACHER.fivehundred:0) + 
                                    Number(reportData.TEACHER.fivehundred ? reportData.TEACHER.fivehundred:0)
                                    ) * Number(sum[4].money)

                                    +
                                                                      
                                    (
                                    Number(reportData.PROFESSOR.sevenhundred ? reportData.PROFESSOR.sevenhundred : 0) + 
                                    Number(reportData.ASPROFESSOR.sevenhundred ? reportData.ASPROFESSOR.sevenhundred:0) + 
                                    Number(reportData.SENIORTEACHER.sevenhundred ? reportData.SENIORTEACHER.sevenhundred:0) + 
                                    Number(reportData.TEACHER.sevenhundred ? reportData.TEACHER.sevenhundred:0)
                                    ) * Number(sum[5].money)
                                                                   
                                    +
                                                               
                                    (
                                    Number(reportData.PROFESSOR.million ? reportData.PROFESSOR.million : 0)+
                                    Number(reportData.ASPROFESSOR.million ? reportData.ASPROFESSOR.million:0)+
                                    Number(reportData.SENIORTEACHER.million ? reportData.SENIORTEACHER.million:0)+
                                    Number(reportData.TEACHER.million ? reportData.TEACHER.million:0)
                                    ) * Number(sum[6].money)
                                }}                            
                                
                            </td>                            
                        </tr>                        
                    </tbody>                                                           
                </table> 
                
                <!-- <b-col lg="12">                   
                    <b-button class="float-right  mr-2 no-print" @click="printPage" variant="outline-success">
                        <b-icon icon="printer" scale="2"></b-icon>
                       
                    </b-button>
                </b-col>  -->
                <br>
                <RefortUniversityTeacherNotDegree/>
                <br>
                <RefortUniversityMilitoryHaveDegree/>
                <br>                     
                <RefortUniversityMilitoryNotDegree/>
               
            </b-col>  
            
        </b-col>  
    </b-row>
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import RefortUniversityTeacherNotDegree from "@/components/enu/comps/RefortUniversityTeacherNotDegree";
import RefortUniversityMilitoryHaveDegree from "@/components/enu/comps/RefortUniversityMilitoryHaveDegree";
import RefortUniversityMilitoryNotDegree from "@/components/enu/comps/RefortUniversityMilitoryNotDegree";
import axios from 'axios';
export default {
    name : "RefortUniversity",
    components:{
        RefortUniversityTeacherNotDegree,
        RefortUniversityMilitoryHaveDegree,
        RefortUniversityMilitoryNotDegree
    },
    
    data(){
        return{
            
            fields: [
             
                {
                    key: 'countProfessor',
                    label: 'enu.repUniver.countProfessor',
                },
                 {
                    key: 'countAsProfessor',
                    label: 'enu.repUniver.countAsProfessor',
                },
                 {
                    key: 'countSeniorTeacher',
                    label: 'enu.repUniver.countSeniorTeacher',
                },
                 {
                    key: 'countTeacher',
                    label: 'enu.repUniver.countTeacher',
                },               
                {
                    key: 'intervalPercent',
                    label: 'enu.repUniver.intervalPercent',
                },
                {
                    key: 'sumCurrentPoint',
                    label: 'enu.repUniver.sumCurrentPoint',
                },
                {
                    key: 'sizeRewards',
                    label: 'enu.repUniver.sizeRewards',
                },
                
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage: 1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
            departments:[],  
            departmentId:0,
            cathedraId:0,
            roleId:0,
            blockId:0,
            reportData:{},
            sum:[]
            
        }
    },
    methods:{
        printPage(){
            // this.isBusy = true;
            // axios.post(apiDomain+'/admin/enu/report/teacherlistForRep',{},{headers:getHeader()})
            // .then((response) => {
            //     this.isBusy=false;
            //     // this.$htmlToPaper("printPage");
            // })
            // .catch(error => {
            //     this.isBusy = false
            //     alert(error.message);
            //     return [];
            // });
            window.print();
            
        },

        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
            .then(response=>{            
              if(refType==15){
                  this.departments=response.data;
                //    alert(JSON.stringify(response.data));
              }
              if(refType==4){
                  this.sum=response.data;
                //    alert(JSON.stringify(response.data));
              }
                       
          })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }) 
        },
       
        toSuperviserTecherForReport(){
            this.$router.push({name:"SuperviserTecherForReport"});
        }, 

        getReportData(){            
            axios.post(apiDomain+'/admin/enu/expert/repcalc',{depId:this.departmentId},{headers:getHeader()})
            .then(response=>{
              this.reportData=response.data;  
            //   console.log("reportData",this.reportData)             
            })
          .catch(() => {
            //   console.log(error.message)
              alert("server kate");
          })
        },      
    },

    created(){          
        this.getRefs(15);
        this.getRefs(4);
        this.getReportData();
         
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
    
</style>