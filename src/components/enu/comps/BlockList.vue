<template>    
    <b-col lg="12">
    
        <b-col lg="12">
            <h5>
                <br>
                <span class="bd-content-title">{{$t('enu.blockList.title')}}</span>
            </h5>
        </b-col>
        <b-row>
            <b-col  class="mb-3">                            
                <b-button  variant="primary" v-bind:disabled ="selectedRows.length==1 ? false:true" size="sm" @click="updateRecord" class="mr-2">{{$t('system.updateButton')}}</b-button>
                <b-button  variant="danger"  v-bind:disabled ="selectedRows.length==1 ? false:true" size="sm" class="mr-2" @click="deleteRecord">{{$t('system.deleteButton')}}</b-button> 
                <b-button  variant="primary"  v-bind:disabled ="selectedRows.length==1 ? false:true" size="sm" class="mr-2" @click="addGiftToBlock">{{$t('blockList.addGift')}}</b-button>            
            </b-col>
            <b-col  class="text-right">
                <strong>{{$t('system.recordCountText')}}:</strong> {{totalRows}}  
            </b-col>            
        </b-row>
        <b-row>
            <b-col lg="8">
                <b-form-input
                    v-model="filter"
                    type="search"
                    id="colorInput"
                    size="sm"
                    :placeholder="$t('system.searchText')"
                ></b-form-input>
            </b-col>
            <b-col lg="4"> 
                <select  class="form-control" v-model="yearId"  @change="refreshTable()">
                    <option value=0>{{$t('enu.blockForm.academicYear')}}</option>
                    <option v-for="(y,k) in years" :key="k" :value="y.yearId">{{y.yearVal}}</option>  
                </select>
            </b-col>
            
        </b-row>
        <b-row>
            <b-col lg="12" class="pt-2">
                <b-table 
                    ref="recordTable"
                    striped hover selectable
                    :items="recordProvider" 
                    :fields="fields"
                    :busy.sync="isBusy"
                    :current-page="currentPage"
                    :per-page="perPage"
                    :filter="filter"
                    :select-mode="'multi'"
                    
                    
                    selected-variant="danger"
                    @row-selected="onSelected">
                    

                    <template #head(blockName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>                   
                    <template v-slot:cell(blockName)="row">
                        {{$i18n.locale()=='kz' ? row.item.blockName : row.item.blockNameRu}}
                    </template>
                     <template #head(maxPoint)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                     <template #head(yearVal)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(departmentId)="{ rowSelected }">
                        <template v-if="rowSelected">
                            <span aria-hidden="true">&check;</span>
                            <span class="sr-only">Selected</span>
                        </template>
                        <template v-else>
                            <span aria-hidden="true">&nbsp;</span>
                            <span class="sr-only">Not selected</span>
                        </template>
                    </template>
                    <template v-slot:table-busy>
                        <div class="text-center text-primary my-2">
                            <b-spinner class="align-middle"></b-spinner>
                            <strong>Жүктелуде...</strong>
                        </div>
                    </template>
                </b-table>
            </b-col>
            <b-col lg="12">
                <b-pagination
                    v-model="currentPage"
                    :total-rows="totalRows"
                    :per-page="perPage"
                    align="fill"
                    size="sm"
                    class="my-0 custom-pagination"
                    
                ></b-pagination>
            </b-col>
            <AddGift ref="blockList" :clearForm="clearForm"/>
        </b-row>
    </b-col>    
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import {EventBus} from '@/EventBus.js';
import AddGift from "@/components/enu/modal/AddGift";
import axios from 'axios';
import Vue from 'vue';
export default {
    props:['clearForm'],
    name : "BlockList",
    components:{
        AddGift
    },
    data(){
        return{
            fields: [
                {
                    key: 'blockId',
                    label: 'ID'
                },
                {
                    key: 'blockName',
                    label: 'enu.blockForm.blockNames',
                },
                // {
                //     key: 'maxPoint',
                //     label: 'enu.blockForm.maxPoint',
                // },
                {
                    key: 'yearVal',
                    label: 'enu.blockForm.academicYear',
                },
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            yearId:0,
            currentPage: 1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
            years:[],
           
        }
    },
    methods:{
      
        deleteRecord(){
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));

            if(warn){
                if(this.selectedRows.length>0){
                    let o = new Object();
                    let delIndexes = [];
                    this.selectedRows.forEach(r=>{
                        delIndexes.push(r.blockId);
                    })
                    o.indexes=delIndexes;
                    o.name='enu_block';
                    o.unique='block_id';
                    o.relName='enu_role_block_rel'
                    axios.post(apiDomain+'/admin/enu/ref/deleterecords',o,{headers:getHeader()})
                    .then(()=>{
                        this.refreshRecordTable();
                    
                    })
                    .catch(error => {
                        //console.log(error.message)
                        this.$bvToast.toast(error.message, {
                            title: 'қате',
                            autoHideDelay: 5000
                        })
                    }) 
                }
            }
        
        },
        onSelected(items){
            
            this.selectedRows=items;            
            this.updateRecord();
            
        },
        refreshTable(){
        this.$refs.recordTable.refresh();
        },
        addGiftToBlock(){            
            let selectedBlockId = this.selectedRows[0].blockId; 
            EventBus.$emit('addGiftMoney',selectedBlockId);            
                 
        }, 

        updateRecord(){
            if(this.selectedRows.length==1){
                let id = this.selectedRows[0].blockId;
                if(id && id>0){
                    axios.post(apiDomain+'/admin/enu/ref/getref',{refType:'block',refId:id},{headers:getHeader()})
                    .then(response=>{
                        let rbData = response.data;
                        //alert(JSON.stringify(response.data));
                        this.updateRecordRoles();
                        EventBus.$emit('updateBlock',rbData);
                        
                    })
                    .catch(error => {
                        //console.log(error.message)
                        this.$bvToast.toast(error.message, {
                            title: 'қате',
                            autoHideDelay: 5000
                        })
                    }) 
                }
            }
        
        },       

        updateRecordRoles(){
            if(this.selectedRows.length==1){
                let id = this.selectedRows[0].blockId;
                if(id && id>0){
                    axios.post(apiDomain+'/admin/enu/ref/getrefblockrole',{refType:'blockRoles',refId:id},{headers:getHeader()})
                    .then(response=>{
                        let selected1 = response.data;                  
                        var selected = this.getFields(selected1, "roleId");                        
                        EventBus.$emit('updateBlockRoles',selected);
                        
                    })
                    .catch(error => {
                        //console.log(error.message)
                        this.$bvToast.toast(error.message, {
                            title: 'қате',
                            autoHideDelay: 5000
                        })
                    }) 
                }
            }
        
        },

        getFields(input, field) {
            var output = [];
            for (var i=0; i < input.length ; ++i)
                output.push(input[i][field]);
                output = output.filter(function(item) {
                   return item !== null;
                });
            return output;
        },

        updateWorkPriceRecord(){
            if(this.selectedWorkPriceRows.length==1){
                let id = this.selectedWorkPriceRows[0].id;
                if(id>0){
                axios.post(apiDomain+'/admin/delivery/getref',{type:'listWorkPrice',id:id},{headers:getHeader()})
                .then(response=>{
                    this.workPriceForm=response.data;
                    this.$bvModal.show('workListPriceModal');
                })
                .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        title: 'қате',
                        autoHideDelay: 5000
                    })
                }) 
                }
            }
        
        },

        getRefs(refType){          
           axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})          
          .then(response=>{              
            if(refType==22){
                this.years=response.data;
                //   alert(JSON.stringify(response.data));
            }            
          })
          .catch(() => {
              //console.log(error.message)
              //alert("kate");
           })
        },  
          

        recordProvider(ctx){           
            this.isBusy = true;
            ctx.yearId=this.yearId;           
            let promise = axios.post(apiDomain+'/admin/enu/kpi/blocklist',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                
                return(result.items)
            })
            .catch(error => {
                this.isBusy = false
                alert(error.message);
                return [];
            });
        },

        refreshRecordTable(){
            this.$refs.recordTable.refresh();
        }
    },
    created(){
        this.getRefs(22);
        this.getYears();
    }
    
}
</script>
<style scoped>

</style>