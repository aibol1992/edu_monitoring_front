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
                            <td> {{sum[0].persent}} %</td><td>{{sum[0].ball}} балл</td><td>{{sum[0].money}} тенге</td>                                                
                        </tr>                      
                        <tr>
                            <td>{{reportData.DECAN.fourhundred}}</td>                            
                            <td> {{sum[1].persent}} %</td><td>{{sum[1].ball}} балл</td><td>{{sum[1].money}} тенге</td>                           
                        </tr>                        
                        <tr>
                           <td>{{reportData.DECAN.sixhundred}}</td>                            
                           <td> {{sum[2].persent}} %</td><td>{{sum[2].ball}} балл</td><td>{{sum[2].money}} тенге</td>                         
                        </tr>
                        <tr>
                            <td>{{reportData.DECAN.sevenhundred}}</td>                            
                            <td> {{sum[3].persent}} %</td><td>{{sum[3].ball}} балл</td><td>{{sum[3].money}} тенге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.DECAN.eighthundred}}</td>                            
                            <td> {{sum[4].persent}} %</td><td>{{sum[4].ball}} балл</td><td>{{sum[4].money}} тенге</td>                            
                        </tr>
                         <tr>
                            <td>{{reportData.DECAN.ninehundred}}</td>                            
                            <td> {{sum[5].persent}} %</td><td>{{sum[5].ball}} балл</td><td>{{sum[5].money}} тенге</td>                           
                        </tr>
                         <tr>
                            <td>{{reportData.DECAN.million}}</td>                           
                            <td> {{sum[6].persent}} %</td><td>{{sum[6].ball}} балл</td><td>{{sum[6].money}} тенге</td>                         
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
                                   
                                    ) * Number(sum[0].money)

                                    +

                                    (
                                    Number(reportData.DECAN.fourhundred ? reportData.DECAN.fourhundred: 0) 
                                    ) * Number(sum[1].money)
                                   
                                    +

                                    (
                                    Number(reportData.DECAN.sixhundred ? reportData.DECAN.sixhundred:0)  
                                    ) *Number(sum[2].money)
                                
                                    +
                                    
                                    (
                                    Number(reportData.DECAN.sevenhundred ? reportData.DECAN.sevenhundred : 0) 
                                    ) * Number(sum[3].money)
                                                                   
                                    +
                                
                                    (
                                    Number(reportData.DECAN.eighthundred ? reportData.DECAN.eighthundred : 0)
                                    ) * Number(sum[4].money)
                               
                                    +
                                
                                    (
                                    Number(reportData.DECAN.ninehundred ? reportData.DECAN.ninehundred : 0 )
                                    ) * Number(sum[5].money)
                                                                
                                    +
                            
                                    (
                                    Number(reportData.DECAN.million ? reportData.DECAN.million : 0)
                                    ) * Number(sum[6].money)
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
            reportData:{},
            sum:[]
            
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
        this.getRefs(8);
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
