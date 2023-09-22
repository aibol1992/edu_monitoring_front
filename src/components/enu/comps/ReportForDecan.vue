<template>    
    <b-row>
        <b-col lg="12">
            <b-col lg="1">                     
                    <br> <b-button  @click="toSuperviserDecanForReport" variant="btn btn-outline-info" class="mr-2 mt-2 no-print">{{$t('system.backbutton')}}</b-button> 
            </b-col> 
            <h5 class="text-center text-info pl-2">{{$t('enu.refUniver.reportDecan')}}</h5><br>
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

            <div v-if="isDataLoaded==false">
                <div class="text-center text-info my-2">
                    <b-spinner class="align-middle"></b-spinner>
                    <strong>Жүктелуде...</strong>
                </div>
            </div>
            <div v-else>

                <b-col lg="12" class="pt-2">
                
                    <table class="table table-bordered"               
                        id="printPage"                    
                    >
                        <tr> 
                            <th class="align-middle text-center" rowspan="2" style="width:25%;">{{$t('enu.repUniver.countDecan')}}</th>                          
                            <th class="align-middle text-center" rowspan="2" >{{$t('enu.repUniver.intervalPercent')}}</th>
                            <th class="align-middle text-center" rowspan="2" style="width:20%;">{{$t('enu.repUniver.sumCurrentPoint')}}</th>
                            <th class="align-middle text-center" rowspan="2">{{$t('enu.repUniver.sizeRewards')}}</th>
                        </tr>
                    
                        <tbody>
                            <tr>
                                <td>{{reportData.DECAN.zerotoninetynine}}</td>                            
                                <td> 0-9 %</td><td> 0 балл</td><td> 0 тенге</td>                                                
                            </tr> 
                            <tr>
                                <td>{{reportData.DECAN.threehundred}}</td>                            
                                <td> 10-19 %</td><td>150-299 балл</td><td>300 000 тенге</td>                           
                            </tr>                         
                            <tr>
                                <td>{{reportData.DECAN.fourhundred}}</td>                            
                                <td> 20-24 %</td><td>300-374 балл</td><td>400 000 тенге</td>                           
                            </tr> 
                            <tr>
                                <td>{{reportData.DECAN.fivehundred}}</td>                            
                                <td> 25-29 %</td><td>375-449 балл</td><td>500 000 тенге</td>                           
                            </tr> 
                            <tr>
                                <td>{{reportData.DECAN.fivehundredfifty}}</td>                            
                                <td> 30-35 %</td><td>450-539 балл</td><td>550 000 тенге</td>                           
                            </tr>                         
                            <tr>
                            <td>{{reportData.DECAN.sixhundred}}</td>                            
                            <td> 36-39 %</td><td>540-599 балл</td><td>600 000 тенге</td>                         
                            </tr>
                            <tr>
                                <td>{{reportData.DECAN.sevenhundred}}</td>                            
                                <td> 40-45 %</td><td>600-689 балл</td><td>700 000 тенге</td>                            
                            </tr>
                            <tr>
                                <td>{{reportData.DECAN.eighthundred}}</td>                            
                                <td> 46-55 %</td><td>690-839 балл</td><td>800 000 тенге</td>                            
                            </tr>
                            <tr>
                                <td>{{reportData.DECAN.ninehundred}}</td>                            
                                <td> 56-60 %</td><td>840-914 балл</td><td>900 000 тенге</td>                           
                            </tr>
                            <tr>
                                <td>{{reportData.DECAN.millionOnehundred}}</td>                           
                                <td> 61-72 %</td><td>915-1094 балл</td><td>1 100 000 тенге</td>                         
                            </tr>
                            <tr>
                                <td>{{reportData.DECAN.millionTwohundred}}</td>                           
                                <td> 73-83 %</td><td>1095-1259 балл</td><td>1 200 000 тенге</td>                         
                            </tr>
                            <tr>
                                <td>{{reportData.DECAN.millionThreehundred}}</td>                           
                                <td> 84-94 %</td><td>1260-1424 балл</td><td>1 300 000 тенге</td>                         
                            </tr>
                            <tr>
                                <td>{{reportData.DECAN.millionFivehundred}}</td>                           
                                <td> 95-100 %</td><td>1425-1500 балл</td><td>1 500 000 тенге</td>                         
                            </tr>
                            <tr>
                                <td>
                                    Итого: 
                                    {{
                                        Number(reportData.DECAN.zerotoninetynine ? reportData.DECAN.zerotoninetynine : 0)  +   
                                        Number(reportData.DECAN.threehundred ? reportData.DECAN.threehundred : 0)  +                                 
                                        Number(reportData.DECAN.fourhundred ? reportData.DECAN.fourhundred: 0) + 
                                        Number(reportData.DECAN.fivehundred ? reportData.DECAN.fivehundred: 0) + 
                                        Number(reportData.DECAN.fivehundredfifty ? reportData.DECAN.fivehundredfifty: 0) +                                        
                                        Number(reportData.DECAN.sixhundred ? reportData.DECAN.sixhundred : 0) + 
                                        Number(reportData.DECAN.sevenhundred ? reportData.DECAN.sevenhundred : 0) + 
                                        Number(reportData.DECAN.eighthundred ? reportData.DECAN.eighthundred : 0) + 
                                        Number(reportData.DECAN.ninehundred ? reportData.DECAN.ninehundred : 0 )+ 
                                        Number(reportData.DECAN.millionOnehundred ? reportData.DECAN.millionOnehundred : 0)+
                                        Number(reportData.DECAN.millionTwohundred ? reportData.DECAN.millionTwohundred : 0)+
                                        Number(reportData.DECAN.millionThreehundred ? reportData.DECAN.millionThreehundred : 0)+
                                        Number(reportData.DECAN.millionFivehundred ? reportData.DECAN.millionFivehundred : 0)
                                
                                    }}
                                </td>
                                
                                <td></td>
                                <td></td>
                                <td>Ʃ=
                                    
                                    {{ 
                                        (
                                        Number(reportData.DECAN.zerotoninetynine ? reportData.DECAN.zerotoninetynine : 0) 
                                    
                                        ) 

                                        +
                                        (
                                        Number(reportData.DECAN.threehundred ? reportData.DECAN.threehundred : 0) 
                                    
                                        ) * 300000

                                        +

                                        (
                                        Number(reportData.DECAN.fourhundred ? reportData.DECAN.fourhundred: 0) 
                                        ) * 400000
                                    
                                        +
                                        (
                                        Number(reportData.DECAN.fivehundred ? reportData.DECAN.fivehundred: 0) 
                                        ) * 500000
                                    
                                        +
                                        (
                                        Number(reportData.DECAN.fivehundredfifty ? reportData.DECAN.fivehundredfifty: 0) 
                                        ) * 550000
                                    
                                        +                                    

                                        (
                                        Number(reportData.DECAN.sixhundred ? reportData.DECAN.sixhundred:0)  
                                        ) * 600000
                                    
                                        +
                                        
                                        (
                                        Number(reportData.DECAN.sevenhundred ? reportData.DECAN.sevenhundred : 0) 
                                        ) * 700000
                                                                    
                                        +
                                    
                                        (
                                        Number(reportData.DECAN.eighthundred ? reportData.DECAN.eighthundred : 0)
                                        ) * 800000
                                
                                        +
                                    
                                        (
                                        Number(reportData.DECAN.ninehundred ? reportData.DECAN.ninehundred : 0 )
                                        ) * 900000
                                                                    
                                        +
                                
                                        (
                                        Number(reportData.DECAN.millionOnehundred ? reportData.DECAN.millionOnehundred : 0)
                                        ) * 1100000
                                        +
                                
                                        (
                                        Number(reportData.DECAN.millionTwohundred ? reportData.DECAN.millionTwohundred : 0)
                                        ) * 1200000
                                        +
                                
                                        (
                                        Number(reportData.DECAN.millionThreehundred ? reportData.DECAN.millionThreehundred : 0)
                                        ) * 1300000
                                        +
                                
                                        (
                                        Number(reportData.DECAN.millionFivehundred ? reportData.DECAN.millionFivehundred : 0)
                                        ) * 1100000
                                    }}

                                </td>                            
                            </tr>
                        </tbody>
                    </table>
                    <b-col lg="12">                   
                        <b-button class="float-right  mr-2 no-print" @click="printPage" variant="outline-success">
                            <b-icon icon="printer" scale="2"></b-icon>
                            <!-- {{$t('enu.teacherDocList.FillDocPrint')}} -->
                        </b-button>
                    </b-col>
                
                </b-col> 
            </div>         
        </b-col>
        
          
    </b-row>
    
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
export default {
    name : "RefortUniversity",
    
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
            sum:[],
            isDataLoaded: false,
            
        }
    },
    methods:{
        printPage(){           
            window.print();            
        },
       
        toSuperviserDecanForReport(){
            this.$router.push({name:"SuperviserDecanForReport"});
        },

        refreshRecordTable(){
            this.$refs.deparmentTable.refresh();            
        },       

        refreshTable(){
            this.$refs.recordTable.refresh();
        },


        getReportData(){
            
            axios.post(apiDomain+'/admin/enu/expert/decrepcalc',{depId:this.departmentId},{headers:getHeader()})
            .then(response=>{
              this.reportData=response.data;  
              this.isDataLoaded=true;
                //console.log("reportData",this.reportData)             
            })
          .catch(() => {
              //console.log(error.message)             
          })
        },
         
        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
            .then(response=>{
            
              if(refType==15){
                  this.departments=response.data;
                //    alert(JSON.stringify(response.data));
              }
              if(refType==8){
                  this.sum=response.data;
                //    alert(JSON.stringify(response.data));
              }
             
                           
          })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }) 
        },
      
    },
    created(){    
        this.getRefs(15);
        //this.getRefs(8);
        this.getReportData();
    },
    
    
    
}

</script>
<style scoped>
    
    @media print
    {    
        .no-print, .no-print *
        {
            display: none !important;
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
