<template>    
    <b-row>
        <b-col lg="12">
            <b-col lg="1">                     
                    <br> <b-button  @click="toSuperviserHeadCathedraForReport" variant="btn btn-outline-info" class="mr-2 no-print">{{$t('system.backbutton')}}</b-button> 
            </b-col> 
            <h5 class="text-center text-info pl-2">{{$t('enu.refUniver.reportCathedra')}}</h5><br>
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
                        <th class="align-middle text-center" rowspan="2" style="width:25%;">{{$t('enu.repUniver.countCathedra')}}</th>                          
                        <th class="align-middle text-center" rowspan="2" >{{$t('enu.repUniver.intervalPercent')}}</th>
                        <th class="align-middle text-center" rowspan="2" style="width:20%;">{{$t('enu.repUniver.sumCurrentPoint')}}</th>
                        <th class="align-middle text-center" rowspan="2">{{$t('enu.repUniver.sizeRewards')}}</th>
                    </tr>
                   
                    <tbody>
                        <tr>
                            <td>{{reportData.HEADCATHEDRA.zerotoninetynine}}</td>                            
                            <td> Менее 10%  </td><td> 105 балл</td><td>Сыйақы берілмейді/нет вознаграждения</td>                                                 
                        </tr>
                         <tr>
                            <td>{{reportData.HEADCATHEDRA.twohundred}}</td>                            
                             <td>10,0-19,9%</td><td>106-211 балл</td><td>200 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.HEADCATHEDRA.threehundred}}</td>                                                 
                            <td>20,0-29,9%</td><td>212-317 балл</td><td>300 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.HEADCATHEDRA.fourhundred}}</td>                            
                            <td>30,0-39,9%</td><td>318-423 балл</td><td>400 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.HEADCATHEDRA.fivehundred}}</td>                            
                            <td>40,0-49,9%</td><td>424-529 балл</td><td>500 000 теңге</td>                            
                        </tr>
                        <tr>
                           <td>{{reportData.HEADCATHEDRA.sixhundred}}</td>                            
                             <td>50,0-59,9%</td><td>530-535 балл</td><td>600 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.HEADCATHEDRA.sevenhundred}}</td>                            
                            <td>60,0-69,9%</td><td>636-741 балл</td><td>700 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.HEADCATHEDRA.eighthundred}}</td>                            
                            <td>70,0-79,9%</td><td>742-847 балл</td><td>800 000 теңге</td>                            
                        </tr>
                         <tr>
                            <td>{{reportData.HEADCATHEDRA.ninehundred}}</td>                            
                            <td>80,0-89,9%</td><td>848-953 балл</td><td>900 000 теңге</td>                            
                        </tr>
                         <tr>
                            <td>{{reportData.HEADCATHEDRA.million}}</td>                           
                            <td>90,0-100%</td><td>954-1060 балл</td><td>1000 000 теңге</td>                            
                        </tr>
                        <tr>
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.HEADCATHEDRA.zerotoninetynine ? reportData.HEADCATHEDRA.zerotoninetynine : 0)  +                                   
                                    Number(reportData.HEADCATHEDRA.twohundred ? reportData.HEADCATHEDRA.twohundred : 0) +                                    
                                    Number(reportData.HEADCATHEDRA.threehundred ? reportData.HEADCATHEDRA.threehundred : 0) + 
                                    Number(reportData.HEADCATHEDRA.fourhundred ? reportData.HEADCATHEDRA.fourhundred: 0) + 
                                    Number(reportData.HEADCATHEDRA.fivehundred ? reportData.HEADCATHEDRA.fivehundred :0) + 
                                    Number(reportData.HEADCATHEDRA.sixhundred ? reportData.HEADCATHEDRA.sixhundred : 0) + 
                                    Number(reportData.HEADCATHEDRA.sevenhundred ? reportData.HEADCATHEDRA.sevenhundred : 0) + 
                                    Number(reportData.HEADCATHEDRA.eighthundred ? reportData.HEADCATHEDRA.eighthundred : 0) + 
                                    Number(reportData.HEADCATHEDRA.ninehundred ? reportData.HEADCATHEDRA.ninehundred : 0 )+ 
                                    Number(reportData.HEADCATHEDRA.million ? reportData.HEADCATHEDRA.million : 0)
                                }}
                            </td>
                            
                            <td></td>
                            <td></td>
                            <td>Ʃ=
                                
                                {{ 
                                    (
                                    Number(reportData.HEADCATHEDRA.zerotoninetynine ? reportData.HEADCATHEDRA.zerotoninetynine : 0) 
                                   
                                    ) * 0

                                     +

                                  
                                    (
                                    Number(reportData.HEADCATHEDRA.twohundred ? reportData.HEADCATHEDRA.twohundred : 0) 
                                    ) * 200000

                                    +

                                    (
                                    Number(reportData.HEADCATHEDRA.threehundred ? reportData.HEADCATHEDRA.threehundred : 0 ) 
                                    ) * 300000                                   
                                
                                    +

                                                                    
                                    (
                                    Number(reportData.HEADCATHEDRA.fourhundred ? reportData.HEADCATHEDRA.fourhundred: 0) 
                                    ) * 400000 

                                    +

                                    (
                                    Number(reportData.HEADCATHEDRA.fivehundred ? reportData.HEADCATHEDRA.fivehundred :0) 
                                    ) * 500000

                                    +

                                    (
                                    Number(reportData.HEADCATHEDRA.sixhundred ? reportData.HEADCATHEDRA.sixhundred:0)  
                                    ) *600000
                                
                                    +
                                    
                                    (
                                    Number(reportData.HEADCATHEDRA.sevenhundred ? reportData.HEADCATHEDRA.sevenhundred : 0) 
                                    ) * 700000
                                                                   
                                    +
                                
                                    (
                                    Number(reportData.HEADCATHEDRA.eighthundred ? reportData.HEADCATHEDRA.eighthundred : 0)
                                    ) * 800000
                               
                                    +
                                
                                    (
                                    Number(reportData.HEADCATHEDRA.ninehundred ? reportData.HEADCATHEDRA.ninehundred : 0 )
                                    ) * 900000 
                                
                                
                                    +
                            
                                    (
                                    Number(reportData.HEADCATHEDRA.million ? reportData.HEADCATHEDRA.million : 0)
                                    ) * 1000000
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
        
       

        toSuperviserHeadCathedraForReport(){
            this.$router.push({name:"SuperviserHeadCathedraForReport"});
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
            
            axios.post(apiDomain+'/admin/enu/expert/headrepcalc',{depId:this.departmentId},{headers:getHeader()})
            .then(response=>{
              this.reportData=response.data;  
              console.log("reportData",this.reportData)             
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