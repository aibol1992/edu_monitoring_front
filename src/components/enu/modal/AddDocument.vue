<template>
    <b-modal id="documentModal" :title="$t('system.newRecord')" hide-footer size="lg" @show="onModalShow" @hidden="clearForm">
        <b-form v-on:submit.prevent="submitForm">
            <b-form-row class="mb-3">
                 <b-col sm="auto" md="12">
                    <label for="blockId">{{$t('enu.docCatList.chooseBlock')}}</label>
                    <select v-model="documentForm.blockId" id="blockId" class="form-control">
                        <option value="0">{{$t('comboChooseText')}}</option>
                        <option v-for="(b,k) in blocks" :key="k" :value="b.blockId">
                            {{$i18n.locale()=='kz' ? b.blockName : b.blockNameRu}}
                        </option>
                    </select>
                 </b-col>
                <b-col sm="auto" md="12">
                    <label for="docCatId">{{$t('enu.docList.chooseDocCat')}}</label>
                    <select v-model="documentForm.docCatId" id="docCatId" class="form-control">
                        <option value="0">{{$t('comboChooseText')}}</option>
                        <option v-for="(dc,k) in docCats.filter(d=>d.blockId==documentForm.blockId)" :key="k" :value="dc.docCatId">
                            {{$i18n.locale()=='kz' ? dc.docCatName : dc.docCatNameRu}}
                        </option>
                    </select>
                 </b-col>
                 <!-- <b-col sm="auto" md="12">
                    <label for="indexTypeId">{{$t('enu.docList.indexType')}}</label>
                    <select v-model="documentForm.docTypeIndex" class="form-control">
                        <option value=0>{{$t('comboChooseText')}}</option>
                        <option value=1>{{$t('enu.addDoc.positive')}}</option> 
                        <option value=-1>{{$t('enu.addDoc.negative')}}</option>
                        <option value=2>{{$t('enu.docCatForm.isCathedra')}}</option>
                        <option value=3>{{$t('enu.docCatForm.isDecan')}}</option>
                        <option value=4>{{$t('enu.docCatForm.isRektor')}}</option>                        
                    </select>
                </b-col> -->
                <b-col sm="auto" md="12" >
                    <label for="docName">{{$t('enu.docForm.docName')}}</label>
                    <b-form-input
                        id="docName"
                        v-model="documentForm.docName"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.docName')"
                       
                    ></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="docNameRu">{{$t('enu.docForm.docNameRu')}}</label>
                    <b-form-input
                        id="docNameRu"
                        v-model="documentForm.docNameRu"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.docNameRu')"
                    ></b-form-input>
                </b-col>
                <!-- <b-col sm="auto" md="12" v-if="documentForm.docTypeIndex==-1">
                    <label for="docName">{{$t('enu.docForm.docNameNegative')}}</label>
                    <b-form-input
                        id="docName"
                        v-model="documentForm.docName"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.docName')"
                       
                    ></b-form-input>
                </b-col>
                <b-col sm="auto" md="12" v-if="documentForm.docTypeIndex==-1">
                    <label for="docNameRu">{{$t('enu.docForm.docNameRuNegative')}}</label>
                    <b-form-input
                        id="docNameRu"
                        v-model="documentForm.docNameRu"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.docNameRu')"
                    ></b-form-input>
                </b-col> -->
                <b-col sm="auto" md="12">
                    <label for="docUrlId">{{$t('enu.docList.chooseInfo')}}</label>
                    <select v-model="documentForm.docInfo" class="form-control">
                        <option value=0>{{$t('comboChooseText')}}</option>
                        <option value=1>{{$t('enu.info.url')}}</option> 
                        <option value=2>{{$t('enu.addDoc.file')}}</option>
                    </select>
                </b-col>
                <b-col sm="auto" lg="12" md="12" v-if="documentForm.docInfo==1">
                    
                    <label for="docUrlId">{{$t('enu.docForm.docUrl')}}</label>
                     <b-form-input
                        id="docUrl"
                        v-model="documentForm.docUrl"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.docUrl')"
                    ></b-form-input>
                     <label for="docUrlRu">{{$t('enu.docForm.docUrlRu')}}</label>
                     <b-form-input
                        id="docUrlRu"
                        v-model="documentForm.docUrlRu"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.docUrlRu')"
                    ></b-form-input>
                                        
                </b-col> 
               
                <b-col sm="auto" lg="12" md="12" v-if="documentForm.docInfo==2">
                    
                    <label for="docFiles">{{$t('enu.docForm.docFile')}}</label>
                     <b-form-input
                        id="docFiles"
                        v-model="documentForm.docUrl"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.docFile')"
                    ></b-form-input>
                     <label for="docFilesRu">{{$t('enu.docForm.docFileRu')}}</label>
                     <b-form-input
                        id="docFilesRu"
                        v-model="documentForm.docUrlRu"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.docFileRu')"
                    ></b-form-input>
                    
                    
                </b-col>
                 <b-col sm="auto" lg="12" md="12" >
                    
                    <label for="docWarning">{{$t('enu.documentForm.docWarning')}}</label>
                     <b-form-textarea
                        id="docWarning"
                        v-model="documentForm.docWarning"
                        
                        required
                        :placeholder="$t('enu.documentForm.docWarning')"
                    ></b-form-textarea>

                     <label for="docWarningRu">{{$t('enu.documentForm.docWarningRu')}}</label>
                     <b-form-textarea
                        id="docWarningRu"
                        v-model="documentForm.docWarningRu"
                        required

                        :placeholder="$t('enu.documentForm.docWarningRu')"
                    ></b-form-textarea>
                    
                    
                </b-col>  

            

                 <b-col lg="12">
                    <label for="subdivision">{{$t('enu.addDocument.subdivision')}}</label>
                    <select 
                    v-model="documentForm.subdivisionId" 
                    id="subdivisionId"   
                    class="form-control ">
                        
                        <option value=0>{{$t('comboChooseText')}}</option>
                        <option v-for="(sd,k) in subdivisions" :key="k" :value="sd.subdivisionId"> 
                             {{$i18n.locale()=='kz' ? sd.subdivisionName : sd.subdivisionNameRu}}    
                        </option>
                    </select>

                </b-col>                      


                 <b-col sm="auto" md="12">
                    <label for="docValueId">{{$t('enu.docList.chooseValue')}}</label>
                    <select v-model="documentForm.docType" class="form-control">

                        <option value=0>{{$t('comboChooseText')}}</option>
                        <option value=3>{{$t('enu.addDoc.formulaType')}}</option>                           
                        <!-- <option value=2>{{$t('enu.addDoc.san')}}</option> -->
                        <option value=1>{{$t('enu.addDoc.text')}}</option>
                    </select>
                </b-col>
                <b-col sm="auto" lg="12" md="12" v-if="documentForm.docType==3">
                    
                    <label for="formula">{{$t('enu.docForm.formula')}}</label>
                     <b-form-input
                        id="formula"
                        v-model="documentForm.formula"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.formula')"
                    ></b-form-input>
                     <label for="formulaRu">{{$t('enu.docForm.formulaRu')}}</label>
                     <b-form-input
                        id="formulaRu"
                        v-model="documentForm.formulaRu"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.formulaRu')"
                    ></b-form-input>
                    
                    
                </b-col>
                 <b-col sm="auto" lg="12" md="12" v-if="Number(documentForm.docType)==1 
                    || Number(documentForm.docType)==2">
                    <label for="maxValue">{{$t('enu.docCatList.maxPoint')}}</label>
                    <b-form-input
                        id="maxValue"
                        v-model="documentForm.maxValue"
                        type="number"
                        step="any" 
                        required
                        :placeholder="$t('enu.docCatList.maxPoint')"
                    ></b-form-input>

                    <!-- <label for="isTeam">{{$t('enu.docCatForm.chooseIsTeam')}}</label> -->
                    <!-- <b-form-checkbox
                        id="isTeam"
                        v-model="documentForm.isTeamF"
                    ></b-form-checkbox>     -->
                </b-col>
                <b-col sm="auto" lg="12" md="12" >
                    
                    <label for="canAddDocCount">{{$t('enu.docForm.canAddDocCount')}}</label>
                     <b-form-input
                        id="canAddDocCount"
                        v-model="documentForm.canAddDocCount"
                        type="text"
                        required
                        :placeholder="$t('enu.docForm.canAddDocCount')"
                    ></b-form-input>
                  
                </b-col>    
                 
                <b-col sm="auto" md="12">
                     <label for="teacherView">{{$t('enu.docForm.teacherView')}}</label>
                    <b-form-checkbox
                        id="teacherView"
                        v-model="documentForm.teacherView"
                    ></b-form-checkbox>    
                </b-col> 
                
                <b-col sm="auto" md="12">
                     <label for="negative">{{$t('enu.addDoc.negative')}}</label>
                    <b-form-checkbox
                        id="negative"
                        v-model="documentForm.negative"
                    ></b-form-checkbox>    
                </b-col> 
                                  
                
            </b-form-row>
            <b-button v-bind:disabled ="documentForm.blockId!=0 ? false:true" type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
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
    name : "AddDocument",
    props:['refreshRecordTable'],
    data(){
        return{
            documentForm:{
               blockId:0,
               dockId:0,
               docCatId : 0,
               docName : "",
               docNameRu:"",
               subdivisionName:"",
               subdivisionNameRu:"",
               subdivisionId:0,
               maxValue:0,
               isTeamF :false,
               isTeam:0,
               docType:0,
               docInfo:0,
               docTypeIndex:0,
               formula:"",
               formulaRu:"",
               docUrl:"",
               docUrlRu:"",
               docFiles:"",
               docFilesRu:"",
               canAddDocCount:0,
               teacherView:false,
               negative:false
              
            },
            blocks:[],
            docCats:[],
            subdivisions:[],
            selected:0,
           
            


        }
    },
    
    methods:{
        updateRecord(rData){
            
            this.documentForm=rData;
            if(!rData.docTypeIndex){
                this.documentForm.docTypeIndex= 0;
            }
            rData.isTeam==1 ? this.documentForm.isTeamF=true : this.documentForm.isTeamF=false;
            rData.teacherView==1 ?    this.documentForm.teacherView=true : this.documentForm.teacherView=false;
            rData.negative==1 ?    this.documentForm.negative=true : this.documentForm.negative=false;
            this.documentForm.maxValue = rData.maxPoint;
            this.documentForm.canAddDocCount = rData.canAddDocCount;
            this.$bvModal.show('documentModal');
        },

        submitForm(evt){
            evt.preventDefault();
            if(this.documentForm.teacherView){
                this.documentForm.teacherView=1;
            }
            else{
                this.documentForm.teacherView=0;
            }
            if(this.documentForm.negative){
                this.documentForm.negative=1;
            }
            else{
                this.documentForm.negative=0;
            }
            if(this.documentForm.isTeamF){
                this.documentForm.isTeam=1;
            }
            else{
                this.documentForm.isTeam=0;
            }
            if(this.documentForm.blockId==5  
                || this.documentForm.docCatId==5 ){

                this.$bvToast.toast(Vue.i18n.translate('system.error.chooseBlockOrDocCat'), {
                    variant:'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })
                return ;
            }
            if(this.documentForm.docType==0){
                alert("hate msj");
                return ;
            } 
            // alert(this.documentForm.teacherView);
            //console.log(this.documentForm);
            axios.post(apiDomain+'/admin/enu/kpi/postdocument',this.documentForm,{headers:getHeader()})
            .then(()=>{
                this.clearForm();
                this.$bvModal.hide('documentModal')
                this.refreshRecordTable();
            })
            .catch(error => {
                    //console.log(error.message)
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            ) 
            
        },
        onModalShow(){
            this.getRefs('block');
            this.getRefs('docCatForAdmin');
            this.getRefs('subdivision');
        },
        getRefs(refType){
            axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
                .then(response=>{
                    if(refType=='block'){
                        this.blocks=response.data;
                    }
                    if(refType=='docCatForAdmin'){
                       // alert(JSON.stringify(response.data));
                        this.docCats=response.data;
                    }
                    if(refType=='subdivision'){
                        //alert(JSON.stringify(response.data));
                        this.subdivisions=response.data;
                    }
                })
                .catch(() => {
                    //console.log(error.message)
                    //alert("server dr aldaa uuslee");
                }
            ) 
        },
        clearForm(){
            this.documentForm={
                blockId:0,
                dockId:0,
                docCatId : 0,
                docName : "",
                docNameRu:"",
                subdivisionName:"",
                subdivisionNameRu:"",
                maxValue:0,
                isTeamF:false,
                isTeam:0,
                formula:"",
                formulaRu:"",
                docType:0,
                docInfo:0,
                docTypeIndex:0,
                subdivisionId:0, 
                docUrl:"",
                docUrlRu:"",
                docFiles:"",
                docFilesRu:"",
                docWarning:"",
                docWarningRu:"",
                canAddDocCount:0,
                teacherView:false
             
            }
        }


    },
    created(){
        var vm = this;        

        EventBus.$on("updateDocument", (rData)=> vm.updateRecord(rData));
    }
    
    
}
</script>
<style scoped>

</style>