<template>  
    <b-row>   
        <!-- <b-col class="text-center text-info my-2">           
            <b-spinner class="align-middle"  style="width: 3rem; height: 3rem;" ></b-spinner>              
            <strong variant="info">Жүктелуде...</strong>              
        </b-col> -->
        <b-col lg="12" class="pt-2">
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
        <div v-if="isDataLoaded==false" class="text-center text-info my-2">
            <div >
                <b-spinner class="align-middle"></b-spinner>
                <strong>Жүктелуде...</strong>
            </div>
        </div>
        <div v-else>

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
                            <td> 9 %</td><td>0 балл</td><td>0 тенге</td>                                                 
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.onehundredfifty}}</td>
                            <td>{{reportData.ASPROFESSOR.onehundredfifty}}</td>
                            <td>{{reportData.SENIORTEACHER.onehundredfifty}}</td> 
                            <td>{{reportData.TEACHER.onehundredfifty}}</td>
                            <td> 10-15 %</td><td>130-207 балл</td><td> 150 000 тенге</td>                             
                        </tr>                                           
                        <tr>
                            <td>{{reportData.PROFESSOR.twohundred}}</td>
                            <td>{{reportData.ASPROFESSOR.twohundred}}</td>
                            <td>{{reportData.SENIORTEACHER.twohundred}}</td> 
                            <td>{{reportData.TEACHER.twohundred}}</td>
                            <td> 16-20 %</td><td>208-272 балл</td><td>200 000 тенге</td>                             
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.threehundred}}</td>
                            <td>{{reportData.ASPROFESSOR.threehundred}}</td>
                            <td>{{reportData.SENIORTEACHER.threehundred}}</td> 
                            <td>{{reportData.TEACHER.threehundred}}</td>                            
                            <td> 21-25 %</td><td>273-337 балл</td><td>300 000 тенге</td>                              
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.fourhundred}}</td>
                            <td>{{reportData.ASPROFESSOR.fourhundred}}</td>
                            <td>{{reportData.SENIORTEACHER.fourhundred}}</td> 
                            <td>{{reportData.TEACHER.fourhundred}}</td> 
                            <td> 26-30%</td><td>338-402 балл</td><td>400 000 тенге</td>                             
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.fivehundred}}</td>
                            <td>{{reportData.ASPROFESSOR.fivehundred}}</td>
                            <td>{{reportData.SENIORTEACHER.fivehundred}}</td> 
                            <td>{{reportData.TEACHER.fivehundred}}</td> 
                            <td> 31-40 %</td><td>403-534 балл</td><td>500 000 тенге</td>                             
                        </tr> 
                        <tr>
                            <td>{{reportData.PROFESSOR.sixhundred}}</td>
                            <td>{{reportData.ASPROFESSOR.sixhundred}}</td>
                            <td>{{reportData.SENIORTEACHER.sixhundred}}</td> 
                            <td>{{reportData.TEACHER.sixhundred}}</td> 
                            <td> 41-65 %</td><td>533-857 балл</td><td>600 000 тенге</td>                            
                        </tr>                      
                        <tr>
                            <td>{{reportData.PROFESSOR.sevenhundred}}</td>
                            <td>{{reportData.ASPROFESSOR.sevenhundred}}</td>
                            <td>{{reportData.SENIORTEACHER.sevenhundred}}</td> 
                            <td>{{reportData.TEACHER.sevenhundred}}</td> 
                            <td> 66-75 %</td><td>858-987 балл</td><td>700 000 тенге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.eighthundred}}</td>
                            <td>{{reportData.ASPROFESSOR.eighthundred}}</td>
                            <td>{{reportData.SENIORTEACHER.eighthundred}}</td> 
                            <td>{{reportData.TEACHER.eighthundred}}</td> 
                            <td> 76-85 %</td><td>988-1117 балл</td><td>800 000 тенге</td>                            
                        </tr>
                        <tr>
                            <td>{{reportData.PROFESSOR.ninehundred}}</td>
                            <td>{{reportData.ASPROFESSOR.ninehundred}}</td>
                            <td>{{reportData.SENIORTEACHER.ninehundred}}</td> 
                            <td>{{reportData.TEACHER.ninehundred}}</td> 
                            <td> 86-95 %</td><td>1118-1247 балл</td><td>900 000 тенге</td>                            
                        </tr>
                    
                        <tr>
                            <td>{{reportData.PROFESSOR.million}}</td>
                            <td>{{reportData.ASPROFESSOR.million}}</td>
                            <td>{{reportData.SENIORTEACHER.million}}</td> 
                            <td>{{reportData.TEACHER.million}}</td>  
                            <td>96-100 %</td><td>1248-1300 балл</td><td> 1 000 000 тенге</td>                              
                        </tr>
                        <tr>
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.PROFESSOR.zerotoninetynine ? reportData.PROFESSOR.zerotoninetynine : 0)  + 
                                    Number(reportData.PROFESSOR.onehundredfifty ? reportData.PROFESSOR.onehundredfifty : 0 )+                                   
                                    Number(reportData.PROFESSOR.twohundred ? reportData.PROFESSOR.twohundred : 0 )+ 
                                    Number(reportData.PROFESSOR.threehundred ? reportData.PROFESSOR.threehundred : 0) + 
                                    Number(reportData.PROFESSOR.fourhundred ? reportData.PROFESSOR.fourhundred: 0) + 
                                    Number(reportData.PROFESSOR.fivehundred ? reportData.PROFESSOR.fivehundred :0) +  
                                    Number(reportData.PROFESSOR.sixhundred ? reportData.PROFESSOR.sixhundred : 0) +                                   
                                    Number(reportData.PROFESSOR.sevenhundred ? reportData.PROFESSOR.sevenhundred : 0) +  
                                    Number(reportData.PROFESSOR.eighthundred ? reportData.PROFESSOR.eighthundred : 0) +  
                                    Number(reportData.PROFESSOR.ninehundred ? reportData.PROFESSOR.ninehundred : 0) +                                     
                                    Number(reportData.PROFESSOR.million ? reportData.PROFESSOR.million : 0)
                                }}
                            </td>
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.ASPROFESSOR.zerotoninetynine ? reportData.ASPROFESSOR.zerotoninetynine:0) +
                                    Number(reportData.ASPROFESSOR.onehundredfifty ? reportData.ASPROFESSOR.onehundredfifty : 0 )+                                     
                                    Number(reportData.ASPROFESSOR.twohundred ? reportData.ASPROFESSOR.twohundred:0) +
                                    Number(reportData.ASPROFESSOR.threehundred ? reportData.ASPROFESSOR.threehundred:0)  + 
                                    Number(reportData.ASPROFESSOR.fourhundred ? reportData.ASPROFESSOR.fourhundred:0) + 
                                    Number(reportData.ASPROFESSOR.fivehundred ? reportData.ASPROFESSOR.fivehundred:0) +
                                    Number(reportData.ASPROFESSOR.sixhundred ? reportData.ASPROFESSOR.sixhundred : 0) +     
                                    Number(reportData.ASPROFESSOR.sevenhundred ? reportData.ASPROFESSOR.sevenhundred:0) +
                                    Number(reportData.ASPROFESSOR.eighthundred ? reportData.ASPROFESSOR.eighthundred : 0) +  
                                    Number(reportData.ASPROFESSOR.ninehundred ? reportData.ASPROFESSOR.ninehundred : 0) +                                            
                                    Number(reportData.ASPROFESSOR.million ? reportData.ASPROFESSOR.million:0)
                                }} 
                            </td>
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.SENIORTEACHER.zerotoninetynine ? reportData.SENIORTEACHER.zerotoninetynine:0) + 
                                    Number(reportData.SENIORTEACHER.onehundredfifty ? reportData.SENIORTEACHER.onehundredfifty : 0 )+                                   
                                    Number(reportData.SENIORTEACHER.twohundred ? reportData.SENIORTEACHER.twohundred:0) +
                                    Number(reportData.SENIORTEACHER.threehundred ? reportData.SENIORTEACHER.threehundred:0)  + 
                                    Number(reportData.SENIORTEACHER.fourhundred ? reportData.SENIORTEACHER.fourhundred:0) + 
                                    Number(reportData.SENIORTEACHER.fivehundred ? reportData.SENIORTEACHER.fivehundred:0) + 
                                    Number(reportData.SENIORTEACHER.sixhundred ? reportData.SENIORTEACHER.sixhundred : 0) +                                       
                                    Number(reportData.SENIORTEACHER.sevenhundred ? reportData.SENIORTEACHER.sevenhundred:0) + 
                                    Number(reportData.SENIORTEACHER.eighthundred ? reportData.SENIORTEACHER.eighthundred : 0) +  
                                    Number(reportData.SENIORTEACHER.ninehundred ? reportData.SENIORTEACHER.ninehundred : 0) +                                 
                                    Number(reportData.SENIORTEACHER.million ? reportData.SENIORTEACHER.million:0)
                                }} 
                            </td> 
                            <td>
                                Итого: 
                                {{
                                    Number(reportData.TEACHER.zerotoninetynine ? reportData.TEACHER.zerotoninetynine:0) + 
                                    Number(reportData.TEACHER.onehundredfifty ? reportData.TEACHER.onehundredfifty : 0 )+                                     
                                    Number(reportData.TEACHER.twohundred ? reportData.TEACHER.twohundred:0) +
                                    Number(reportData.TEACHER.threehundred ? reportData.TEACHER.threehundred:0)  + 
                                    Number(reportData.TEACHER.fourhundred ? reportData.TEACHER.fourhundred:0) + 
                                    Number(reportData.TEACHER.fivehundred ? reportData.TEACHER.fivehundred:0) + 
                                    Number(reportData.TEACHER.sixhundred ? reportData.TEACHER.sixhundred : 0) + 
                                    Number(reportData.TEACHER.sevenhundred ? reportData.TEACHER.sevenhundred:0) +
                                    Number(reportData.TEACHER.eighthundred ? reportData.TEACHER.eighthundred : 0) +  
                                    Number(reportData.TEACHER.ninehundred ? reportData.TEACHER.ninehundred : 0) +                                                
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
                                    Number(reportData.PROFESSOR.onehundredfifty ? reportData.PROFESSOR.onehundredfifty : 0 ) +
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
                                    Number(reportData.PROFESSOR.threehundred ? reportData.PROFESSOR.threehundred : 0) + 
                                    Number(reportData.ASPROFESSOR.threehundred ? reportData.ASPROFESSOR.threehundred:0)  +
                                    Number(reportData.SENIORTEACHER.threehundred ? reportData.SENIORTEACHER.threehundred:0)  +
                                    Number(reportData.TEACHER.threehundred ? reportData.TEACHER.threehundred:0)
                                    ) * 300000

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
                                    Number(reportData.PROFESSOR.sixhundred ? reportData.PROFESSOR.sixhundred : 0) + 
                                    Number(reportData.ASPROFESSOR.sixhundred ? reportData.ASPROFESSOR.sixhundred:0) + 
                                    Number(reportData.SENIORTEACHER.sixhundred ? reportData.SENIORTEACHER.sixhundred:0) + 
                                    Number(reportData.TEACHER.sixhundred ? reportData.TEACHER.sixhundred:0)
                                    ) * 600000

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
                                    Number(reportData.PROFESSOR.ninehundred ? reportData.PROFESSOR.ninehundred : 0) + 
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
                
            </b-col>  
           
        </div>  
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
            isDataLoaded:false 
            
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

        recordProvider(ctx){
                                              
            this.isBusy = true;
            ctx.roleId=this.roleId;
            ctx.departmentId=this.departmentId;
            ctx.cathedraId=this.cathedraId;            
            let promise = axios.post(apiDomain+'/admin/enu/report/decanlistforrep',ctx,{headers:getHeader()});        
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                
                //   alert(JSON.stringify(result));
                return(result.items)
                
            })
            .catch(error => {
                this.isBusy = false
                alert(error.message);
                
                return [];
            });
        },

       
        toSuperviserTecherForReport(){
            this.$router.push({name:"SuperviserTecherForReport"});
        }, 

        getReportData(){            
            axios.post(apiDomain+'/admin/enu/expert/repcalc',{depId:this.departmentId},{headers:getHeader()})
            .then(response=>{
              this.reportData=response.data;
              this.isDataLoaded = true;   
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
        //this.getRefs(4);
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