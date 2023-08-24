<template>
    <div>     

        <b-modal id="blockGift" :title="$t('blockList.addGift')" hide-footer size="xl">           
            <b-form v-on:submit.prevent="submitForm">           
                <b-col class="pt-2">
                    
                    <h4>{{$t('enu.giftList.addGift')}}</h4>                                       
                    <div v-for="(row, rowIndex) in rows" :key="rowIndex">
                        <b-row class="pt-2" lg="12">
                            <b-col  v-for="(item, colIndex) in row" :key="colIndex" >
                                    <b-form-input 
                                    v-model="item.value" 
                                    :placeholder="getPlaceholder(colIndex)"
                                    required  
                                    type="number" 
                                    step="0.01" 
                                    min="0.00"
                                >
                                </b-form-input>
                            </b-col>
                            <b-col>
                                <b-button @click="removeRow(rowIndex)" variant="danger" pill size="sm" v-b-tooltip :title="$t('commissionList.delete')">
                                    <b-icon icon="trash" scale="1.5"  ></b-icon>
                                </b-button>
                            </b-col>
                        </b-row>
                    </div>
                    <div class="pt-3" >
                        <b-button @click="addFormInput" variant="primary"  size="sm" pill v-b-tooltip :title="$t('enu.giftList.addGift')">
                            <b-icon icon="plus" scale="1.5"  ></b-icon>
                        </b-button>                        
                    </div>
            
                </b-col>
                <div class="pt-3" > 
                    <b-button type="submit" variant="primary" class="mr-2" size="sm">{{$t('system.submitButtonText')}}</b-button> 
                    <b-button variant="danger" size="sm" class="mr-2"  @click="formHideFunc()" >{{$t('system.cancelButtonText')}}</b-button>              
                </div>
            </b-form>  
             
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
                    
            giftForm:{
                blockId:0,
                inputRowsValues:[]
            },
            isSmall:false,
            isBusy:false,                      
            formShow:0,
            rows: [],
            lastRowIndex: -1        

        }
    },
    methods:{
        addFormInput() {
            this.rows.push([{ min: "" }, { max: "" },{ minBall: "" },{ maxball: "" },{ money: "" }]);
            this.lastRowIndex = this.rows.length - 1;
        },
        removeRow(rowIndex) {
            this.rows.splice(rowIndex, 1);
            this.lastRowIndex = this.rows.length - 1; 
        },
       
        getPlaceholder(colIndex) {           
            if (colIndex === 0) {
                return Vue.i18n.locale()=='kz' ? "Бастапқы %":"Пороговый %";
                } else if (colIndex === 1) {
                return Vue.i18n.locale()=='kz' ? "Жоғарғы %":"максимальный %";
                }else if (colIndex === 2) {
                return Vue.i18n.locale()=='kz' ? "Бастапқы балл":"Пороговый балл";
                }else if (colIndex === 3) {
                return Vue.i18n.locale()=='kz' ? "Жоғарғы балл":"Максимальный балл";
                }else if (colIndex === 4) {
                    return Vue.i18n.locale()=='kz' ? "Сыйақы,теңге":"Вознаграждения,тенге"
                } else {
                return "";
            }
        },
        onSelected(items){            
            this.selectedRows=items;             
        },
        addGifParam(blockId){
            this.giftForm.blockId=blockId;
            this.$bvModal.show('blockGift');
            this.updateRecord();
        },
        formHideFunc(){
            this.$bvModal.hide('blockGift');
        },
        clearForm(){
            this.giftForm={
                blockId:0,
                inputRowsValues:[]
            },
            this.rows=[]
        },
        
        updateRecord(){ 
            let id=this.giftForm.blockId; 
            if(id>0){
                axios.post(apiDomain+'/admin/enu/ref/getListGift',{refId:id},{headers:getHeader()})
                .then(response=>{
                    let rData = response.data;
                    const rDataGen=rData.map(item => [
                            { "min": "", "value": item.min_persent.toString()},
                            { "max": "", "value": item.max_persent.toString()},
                            { "minBall": "", "value": item.min_ball.toString()},
                            { "maxBall": "", "value": item.max_ball.toString()},
                            { "money": "", "value": item.money_volume.toString()}
                        ]);
                    //alert(JSON.stringify(rDataGen))
                   this.rows=rDataGen;
                    
                })
                .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        title: 'қате',
                        autoHideDelay: 5000
                    })
                }) 
            }
        
        },
        submitForm(evt){
            evt.preventDefault();  
            let valuesList = this.rows.flatMap(row => row.map(item => item.value));
            this.giftForm.inputRowsValues=valuesList;         
            if(Number(this.giftForm.blockId)>0){                 
                axios.post(apiDomain+'/admin/enu/kpibuisness/postgift',this.giftForm,{headers:getHeader()})
                .then((response)=>{
                               
                    this.formHideFunc();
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
              
        
    },
    created(){
        var vm = this;
        EventBus.$on("addGiftMoney", (blockId)=> vm.addGifParam(blockId));
    }
}
    
</script>