<template>
    <div>     

        <b-modal id="blockGift" :title="$t('system.newRecord')" hide-footer size="lg">           
            <b-col lg="12">
                <b-button variant="success" size="sm" class="mr-2" v-if="formShow==0" @click="formShowFunc(1)" >
                    <b-icon icon="plus" scale="1.5"></b-icon>
                    {{$t('system.newButton')}}
                </b-button>
                <b-button variant="success" size="sm" class="mr-2" v-if="formShow==1" @click="formShowFunc(0)" >
                    <b-icon icon="plus" scale="1.5"></b-icon>
                    {{$t('system.newButton')}}
                </b-button>
                <!-- <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord()" class="mr-2">{{$t('system.updateButton')}}</b-button>
                <b-button variant="danger" v-if="selectedRows.length==1" size="sm" class="mr-2" @click="deleteRecord">{{$t('system.deleteButton')}}</b-button> -->
            </b-col>
            
            <b-col v-if="formShow==1" >
                <b-form v-on:submit.prevent="submitForm">            
                    <b-form-row class="mb-1" >
                        <b-col lg="11">
                            <label for="downValue">{{$t('enu.giftList.downValue')}}</label>
                            <input  id="downValue" type="number" step="0.01" min="0" v-model="giftForm.downValue" class="form-control"  required  :placeholder="$t('enu.giftList.downValue')">                 
                        </b-col>
                        <b-col  lg="11"> 
                            <label for="highValue">{{$t('enu.giftList.highValue')}}</label>                      
                            <input  id="highValue" type="number" step="0.01" min="0" v-model="giftForm.highValue" class="form-control"  required  :placeholder="$t('enu.giftList.highValue')">                 
                        </b-col>  
                        <b-col lg="11"> 
                            <label for="intervalPercent">{{$t('enu.giftList.intervalPercent')}}</label>                       
                            <input  id="intervalPercent" type="text" v-model="giftForm.intervalPercent" class="form-control"  required :placeholder="$t('enu.giftList.intervalPercent')" >                 
                        </b-col>
                        <b-col lg="11"> 
                            <label for="intervalBall">{{$t('enu.giftList.intervalBall')}}</label>                       
                            <input  id="intervalBall" type="text" v-model="giftForm.intervalBall" class="form-control"  required :placeholder="$t('enu.giftList.intervalBall')" >                 
                        </b-col>
                        <b-col lg="11">
                            <label for="moneyValue">{{$t('enu.giftList.moneyValue')}}</label>
                            <input  id="moneyValue" type="text" v-model="giftForm.moneyValue" class="form-control"  required  :placeholder="$t('enu.giftList.moneyValue')">                 
                        </b-col>          
                    </b-form-row>
                    <b-button type="submit" variant="primary" class="mr-2" size="sm">{{$t('system.submitButtonText')}}</b-button> 
                    <b-button variant="danger" size="sm" class="mr-2"  @click="formShowFunc(0)" >{{$t('system.cancelButtonText')}}</b-button>                  
                </b-form>            
            </b-col>

            <b-col lg="12">              
                <b-button variant="info" v-if="selectedRows.length==1" size="sm" @click="updateRecord()" class="mt-3 mr-2">{{$t('system.updateButton')}}</b-button>
                <b-button variant="danger" v-if="selectedRows.length==1" size="sm" class="mt-3" @click="deleteRecord">{{$t('system.deleteButton')}}</b-button>
            </b-col>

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
                    >

                    <template #head(downValue)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>                
                    
                    <template #head(highValue)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    
                    <template #head(intervalPercent)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>

                    <template #head(intervalBall)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    
                    <template #head(moneyValue)="data"> 
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    
                </b-table>
            </b-col>
            
        </b-modal>        
    </div>
</template>
<script>

import {apiDomain,getHeader} from "@/config/config";
import {EventBus} from '@/EventBus.js';
import axios from 'axios';
import Vue from "vue";
export default {
    name : "AfterComplainrList",    
    data(){
        return{
        
            fields: [
               
                {
                    key: 'downValue',
                    label: 'enu.giftList.downValue',
                },
                
                 {
                    key: 'highValue',
                    label: 'enu.giftList.highValue',
                    
                },
              
                {
                    key: 'intervalPercent',
                    label:'enu.giftList.intervalPercent',
                },
                {
                    key: 'intervalBall',
                    label:'enu.giftList.intervalBall',
                },
                {
                    key: 'moneyValue',
                    label: 'enu.giftList.moneyValue',
                
                },               
              
            ],
            giftForm:{
                giftId:0,
                blockId:0,
                downValue:0,
                highValue:0,
                intervalPercent:"",
                intervalBall:"",
                moneyValue:""
            },
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage:1,
            perPage: 20, 
            filter:"",
            selectedRows:[],            
            formShow:0         

        }
    },
    methods:{
        onSelected(items){            
            this.selectedRows=items;             
        },
        addGifParam(blockId){
            this.giftForm.blockId=blockId;
            this.$bvModal.show('blockGift');
        },
        formShowFunc(param){
            this.formShow=param;
        },
        clearForm(){
            this.giftForm={
                giftId:0,
                downValue:0,
                highValue:0,
                intervalPercent:"",
                intervalBall:"",
                moneyValue:""
            }

        },
        deleteRecord(){
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));
            if(warn){
                if(this.selectedRows.length>0){
                    let o = new Object();
                    let delIndexes = [];
                    this.selectedRows.forEach(r=>{
                        delIndexes.push(r.giftId);
                    })
                    o.indexes=delIndexes;
                    o.name='enu_gift';
                    o.unique='gift_id';

                    axios.post(apiDomain+'/admin/enu/ref/deletecompdoc',o,{headers:getHeader()})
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
        updateRecord(){  
            this.formShow=1; 
            let id = this.selectedRows[0].giftId;  
                 
            axios.post(apiDomain+'/admin/enu/ref/getref',{refType:'giftUpdate',refId:id},{headers:getHeader()})
            .then(response=>{

                let rData = response.data;
                this.giftForm.giftId= rData.giftId;               
                this.giftForm.downValue=rData.downValue;
                this.giftForm.highValue=rData.highValue;
                this.giftForm.intervalPercent=rData.intervalPercent;
                this.giftForm.intervalBall=rData.intervalBall;
                this.giftForm.moneyValue=rData.moneyValue;
                 
                               
            })
            .catch(error => {
                this.$bvToast.toast(error.message, {
                    title: 'қате',
                    autoHideDelay: 5000
                })
            }) 
        
        },
        submitForm(evt){
            evt.preventDefault();           
            if(Number(this.giftForm.blockId)>0){                 
                axios.post(apiDomain+'/admin/enu/kpibuisness/postgift',this.giftForm,{headers:getHeader()})
                .then((response)=>{
                    this.formShow=0;                   
                    this.refreshRecordTable();
                    let alertMsg = Vue.i18n.translate('system.successMsg');
                    let r=response.data;
                    if(r=='success'){
                        this.$bvToast.toast(alertMsg, {
                            variant:'success',
                            title: Vue.i18n.translate('system.successTitle'),
                            autoHideDelay: 5000                       
                        });
                    }
                })
                .catch(error => {                                                           
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                    
                }) 
            }            
        },       
        
        recordProvider(ctx){           
            this.isBusy = true;
            ctx.blockId=this.giftForm.blockId;           
            let promise = axios.post(apiDomain+'/admin/enu/kpi/giftlist',ctx,{headers:getHeader()});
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
        },
        
    },
    created(){
        var vm = this;
        EventBus.$on("addGiftMoney", (blockId)=> vm.addGifParam(blockId));
    }
}
    
</script>