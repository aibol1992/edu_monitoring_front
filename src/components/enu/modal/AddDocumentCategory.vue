<template>
    <b-modal id="modal" :title="$t('system.newRecord')" hide-footer size="lg" @show="getRefs('block')" @hidden="clearForm">
        <b-form v-on:submit.prevent="submitForm">
            <b-form-row class="mb-3">
                 <b-col sm="auto" md="12">
                    <label for="blockName">{{$t('enu.docCatList.chooseBlock')}}</label>
                    <select v-model="documentCategoryForm.blockId" class="form-control">
                        <option value="0">{{$t('comboChooseText')}}</option>
                        <option v-for="(b,k) in blocks" :key="k" :value="b.blockId">
                            {{$i18n.locale()=='kz' ? b.blockName : b.blockNameRu}}
                        </option>
                    </select>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="docCatName">{{$t('enu.docCatList.catName')}}</label>
                    <b-form-input
                        id="docCatName"
                        v-model="documentCategoryForm.docCatName"
                        type="text"
                        required
                        :placeholder="$t('enu.docCatList.catName')"
                    ></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="docCatNameRu">{{$t('enu.docCatList.catNameRu')}}</label>
                    <b-form-input
                        id="docCatNameRu"
                        v-model="documentCategoryForm.docCatNameRu"
                        type="text"
                        required
                        :placeholder="$t('enu.docCatList.catNameRu')"
                    ></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="downGrade">{{$t('enu.docCatForm.downgrade')}}</label>
                    <b-form-checkbox
                        id="downGrade"
                        v-model="documentCategoryForm.downGrade1"
                    ></b-form-checkbox>    
                </b-col>
                <b-col sm="auto" md="12">
                     <label for="isCathedra">{{$t('enu.docCatForm.isCathedra')}}</label>
                    <b-form-checkbox
                        id="isCathedra"
                        v-model="documentCategoryForm.isCathedra1"
                    ></b-form-checkbox>    
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="isDecan">{{$t('enu.docCatForm.isDecan')}}</label>
                    <b-form-checkbox
                        id="isDecan"
                        v-model="documentCategoryForm.isDecan1"
                    ></b-form-checkbox>    
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="isRektor">{{$t('enu.docCatForm.isRektor')}}</label>
                    <b-form-checkbox
                        id="isRektor"
                        v-model="documentCategoryForm.isRektor1"
                    ></b-form-checkbox>    
                </b-col> 
                <b-col sm="auto" md="12">
                     <label for="isPerсent">{{$t('enu.docCatForm.isPerсent')}}</label>
                    <b-form-checkbox
                        id="isPerсent"
                        v-model="documentCategoryForm.isPercent1"
                    ></b-form-checkbox>    
                </b-col>  
                 <b-col sm="auto" md="12">
                     <label for="isDecanAsistant">{{$t('enu.docCatForm.isDecanAsistant')}}</label>
                    <b-form-checkbox
                        id="isDecanAsistant"
                        v-model="documentCategoryForm.isDecanAsistant1"
                    ></b-form-checkbox>    
                </b-col>            
                <b-col sm="auto" md="12">
                    <label for="docCount">{{$t('enu.docCatList.insertableDocCount')}}</label>
                    <b-form-input
                        id="docCount"
                        v-model="documentCategoryForm.docCount"
                        type="number"
                        required
                        step="any" 
                        :placeholder="$t('enu.docCatList.insertableDocCount')"
                    ></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="maxValue">{{$t('enu.docCatList.maxPoint')}}</label>
                    <b-form-input
                        id="maxValue"
                        v-model="documentCategoryForm.maxValue"
                        type="number"
                        required
                        step="any" 
                        :placeholder="$t('enu.docCatList.maxPoint')"
                    ></b-form-input>  
                </b-col> 
                <b-col class="pt-2">
                    <label for="maxValue">{{$t('enu.addDocList.averageLevel')}}</label>                                       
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
                    <div class="pt-2" >
                        <b-button @click="addFormInput" variant="primary"  size="sm" pill v-b-tooltip :title="$t('enu.addDocList.averageLevel')">
                            <b-icon icon="plus" scale="1.5"  ></b-icon>
                        </b-button>                        
                    </div>
                                        
                </b-col>
                                              
            </b-form-row>
            <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
            <b-button type="reset" variant="danger">{{$t('system.cancelButtonText')}}</b-button>
        </b-form>    
    </b-modal>
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import {EventBus} from '@/EventBus.js';
export default {
    name : "AddDepartment",
    props:['refreshRecordTable'],
    data(){
        return{
            documentCategoryForm:{
               blockId:0,
               docCatId : 0,
               docCatName : "",
               docCatNameRu:"",
               maxValue:0,
               docCount:0,
               downGrade1:false,
               downGrade:0, 
               isDecan1:0,            
               isDecan:0,
               isRektor1:false,
               isRektor:false,
               isCathedra1:false,
               isCathedra:false,
               isPercent1:false,
               isPercent:false,
               isDecanAsistant1:false,
               isDecanAsistant:false,
               inputRowsValues:[]
            },
            blocks:[],
            rows: [],
            lastRowIndex: -1
        }
    },
    methods:{
        
        addFormInput() {
            this.rows.push([{ min: "" }, { max: "" },{ ball: "" }]);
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
                    return Vue.i18n.locale()=='kz' ? "Сәйкес балл %":"Соответствующий балл %";
                } else {
                return "";
            }
        },
            
        clearForm(){
            this.documentCategoryForm={
                blockId:0,
                docCatId : 0,
                docCatName : "",
                docCatNameRu:"",
                maxValue:0,
                docCount:0,
                downGrade:false,
                isDecan:false,
                isRektor:false,
                isCathedra:false,
                isPercent1:false,
                isPercent:false,
                isDecanAsistant1:false,
                isDecanAsistant:false
                
            },
            this.rows= []
        },
        updateRecord(rData){
            // alert(rData.blockId);
            this.documentCategoryForm.blockId=rData.blockId;
            this.documentCategoryForm.docCatId=rData.docCatId;
            this.documentCategoryForm.docCatName=rData.docCatName;
            this.documentCategoryForm.docCatNameRu=rData.docCatNameRu;
            this.documentCategoryForm.maxValue=rData.maxPoint;
            this.documentCategoryForm.docCount=rData.docCount;  
            // this.documentCategoryForm=rData;        
            rData.downGrade==1 ?  this.documentCategoryForm.downGrade1=true : this.documentCategoryForm.downGrade1=false;
            rData.isDecan==1 ?    this.documentCategoryForm.isDecan1=true : this.documentCategoryForm.isDecan1=false;
            rData.isRector==1 ?   this.documentCategoryForm.isRektor1=true : this.documentCategoryForm.isRektor1=false;
            rData.isCathedra==1 ? this.documentCategoryForm.isCathedra1=true : this.documentCategoryForm.isCathedra1=false;
            rData.isPercent==1 ? this.documentCategoryForm.isPercent1=true : this.documentCategoryForm.isPercent1=false;
            rData.isDecanAsistant==1 ? this.documentCategoryForm.isDecanAsistant1=true : this.documentCategoryForm.isDecanAsistant1=false;              
            this.$bvModal.show('modal');
        },
        updateRecordPersent(rDataGen){
            //alert(JSON.stringify(rDataGen));
            this.rows=rDataGen;
        },
        submitForm(evt){
            let valuesList = this.rows.flatMap(row => row.map(item => item.value));
            this.documentCategoryForm.inputRowsValues=valuesList;
            //alert(JSON.stringify(this.rows));
            evt.preventDefault();
            if(this.documentCategoryForm.downGrade1){
                this.documentCategoryForm.downGrade=1;
            }
            else{
                this.documentCategoryForm.downGrade=0;
            }
            if(this.documentCategoryForm.isDecan1){
            this.documentCategoryForm.isDecan=1;
            }
            else{
                this.documentCategoryForm.isDecan=0;
            }
            if(this.documentCategoryForm.isRektor1){
                this.documentCategoryForm.isRektor=1;
            }
            else{
                this.documentCategoryForm.isRektor=0;
            }
            if(this.documentCategoryForm.isPercent1){
            this.documentCategoryForm.isPercent=1;
            }
            else{
                this.documentCategoryForm.isPercent=0;
            }
            if(this.documentCategoryForm.isDecanAsistant1){
            this.documentCategoryForm.isDecanAsistant=1;
            }
            else{
                this.documentCategoryForm.isDecanAsistant=0;
            }
            if(this.documentCategoryForm.isCathedra1){
                this.documentCategoryForm.isCathedra=1;
            }
            else{
                this.documentCategoryForm.isCathedra=0;
            }
            if(this.documentCategoryForm.blockId==0){
                this.$bvToast.toast(Vue.i18n.translate('system.error.chooseBlock'), {
                    variant:'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })
                return ;
            }
            //alert(JSON.stringify(this.documentCategoryForm))
            axios.post(apiDomain+'/admin/enu/kpi/postdocumentcategory',this.documentCategoryForm,{headers:getHeader()})
            .then(()=>{
                this.clearForm();
                this.$bvModal.hide('modal')
                this.refreshRecordTable();
               
            })
            .catch(error => {
                    // console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            ) 
        },
      
        getRefs(refType){
            axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:'block'},{headers:getHeader()})
                .then(response=>{
                    if(refType=='block'){
                        this.blocks=response.data;
                    }
                })
                .catch(() => {
                    //console.log(error.message)
                    alert("serverden kate");
                }
            ) 
        },
        


    },
    created(){
        var vm = this;
        EventBus.$on("documentCategory", (rData)=> vm.updateRecord(rData));
        EventBus.$on("documentCategory1", (rDataGen)=> vm.updateRecordPersent(rDataGen));
    }
    
    
}
</script>
<style scoped>

</style>