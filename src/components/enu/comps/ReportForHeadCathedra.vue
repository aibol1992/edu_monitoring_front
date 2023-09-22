<template>    
    <b-row>
        <b-col lg="12" class="pt-2">
            <b-col lg="1">                     
                <br> <b-button  @click="toSuperviserHeadCathedraForReport" variant="btn btn-outline-info" size="sm" class="mr-2 no-print">{{$t('system.backbutton')}}</b-button> 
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
            <div>
                <div v-if="isDataLoaded==false">
                    <div class="text-center text-info my-2">
                        <b-spinner class="align-middle"></b-spinner>
                        <strong>Жүктелуде...</strong>
                    </div>
                </div>
                <div v-else>
                    <b-row>
                        <b-col lg="12" class="pt-2">
                
                            <table class="table table-bordered" id="printPage">
                                <tr> 
                                    <th class="align-middle text-center" rowspan="2" style="width:25%;">{{$t('enu.repUniver.countCathedra')}}</th>                          
                                    <th class="align-middle text-center" rowspan="2" >{{$t('enu.repUniver.intervalPercent')}}</th>
                                    <th class="align-middle text-center" rowspan="2" style="width:20%;">{{$t('enu.repUniver.sumCurrentPoint')}}</th>
                                    <th class="align-middle text-center" rowspan="2">{{$t('enu.repUniver.sizeRewards')}}</th>
                                </tr>
                                
                                <tbody>
                                    <tr>
                                        <td>{{reportData.HEADCATHEDRA.zerotoninetynine}}</td>                            
                                        <td> 0-9 %</td><td> 0 балл</td><td> 0 тенге</td>                                                
                                    </tr> 
                                    <tr>
                                        <td>{{reportData.HEADCATHEDRA.twohundred}}</td>                            
                                        <td> 10-18 %</td><td>150-284 балл</td><td>200 000 тенге</td>                           
                                    </tr> 
                                    <tr>
                                        <td>{{reportData.HEADCATHEDRA.twohundredfifty}}</td>                            
                                        <td> 19-25 %</td><td>285-389 балл</td><td>250 000 тенге</td>                           
                                    </tr>                          
                                    <tr>
                                        <td>{{reportData.HEADCATHEDRA.fourhundred}}</td>                            
                                        <td> 26-30 %</td><td>390-464 балл</td><td>400 000 тенге</td>                           
                                    </tr> 
                                                            
                                    <tr>
                                        <td>{{reportData.HEADCATHEDRA.sixhundred}}</td>                            
                                        <td> 31-40 %</td><td>465-614 балл</td><td>600 000 тенге</td>                         
                                    </tr>
                                    <tr>
                                        <td>{{reportData.HEADCATHEDRA.sevenhundred}}</td>                            
                                        <td> 41-60 %</td><td>615-914 балл</td><td>700 000 тенге</td>                            
                                    </tr>
                                    <tr>
                                        <td>{{reportData.HEADCATHEDRA.eighthundred}}</td>                            
                                        <td> 61-79 %</td><td>915-1199 балл</td><td>800 000 тенге</td>                            
                                    </tr>
                                        <tr>
                                        <td>{{reportData.HEADCATHEDRA.ninehundred}}</td>                            
                                        <td> 80-89 %</td><td>1200-1349 балл</td><td>900 000 тенге</td>                           
                                    </tr>
                                    
                                    <tr>
                                        <td>{{reportData.HEADCATHEDRA.millionTwohundred}}</td>                           
                                        <td> 90-94 %</td><td>1350-1424 балл</td><td>1 200 000 тенге</td>                         
                                    </tr>
                                    <tr>
                                        <td>{{reportData.HEADCATHEDRA.millionThreehundred}}</td>                           
                                        <td> 95-100 %</td><td>1425-1500 балл</td><td>1 300 000 тенге</td>                         
                                    </tr>
                                    
                                    <tr>
                                        <td>
                                            Итого: 
                                            {{
                                                Number(reportData.HEADCATHEDRA.zerotoninetynine ? reportData.HEADCATHEDRA.zerotoninetynine : 0)  +   
                                                Number(reportData.HEADCATHEDRA.twohundred ? reportData.HEADCATHEDRA.twohundred : 0)  + 
                                                Number(reportData.HEADCATHEDRA.twohundredfifty ? reportData.HEADCATHEDRA.twohundredfifty : 0)  +                                 
                                                Number(reportData.HEADCATHEDRA.fourhundred ? reportData.HEADCATHEDRA.fourhundred: 0) +                                                                        
                                                Number(reportData.HEADCATHEDRA.sixhundred ? reportData.HEADCATHEDRA.sixhundred : 0) + 
                                                Number(reportData.HEADCATHEDRA.sevenhundred ? reportData.HEADCATHEDRA.sevenhundred : 0) + 
                                                Number(reportData.HEADCATHEDRA.eighthundred ? reportData.HEADCATHEDRA.eighthundred : 0) + 
                                                Number(reportData.HEADCATHEDRA.ninehundred ? reportData.HEADCATHEDRA.ninehundred : 0 )+ 
                                                Number(reportData.HEADCATHEDRA.millionTwohundred ? reportData.HEADCATHEDRA.millionTwohundred : 0)+
                                                Number(reportData.HEADCATHEDRA.millionThreehundred ? reportData.HEADCATHEDRA.millionThreehundred : 0)
                                                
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
                                                Number(reportData.HEADCATHEDRA.twohundredfifty ? reportData.HEADCATHEDRA.twohundredfifty : 0) 
                                                
                                                ) * 250000

                                                +

                                                (
                                                Number(reportData.HEADCATHEDRA.fourhundred ? reportData.HEADCATHEDRA.fourhundred: 0) 
                                                ) * 400000
                                                                                    
                                                +                                    

                                                (
                                                Number(reportData.HEADCATHEDRA.sixhundred ? reportData.HEADCATHEDRA.sixhundred:0)  
                                                ) * 600000
                                            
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
                                                Number(reportData.HEADCATHEDRA.millionTwohundred ? reportData.HEADCATHEDRA.millionTwohundred : 0)
                                                ) * 1200000
                                                +
                                        
                                                (
                                                Number(reportData.HEADCATHEDRA.millionThreehundred ? reportData.HEADCATHEDRA.millionThreehundred : 0)
                                                ) * 1300000
                                                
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
                        <!-- <b-col lg="6">
                            <ReportChart/> 
                        </b-col>  -->
                        
                    </b-row>
                </div>
            </div>
                    
        </b-col>
       
    </b-row>
    
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';

export default {
    name : "RefortUniversity",
    components:{    
        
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
            isDataLoaded: false,
            reportData:{},
            sum:[]
            
        }
    },
    methods:{
        printPage(){           
            window.print();            
        },
        
        toSuperviserHeadCathedraForReport(){
            this.$router.push({name:"SuperviserHeadCathedraForReport"});
        },
       
        getReportData(){            
            axios.post(apiDomain+'/admin/enu/expert/headrepcalc',{depId:this.departmentId},{headers:getHeader()})
            .then(response=>{
              this.reportData=response.data;
              this.isDataLoaded = true;  
             //console.log("reportData",this.reportData)             
            })
          .catch((error) => {
              //console.log(error.message)
              alert("Қате :",error.message);
          })
        },
         
        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
            .then(response=>{
            
                if(refType==15){
                    this.departments=response.data;
                    //alert(JSON.stringify(response.data));
                }
                if(refType==9){
                    this.sum=response.data;
                    //alert(JSON.stringify(response.data));
                }
                           
            })
            .catch((error) => {
                //console.log(error.message)
                alert("Қате :",error.message);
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