<template> 
  
    <b-row>   
        <b-col class="text-center text-info my-2" v-if="countProfessor==null">           
            <b-spinner class="align-middle"  style="width: 3rem; height: 3rem;" ></b-spinner>              
            <strong variant="info">Жүктелуде...</strong>              
        </b-col> 

        <b-col lg="12">
            <b-col lg="1">                     
                <br> <b-button  @click="toAllShowPage" variant="btn btn-outline-info" class="mr-2 no-print">{{$t('system.backbutton')}}</b-button> 
            </b-col>

            <h5 class="text-center text-info pl-2">{{$t('enu.refUniver.reportUniversity')}}</h5><br>
            <b-col lg="3">                    
                <select class="form-control-sw w-100"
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
                            <td> Менее 10%  </td><td> 99 балл</td><td>Сыйақы берілмейді/нет вознаграждения</td>                                                 
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.onehundred}}</td>
                            <td>{{reportData.ASPROFESSOR.onehundred}}</td>
                            <td>{{reportData.SENIORTEACHER.onehundred}}</td> 
                            <td>{{reportData.TEACHER.onehundred}}</td>                             
                            <td>10,0-15,0%</td><td>100-150 балл</td><td>100 000 теңге</td>                            
                        </tr>
                        
                         <tr>
                            <td>{{reportData.PROFESSOR.onehundredfifty}}</td>
                            <td>{{reportData.ASPROFESSOR.onehundredfifty}}</td>
                            <td>{{reportData.SENIORTEACHER.onehundredfifty}}</td> 
                            <td>{{reportData.TEACHER.onehundredfifty}}</td>
                             <td>15,1-20,0%</td><td>151-200 балл</td><td>150 000 теңге</td>                            
                        </tr>
                     
                         <tr>
                            <td>{{reportData.PROFESSOR.twohundred}}</td>
                            <td>{{reportData.ASPROFESSOR.twohundred}}</td>
                            <td>{{reportData.SENIORTEACHER.twohundred}}</td> 
                            <td>{{reportData.TEACHER.twohundred}}</td>
                             <td>20,1-25,0%</td><td>201-250 балл</td><td>200 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.twohundredfifty}}</td>
                            <td>{{reportData.ASPROFESSOR.twohundredfifty}}</td>
                            <td>{{reportData.SENIORTEACHER.twohundredfifty}}</td> 
                            <td>{{reportData.TEACHER.twohundredfifty}}</td>                            
                            <td>25,1-29,9%</td><td>251-299 балл</td><td>250 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.fourhundred}}</td>
                            <td>{{reportData.ASPROFESSOR.fourhundred}}</td>
                            <td>{{reportData.SENIORTEACHER.fourhundred}}</td> 
                            <td>{{reportData.TEACHER.fourhundred}}</td> 
                            <td>30,0-39,9%</td><td>300-399 балл</td><td>400 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.fivehundred}}</td>
                            <td>{{reportData.ASPROFESSOR.fivehundred}}</td>
                            <td>{{reportData.SENIORTEACHER.fivehundred}}</td> 
                            <td>{{reportData.TEACHER.fivehundred}}</td> 
                            <td>40,0-49,9%</td><td>400-499 балл</td><td>500 000 теңге</td>                            
                        </tr>
                        <tr>
                           <td>{{reportData.PROFESSOR.sixhundred}}</td>
                            <td>{{reportData.ASPROFESSOR.sixhundred}}</td>
                            <td>{{reportData.SENIORTEACHER.sixhundred}}</td> 
                            <td>{{reportData.TEACHER.sixhundred}}</td> 
                             <td>50,0-59,9%</td><td>500-599 балл</td><td>600 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.sevenhundred}}</td>
                            <td>{{reportData.ASPROFESSOR.sevenhundred}}</td>
                            <td>{{reportData.SENIORTEACHER.sevenhundred}}</td> 
                            <td>{{reportData.TEACHER.sevenhundred}}</td> 
                            <td>60,0-69,9%</td><td>600-699 балл</td><td>700 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.eighthundred}}</td>
                            <td>{{reportData.ASPROFESSOR.eighthundred}}</td>
                            <td>{{reportData.SENIORTEACHER.eighthundred}}</td> 
                            <td>{{reportData.TEACHER.eighthundred}}</td>  
                            <td>70,0-79,9%</td><td>700-799 балл</td><td>800 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.ninehundred}}</td>
                            <td>{{reportData.ASPROFESSOR.ninehundred}}</td>
                            <td>{{reportData.SENIORTEACHER.ninehundred}}</td> 
                            <td>{{reportData.TEACHER.ninehundred}}</td>  
                            <td>80,0-89,9%</td><td>800-899 балл</td><td>900 000 теңге</td>                            
                        </tr>
                         <tr>
                            <td>{{reportData.PROFESSOR.million}}</td>
                            <td>{{reportData.ASPROFESSOR.million}}</td>
                            <td>{{reportData.SENIORTEACHER.million}}</td> 
                            <td>{{reportData.TEACHER.million}}</td>  
                            <td>90,0-100%</td><td>900-1000 балл</td><td>1000 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>
                                   Итого: 
                                {{
                                    Number(reportData.PROFESSOR.zerotoninetynine ? reportData.PROFESSOR.zerotoninetynine : 0)  + 
                                    Number(reportData.PROFESSOR.onehundred ? reportData.PROFESSOR.onehundred :0 )+ 
                                    Number(reportData.PROFESSOR.onehundredfifty ? reportData.PROFESSOR.onehundredfifty : 0) + 
                                    Number(reportData.PROFESSOR.twohundred ? reportData.PROFESSOR.twohundred : 0 )+ 
                                    Number(reportData.PROFESSOR.twohundredfifty ? reportData.PROFESSOR.twohundredfifty : 0) + 
                                    Number(reportData.PROFESSOR.fourhundred ? reportData.PROFESSOR.fourhundred: 0) + 
                                    Number(reportData.PROFESSOR.fivehundred ? reportData.PROFESSOR.fivehundred :0) + 
                                    Number(reportData.PROFESSOR.sixhundred ? reportData.PROFESSOR.sixhundred : 0) + 
                                    Number(reportData.PROFESSOR.sevenhundred ? reportData.PROFESSOR.sevenhundred : 0) + 
                                    Number(reportData.PROFESSOR.eighthundred ? reportData.PROFESSOR.eighthundred : 0) + 
                                    Number(reportData.PROFESSOR.ninehundred ? reportData.PROFESSOR.ninehundred : 0 )+ 
                                    Number(reportData.PROFESSOR.million ? reportData.PROFESSOR.million : 0)
                                }}
                            </td>
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.ASPROFESSOR.zerotoninetynine ? reportData.ASPROFESSOR.zerotoninetynine:0) + 
                                    Number(reportData.ASPROFESSOR.onehundred ? reportData.ASPROFESSOR.onehundred:0) + 
                                    Number(reportData.ASPROFESSOR.onehundredfifty ? reportData.ASPROFESSOR.onehundredfifty:0) + 
                                    Number(reportData.ASPROFESSOR.twohundred ? reportData.ASPROFESSOR.twohundred:0) +
                                    Number(reportData.ASPROFESSOR.twohundredfifty ? reportData.ASPROFESSOR.twohundredfifty:0)  + 
                                    Number(reportData.ASPROFESSOR.fourhundred ? reportData.ASPROFESSOR.fourhundred:0) + 
                                    Number(reportData.ASPROFESSOR.fivehundred ? reportData.ASPROFESSOR.fivehundred:0) + 
                                    Number(reportData.ASPROFESSOR.sixhundred ? reportData.ASPROFESSOR.sixhundred:0)  + 
                                    Number(reportData.ASPROFESSOR.sevenhundred ? reportData.ASPROFESSOR.sevenhundred:0) + 
                                    Number(reportData.ASPROFESSOR.eighthundred ? reportData.ASPROFESSOR.eighthundred:0) +  
                                    Number(reportData.ASPROFESSOR.ninehundred ? reportData.ASPROFESSOR.ninehundred:0) + 
                                    Number(reportData.ASPROFESSOR.million ? reportData.ASPROFESSOR.million:0)
                                 }} 
                            </td>
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.SENIORTEACHER.zerotoninetynine ? reportData.SENIORTEACHER.zerotoninetynine:0) + 
                                    Number(reportData.SENIORTEACHER.onehundred ? reportData.SENIORTEACHER.onehundred:0) + 
                                    Number(reportData.SENIORTEACHER.onehundredfifty ? reportData.SENIORTEACHER.onehundredfifty:0) + 
                                    Number(reportData.SENIORTEACHER.twohundred ? reportData.SENIORTEACHER.twohundred:0) +
                                    Number(reportData.SENIORTEACHER.twohundredfifty ? reportData.SENIORTEACHER.twohundredfifty:0)  + 
                                    Number(reportData.SENIORTEACHER.fourhundred ? reportData.SENIORTEACHER.fourhundred:0) + 
                                    Number(reportData.SENIORTEACHER.fivehundred ? reportData.SENIORTEACHER.fivehundred:0) + 
                                    Number(reportData.SENIORTEACHER.sixhundred ? reportData.SENIORTEACHER.sixhundred:0)  + 
                                    Number(reportData.SENIORTEACHER.sevenhundred ? reportData.SENIORTEACHER.sevenhundred:0) + 
                                    Number(reportData.SENIORTEACHER.eighthundred ? reportData.SENIORTEACHER.eighthundred:0) +  
                                    Number(reportData.SENIORTEACHER.ninehundred ? reportData.SENIORTEACHER.ninehundred:0) + 
                                    Number(reportData.SENIORTEACHER.million ? reportData.SENIORTEACHER.million:0)
                                 }} 
                            </td> 
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.TEACHER.zerotoninetynine ? reportData.TEACHER.zerotoninetynine:0) + 
                                    Number(reportData.TEACHER.onehundred ? reportData.TEACHER.onehundred:0) + 
                                    Number(reportData.TEACHER.onehundredfifty ? reportData.TEACHER.onehundredfifty:0) + 
                                    Number(reportData.TEACHER.twohundred ? reportData.TEACHER.twohundred:0) +
                                    Number(reportData.TEACHER.twohundredfifty ? reportData.TEACHER.twohundredfifty:0)  + 
                                    Number(reportData.TEACHER.fourhundred ? reportData.TEACHER.fourhundred:0) + 
                                    Number(reportData.TEACHER.fivehundred ? reportData.TEACHER.fivehundred:0) + 
                                    Number(reportData.TEACHER.sixhundred ? reportData.TEACHER.sixhundred:0)  + 
                                    Number(reportData.TEACHER.sevenhundred ? reportData.TEACHER.sevenhundred:0) + 
                                    Number(reportData.TEACHER.eighthundred ? reportData.TEACHER.eighthundred:0) +  
                                    Number(reportData.TEACHER.ninehundred ? reportData.TEACHER.ninehundred:0) + 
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
                                    ) * 0

                                     +

                                    (
                                    Number(reportData.PROFESSOR.onehundred ? reportData.PROFESSOR.onehundred :0 ) +
                                    Number(reportData.ASPROFESSOR.onehundred ? reportData.ASPROFESSOR.onehundred:0) +
                                    Number(reportData.SENIORTEACHER.onehundred ? reportData.SENIORTEACHER.onehundred:0) + 
                                    Number(reportData.TEACHER.onehundred ? reportData.TEACHER.onehundred:0) 
                                    ) * 100000

                                    +

                                    (
                                    Number(reportData.PROFESSOR.onehundredfifty ? reportData.PROFESSOR.onehundredfifty : 0) + 
                                    Number(reportData.ASPROFESSOR.onehundredfifty ? reportData.ASPROFESSOR.onehundredfifty:0) + 
                                    Number(reportData.SENIORTEACHER.onehundredfifty ? reportData.SENIORTEACHER.onehundredfifty:0) + 
                                    Number(reportData.TEACHER.onehundredfifty ? reportData.TEACHER.onehundredfifty:0)
                                    ) * 150000

                                    +

                                    (
                                    Number(reportData.PROFESSOR.twohundred ? reportData.PROFESSOR.twohundred : 0 ) +
                                    Number(reportData.ASPROFESSOR.twohundred ? reportData.ASPROFESSOR.twohundred:0) + 
                                    Number(reportData.SENIORTEACHER.twohundred ? reportData.SENIORTEACHER.twohundred:0) +
                                    Number(reportData.TEACHER.twohundred ? reportData.TEACHER.twohundred:0) 
                                    ) * 200000                                   
                                
                                    +

                                    (
                                    Number(reportData.PROFESSOR.twohundredfifty ? reportData.PROFESSOR.twohundredfifty : 0) + 
                                    Number(reportData.ASPROFESSOR.twohundredfifty ? reportData.ASPROFESSOR.twohundredfifty:0)  +
                                    Number(reportData.SENIORTEACHER.twohundredfifty ? reportData.SENIORTEACHER.twohundredfifty:0)  +
                                    Number(reportData.TEACHER.twohundredfifty ? reportData.TEACHER.twohundredfifty:0)
                                    ) * 250000

                                    +   
                                 
                                    (
                                    Number(reportData.PROFESSOR.fourhundred ? reportData.PROFESSOR.fourhundred: 0) + 
                                    Number(reportData.ASPROFESSOR.fourhundred ? reportData.ASPROFESSOR.fourhundred:0) + 
                                    Number(reportData.SENIORTEACHER.fourhundred ? reportData.SENIORTEACHER.fourhundred:0) + 
                                    Number(reportData.TEACHER.fourhundred ? reportData.TEACHER.fourhundred:0)
                                    ) * 400000 

                                    +

                                    (
                                    Number(reportData.PROFESSOR.fivehundred ? reportData.PROFESSOR.fivehundred :0) + 
                                    Number(reportData.ASPROFESSOR.fivehundred ? reportData.ASPROFESSOR.fivehundred:0) +
                                    Number(reportData.SENIORTEACHER.fivehundred ? reportData.SENIORTEACHER.fivehundred:0) + 
                                    Number(reportData.TEACHER.fivehundred ? reportData.TEACHER.fivehundred:0)
                                    ) * 500000

                                    +

                                    (
                                    Number(reportData.PROFESSOR.sixhundred ? reportData.PROFESSOR.sixhundred:0)  + 
                                    Number(reportData.ASPROFESSOR.sixhundred ? reportData.ASPROFESSOR.sixhundred:0)  + 
                                    Number(reportData.SENIORTEACHER.sixhundred ? reportData.SENIORTEACHER.sixhundred:0)  +
                                    Number(reportData.TEACHER.sixhundred ? reportData.TEACHER.sixhundred:0)
                                    ) *600000
                                
                                    +
                                    
                                    (
                                    Number(reportData.PROFESSOR.sevenhundred ? reportData.PROFESSOR.sevenhundred : 0) + 
                                    Number(reportData.ASPROFESSOR.sevenhundred ? reportData.ASPROFESSOR.sevenhundred:0) + 
                                    Number(reportData.SENIORTEACHER.sevenhundred ? reportData.SENIORTEACHER.sevenhundred:0) + 
                                    Number(reportData.TEACHER.sevenhundred ? reportData.TEACHER.sevenhundred:0)
                                    ) * 700000
                                                                   
                                    +
                                
                                    (
                                    Number(reportData.PROFESSOR.eighthundred ? reportData.PROFESSOR.eighthundred : 0) + 
                                    Number(reportData.ASPROFESSOR.eighthundred ? reportData.ASPROFESSOR.eighthundred:0) +
                                    Number(reportData.SENIORTEACHER.eighthundred ? reportData.SENIORTEACHER.eighthundred:0) +
                                    Number(reportData.TEACHER.eighthundred ? reportData.TEACHER.eighthundred:0) 
                                    ) * 800000
                               
                                    +
                                
                                    (
                                    Number(reportData.PROFESSOR.ninehundred ? reportData.PROFESSOR.ninehundred : 0 )+ 
                                    Number(reportData.ASPROFESSOR.ninehundred ? reportData.ASPROFESSOR.ninehundred:0) + 
                                    Number(reportData.SENIORTEACHER.ninehundred ? reportData.SENIORTEACHER.ninehundred:0) + 
                                    Number(reportData.TEACHER.ninehundred ? reportData.TEACHER.ninehundred:0)
                                    ) * 900000 
                                
                                
                                    +
                            
                                    (
                                    Number(reportData.PROFESSOR.million ? reportData.PROFESSOR.million : 0)+
                                    Number(reportData.ASPROFESSOR.million ? reportData.ASPROFESSOR.million:0)+
                                    Number(reportData.SENIORTEACHER.million ? reportData.SENIORTEACHER.million:0)+
                                    Number(reportData.TEACHER.million ? reportData.TEACHER.million:0)
                                    ) * 1000000
                                }}
                            
                                
                            </td>                            
                        </tr>
                        
                    </tbody>
                                                           
                </table>
                       

                <b-col lg="12">                   
                    <b-button class="float-right  mr-2 no-print" @click="printPage" variant="outline-success">{{$t('enu.teacherDocList.FillDocPrint')}}</b-button>
                </b-col>        
               
            </b-col>          
        </b-col>
        
          
    </b-row>
    
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddDepartment from "@/components/enu/modal/AddDepartment";
import {EventBus} from '@/EventBus.js';
import axios from 'axios';
import Vue from 'vue';
export default {
    name : "RefortUniversity",

    components:{
        AddDepartment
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


            reportData:{}
            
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
                       
          })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }) 
        },
       
        toAllShowPage(){
            this.$router.push({name:"AllShowPage"});
        },

        refreshRecordTable(){
            this.$refs.deparmentTable.refresh();
            
        },
       

        refreshTable(){
            this.$refs.recordTable.refresh();
        },

        recordProvider(ctx){
            
            return [];
        },

        getReportData(){            
            axios.post(apiDomain+'/admin/enu/expert/repcalc',{depId:this.departmentId},{headers:getHeader()})
            .then(response=>{
              this.reportData=response.data;  
              console.log("reportData",this.reportData)             
            })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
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
    
</style>