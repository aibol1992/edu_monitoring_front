<template>    
    <b-row>
        <b-col lg="12" class="pt-2">
            <b-col lg="1">                     
                <br> <b-button  @click="toSuperviserHeadCathedraForReport" variant="btn btn-outline-primary" size="sm" class="mr-2 no-print">{{$t('system.backbutton')}}</b-button> 
            </b-col> 
            <h5 class="text-center text-success pl-2">{{$t('enu.refUniver.reportCathedra')}}</h5><br>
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
                    <div class="text-center text-primary my-2">
                        <b-spinner class="align-middle"></b-spinner>
                        <strong>Жүктелуде...</strong>
                    </div>
                </div>
              
                <b-row>
                    <b-col lg="12" class="pt-2">
                        <table class="table table-bordered" id="printPage" v-if="giftTemlates.length !== 0 && responseData.length !== 0">
                            <thead>
                                <tr> 
                                <th class="align-middle text-center" rowspan="2" style="width:25%;">{{$t('enu.repUniver.countCathedra')}}</th>                          
                                <th class="align-middle text-center" rowspan="2" >{{$t('enu.repUniver.intervalPercent')}}</th>
                                <th class="align-middle text-center" rowspan="2" style="width:20%;">{{$t('enu.repUniver.sumCurrentPoint')}}</th>
                                <th class="align-middle text-center" rowspan="2">{{$t('enu.repUniver.sizeRewards')}}</th>
                                </tr>
                            </thead>                            
                            <tbody>
                                <tr v-for="gift in giftTemlates" :key="gift.giftId">  
                                <td > {{countGifts(gift.moneyVolume)}}</td>                         
                                <td>{{ gift.minPersent }}-{{  gift.maxPersent+" "}}%</td>
                                <td>{{ gift.minBall }}-{{ gift.maxBall+" "}}балл</td>
                                <td>{{ gift.moneyVolume+" "}}тенге</td>
                                </tr>
                                <tr v-if="giftTemlates.length !== 0">
                                    <td>Ʃ={{ sumColumn() }}</td>
                                    <td colspan="1"></td>
                                    <td colspan="1"></td>
                                    <td colspan="1">{{totalSumCountMoneyVolume()+" "}}тенге</td>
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
                </b-row>
                
            </div>
                    
        </b-col>
       
    </b-row>
    
</template>

<script>
import {apiDomain,getHeader,logoutMain} from "@/config/config";
import axios from 'axios';
import { EventBus } from '@/EventBus.js';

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
            sum:[],
            giftTemlates:[],
            count:0,
            responseData:[],
            totalParcipant:0
        }
    },
    methods:{
        
        sumColumn() {
            let totalSum = 0;
            for (const gift of this.giftTemlates) {
                totalSum += this.countGifts(gift.moneyVolume);
            }
            return totalSum;
        },

        countGifts(moneyVolume) {         
            let totalsizeRewards = 0;            
            this.responseData.items.forEach((item) => {
                if (item.sizeRewards === moneyVolume) {                
                    totalsizeRewards += 1;
                }
               
            });
            //this.totalParcipant+=totalsizeRewards;
            return totalsizeRewards;
        },

        totalSumCountMoneyVolume() {
            let totalSum = 0;
            for (const gift of this.giftTemlates) {
                totalSum += this.countGifts(gift.moneyVolume) * parseFloat(gift.moneyVolume);
            }
            return totalSum;
        },
        printPage(){           
            window.print();            
        },
        
        toSuperviserHeadCathedraForReport(){
            this.$router.push({name:"SuperviserAllReport"});
        },
       
                
        getReportData() { 
            this.isDataLoaded=false;
            axios
            .post(apiDomain + '/admin/enu/report/decanlistforrep', {
                perPage: 1000,
                blockId:this.blockId,
                currentPage: 1,
                filter: "",
                departmentId: this.departmentId,
                cathedraId: 0,
                roleId: 0
            }, {
                headers: getHeader()
            })
            .then(response => {          
                this.responseData=response.data;
                this.getRefs(15);
                this.getRefs(43); 
                this.isDataLoaded=true;
            })
            .catch(error => {
                this.isLoad = false
                if(error.message=="Request failed with status code 401"){                    
                    alert('Жүйедегі уақыт аяақталды');                  
                    logoutMain();
                }else{
                    alert(error.message);
                }
                return [];
            });
        },

        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
            .then(response=>{
            
                if(refType==15){
                    this.departments=response.data;                   
                }               
                if(refType==43){
                    this.giftTemlates=response.data;
                }
                           
            })
            .catch((error) => {
                alert("Қате :",error.message);
            }) 
        },
        reloadBlockId(blockId){
            this.blockId=blockId;
        }
    },
    created(){   
        EventBus.$on("backrefresh", (blockId) => this.reloadBlockId(blockId));      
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