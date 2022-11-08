<template>    
    <b-row>
        <b-col lg="12">
            <b-col lg="1">                     
                    <br> <b-button  @click="toSuperviserDecanForReport" variant="btn btn-outline-info" class="mr-2 mr-2 no-print">{{$t('system.backbutton')}}</b-button> 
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
                            <td> Менее 65%  </td><td> 975 балл</td><td>Сыйақы берілмейді/нет вознаграждения</td>                                                 
                        </tr>                      
                        <tr>
                            <td>{{reportData.DECAN.fourhundred}}</td>                            
                            <td>65-85,0%</td><td>975-1275 балл</td><td>300 000 теңге</td>                            
                        </tr>                        
                        <tr>
                           <td>{{reportData.DECAN.sixhundred}}</td>                            
                             <td>85,1-95,0%</td><td>1276-1425 балл</td><td>500 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.DECAN.sevenhundred}}</td>                            
                            <td>95,1-97,0%</td><td>1426-1455 балл</td><td>700 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.DECAN.eighthundred}}</td>                            
                            <td>97,1-98,0%</td><td>1456-1470 балл</td><td>900 000 теңге</td>                            
                        </tr>
                         <tr>
                            <td>{{reportData.DECAN.ninehundred}}</td>                            
                            <td>98,1-99,0%</td><td>1471-1485 балл</td><td>1100 000 теңге</td>                            
                        </tr>
                         <tr>
                            <td>{{reportData.DECAN.million}}</td>                           
                            <td>90,1-100%</td><td>1486-11500 балл</td><td>1500 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.DECAN.zerotoninetynine ? reportData.DECAN.zerotoninetynine : 0)  +                                  
                                    Number(reportData.DECAN.fourhundred ? reportData.DECAN.fourhundred: 0) +                                
                                    Number(reportData.DECAN.sixhundred ? reportData.DECAN.sixhundred : 0) + 
                                    Number(reportData.DECAN.sevenhundred ? reportData.DECAN.sevenhundred : 0) + 
                                    Number(reportData.DECAN.eighthundred ? reportData.DECAN.eighthundred : 0) + 
                                    Number(reportData.DECAN.ninehundred ? reportData.DECAN.ninehundred : 0 )+ 
                                    Number(reportData.DECAN.million ? reportData.DECAN.million : 0)
                                }}
                            </td>
                            
                            <td></td>
                            <td></td>
                            <td>Ʃ=
                                
                                {{ 
                                    (
                                    Number(reportData.DECAN.zerotoninetynine ? reportData.DECAN.zerotoninetynine : 0) 
                                   
                                    ) * 0

                                    +

                                    (
                                    Number(reportData.DECAN.fourhundred ? reportData.DECAN.fourhundred: 0) 
                                    ) * 300000 
                                   
                                    +

                                    (
                                    Number(reportData.DECAN.sixhundred ? reportData.DECAN.sixhundred:0)  
                                    ) *500000
                                
                                    +
                                    
                                    (
                                    Number(reportData.DECAN.sevenhundred ? reportData.DECAN.sevenhundred : 0) 
                                    ) * 700000
                                                                   
                                    +
                                
                                    (
                                    Number(reportData.DECAN.eighthundred ? reportData.DECAN.eighthundred : 0)
                                    ) * 900000
                               
                                    +
                                
                                    (
                                    Number(reportData.DECAN.ninehundred ? reportData.DECAN.ninehundred : 0 )
                                    ) * 1100000 
                                                                
                                    +
                            
                                    (
                                    Number(reportData.DECAN.million ? reportData.DECAN.million : 0)
                                    ) * 1500000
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


            reportData:{}
            
        }
    },
    methods:{
        printPage(){
            // this.isBusy = true;
            // axios.post(apiDomain+'/admin/enu/expert/decrepcalc',{},{headers:getHeader()})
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
       

        toSuperviserDecanForReport(){
            this.$router.push({name:"SuperviserDecanForReport"});
        },

        refreshRecordTable(){
            this.$refs.deparmentTable.refresh();
            
        },
       

        refreshTable(){
            this.$refs.recordTable.refresh();
        },

        // recordProvider(ctx){
            
        //     return [];
        // },

        getReportData(){
            
            axios.post(apiDomain+'/admin/enu/expert/decrepcalc',{depId:this.departmentId},{headers:getHeader()})
            .then(response=>{
              this.reportData=response.data;  
                //console.log("reportData",this.reportData)             
            })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          })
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
