<template>  
    <b-row>   
        <b-col lg="12" class="pt-2">
            <b-col lg="1">                     
                <br> <b-button  @click="toSuperviserTecherForReport" variant="btn btn-outline-success" class="mr-2 no-print">{{$t('system.backbutton')}}</b-button> 
            </b-col>  
            
            <h5 class="text-center text pl-2">{{$t('enu.refUniver.reportUniversity2')}}</h5><br>
            <b-col lg="3">                    
                <!-- <select class="form-control w-100"
                    id="departmentId"
                    v-model="departmentId"  
                    @change="getReportData()"
                    :placeholder="$t('system.searchText')"
                    >
                    <option value=0>{{$t('enu.docDepartmentList.reportListDefault')}}</option>
                    <option v-for="(d,k) in departments" :key="k" :value="d.departmentId"> 
                    {{$i18n.locale()=='kz' ? d.departmentName : d.departmentNameRu}}    
                    </option>
                </select>                 -->
            </b-col>
        </b-col>

        <b-col lg="12">
            <div v-if="isDataLoaded==false">
                <div class="text-center text-success my-2">
                    <b-spinner class="align-middle"></b-spinner>
                    <strong>Жүктелуде...</strong>
                </div>
            </div>
           
            <b-col lg="12" class="pt-2">
                <table  class=" table-bordered" v-if="giftTemlates.length !== 0 && responseData.length !== 0">                    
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
                        <tr v-for="gift in giftTemlates" :key="gift.giftId">  
                            <td> {{ countGifts(gift.moneyVolume,16) }}</td>
                            <td> {{ countGifts(gift.moneyVolume,17) }}</td>
                            <td> {{ countGifts(gift.moneyVolume,13) }}</td>
                            <td> {{ countGifts(gift.moneyVolume,7) }}</td>                                                       
                            <td>{{ gift.minPersent }}-{{  gift.maxPersent+" "}}%</td>
                            <td>{{ gift.minBall }}-{{ gift.maxBall+" "}}балл</td>
                            <td>{{ gift.moneyVolume+" "}}тенге</td>
                        </tr>
                        <tr v-if="giftTemlates.length !== 0">
                            <td >Ʃ={{ totalGiftCount(16) }}</td>
                            <td >Ʃ={{ totalGiftCount(17) }}</td>
                            <td >Ʃ={{ totalGiftCount(13) }}</td>
                            <td >Ʃ={{ totalGiftCount(7) }}</td>
                            <td colspan="1"></td>
                            <td colspan="1"></td>
                            <td colspan="1"><strong>{{totalSumCountMoneyVolume(16)+totalSumCountMoneyVolume(17)+totalSumCountMoneyVolume(13)+totalSumCountMoneyVolume(7)+" "}}тенге</strong></td>
                        </tr>
                        
                    </tbody>                                                           
                </table>                     
                
                <b-col lg="12" class="pt-4">                   
                    <b-button class="float-right  mr-2 no-print" @click="printPage" variant="outline-success">
                        <b-icon icon="printer" scale="2"></b-icon>
                    
                    </b-button>
                </b-col>              
            
            </b-col> 
                   
        </b-col>  
    </b-row>
</template>

<script>
import {apiDomain,getHeader,logoutMain} from "@/config/config";
import axios from 'axios';
export default {
    name : "RefortUniversityMilitoryHaveDegree",
    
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
            isDataLoaded:false,
            giftTemlates:[],
            count:0,
            responseData:[],
                
            
        }
    },
    methods:{
        // countGifts(moneyVolume,role) {
        //     if(role==1){
        //         const count = this.reportData.PROFESSOR[moneyVolume] || 0;
        //         return count;
        //     }
        //     if(role==2){
        //         const count = this.reportData.ASPROFESSOR[moneyVolume] || 0;
        //         return count;
        //     }
        //     if(role==3){
        //         const count = this.reportData.SENIORTEACHER[moneyVolume] || 0;
        //         return count;
        //     }
        //     if(role==4){
        //         const count = this.reportData.TEACHER[moneyVolume] || 0;
        //         return count;
        //     }
        // },
        // totalGiftCount(role) {
        //     if(role==1){
        //         const totalCount = Object.values(this.reportData.PROFESSOR).reduce((acc, count) => acc + count, 0);
        //         return totalCount;
        //     }
        //     if(role==2){
        //         const totalCount = Object.values(this.reportData.ASPROFESSOR).reduce((acc, count) => acc + count, 0);
        //         return totalCount;
        //     }
        //     if(role==3){
        //         const totalCount = Object.values(this.reportData.SENIORTEACHER).reduce((acc, count) => acc + count, 0);
        //         return totalCount;
        //     }
        //     if(role==4){
        //         const totalCount = Object.values(this.reportData.TEACHER).reduce((acc, count) => acc + count, 0);
        //         return totalCount;
        //     }
        // },
        // totalSumCountMoneyVolume(role) {
        //     if(role==1){
        //         let totalSum = 0;
        //         for (const gift of this.giftTemlates) {
        //             totalSum += this.countGifts(gift.moneyVolume,1) * parseFloat(gift.moneyVolume,role);
        //         }
        //         return totalSum;
        //     }
        //     if(role==2){
        //         let totalSum = 0;
        //         for (const gift of this.giftTemlates) {
        //             totalSum += this.countGifts(gift.moneyVolume,2) * parseFloat(gift.moneyVolume,role);
        //         }
        //         return totalSum;
        //     }
        //     if(role==3){
        //         let totalSum = 0;
        //         for (const gift of this.giftTemlates) {
        //             totalSum += this.countGifts(gift.moneyVolume,3) * parseFloat(gift.moneyVolume,role);
        //         }
        //         return totalSum;
        //     }
        //     if(role==4){
        //         let totalSum = 0;
        //         for (const gift of this.giftTemlates) {
        //             totalSum += this.countGifts(gift.moneyVolume,4) * parseFloat(gift.moneyVolume,role);
        //         }
        //         return totalSum;
        //     }
        // },

        totalGiftCount(role) {
            let totalSum = 0;
            if(role==16){
                for (const gift of this.giftTemlates) {
                totalSum += this.countGifts(gift.moneyVolume,role);
                }
                return totalSum;
            }
            if(role==17){
                for (const gift of this.giftTemlates) {
                    totalSum += this.countGifts(gift.moneyVolume,role);
                }
                return totalSum;
            }
            if(role==13){
                for (const gift of this.giftTemlates) {
                    totalSum += this.countGifts(gift.moneyVolume,role);
                }
                return totalSum;
            }
            if(role==7){
                for (const gift of this.giftTemlates) {
                    totalSum += this.countGifts(gift.moneyVolume,role);
                }
                return totalSum;
            }               
        },
      
        countGifts(moneyVolume,role) {           
            let totalParcipant = 0;            
            this.responseData.items.forEach((item) => {
                if(item.roleId==role){ 
                    if (item.sizeRewards === moneyVolume) {                
                        totalParcipant += 1;
                    }
                }
                                              
            });                       
            return totalParcipant;                   
            
        },

        totalSumCountMoneyVolume(role) {
            if(role==16){
                let totalSum = 0;
                for (const gift of this.giftTemlates) {
                    totalSum += this.countGifts(gift.moneyVolume,16) * parseFloat(gift.moneyVolume,role);
                }
                return totalSum;
            }
            if(role==17){
                let totalSum = 0;
                for (const gift of this.giftTemlates) {
                    totalSum += this.countGifts(gift.moneyVolume,17) * parseFloat(gift.moneyVolume,role);
                }
                return totalSum;
            }
            if(role==13){
                let totalSum = 0;
                for (const gift of this.giftTemlates) {
                    totalSum += this.countGifts(gift.moneyVolume,13) * parseFloat(gift.moneyVolume,role);
                }
                return totalSum;
            }
            if(role==7){
                let totalSum = 0;
                for (const gift of this.giftTemlates) {
                    totalSum += this.countGifts(gift.moneyVolume,7) * parseFloat(gift.moneyVolume,role);
                }
                return totalSum;
            }
        },


        printPage(){            
            window.print();            
        },

        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
            .then(response=>{            
                if(refType==15){
                    this.departments=response.data;                    
                }
              
                if(refType==45){
                    this.giftTemlates=response.data;                    
                }                       
            })
            .catch((error) => {
                alert("server er :"+error.message);
             }) 
        },
       
        toSuperviserTecherForReport(){
            this.$router.push({name:"SuperviserMilitoryForHaveDegre"});
        }, 

        // getReportData(){            
        //     axios.post(apiDomain+'/admin/enu/expert/repcalcmilitorydeg',{depId:this.departmentId},{headers:getHeader()})
        //     .then(response=>{
        //       this.reportData=response.data;  
        //       this.isDataLoaded=true;            
        //     })
        //     .catch((error) => {
        
        //       alert("server kate :"+error.message);
        //     })
        // },   
        getReportData() {
            this.isDataLoaded=false;
            axios
            .post(apiDomain + '/admin/enu/report/haveDegreMilitorylistForRep', {
                perPage: 1000,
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
                //alert(JSON.stringify(this.responseData)); 
                this.getRefs(15);
                this.getRefs(45);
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
    },

    created(){         
        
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