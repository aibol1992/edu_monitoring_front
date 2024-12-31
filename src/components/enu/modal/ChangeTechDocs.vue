<template>
    <b-modal id="modalCh" :title="$t('system.newRecord')" hide-footer  size="huge" >
       
        <b-overlay :show="overlayShow" rounded="sm">
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3">                  
                   55555
                    <b-col sm="auto" md="12"> 
                        <b-row>              
                     
                            <b-col lg="6">
                                <label for="blockId">{{$t('enu.docCatList.chooseBlock')}}</label>
                                <select @change="docChange('block')" class="form-control-sm w-100" id="blockId"
                                    v-model="teacherForm.docDetails.blockId">
                                    <option value=0>{{$t('comboChooseText')}}</option>
                                    <option v-for="(b,k) in blocks" :key="k" :value="b.blockId">
                                        {{$i18n.locale()=='kz' ? b.blockName : b.blockNameRu}}
                                    </option>
                                </select>
                            </b-col>    
                            <b-col lg="6">
                                <label for="docCatId">{{$t('enu.docList.chooseDocCat')}}</label>
                                <select @change="docChange('docCat')" 
                                    v-model="teacherForm.docDetails.docCatId" id='docCatId' class="form-control-sm w-100">
                                    <option value=0>{{$t('comboChooseText')}}</option>
                                    <option v-for="(dc,k) in docCats.filter(d=>d.blockId==teacherForm.docDetails.blockId )" :key="k" :value="dc.docCatId">
                                        {{$i18n.locale()=='kz' ? dc.docCatName : dc.docCatNameRu}}
                                    </option>
                                </select>
                            </b-col> 

                            <b-col lg="12">
                                <label id="docId">{{$t('enu.docForm.docNamesel')}}</label>
                                 
                                <list-select v-if="lang=='kz'"
                                    :list="docs.filter(d=>d.docCatId==teacherForm.docDetails.docCatId)"
                                    :selected-item="selectedDoc"
                                    :placeholder="$t('enu.docForm.docName')"
                                    option-value="docId"
                                    option-text="docName"
                                    @select="selectDocument" 
                                >
                                </list-select >
                                    
                                <list-select v-if="lang=='ru'"
                                    :list="docs.filter(d=>d.docCatId==teacherForm.docDetails.docCatId)"
                                   :selected-item="selectedDoc"
                                    :placeholder="$t('enu.docForm.docNameRu')"
                                    option-value="docId"
                                    option-text="docNameRu"
                                    @select="selectDocument"
                                >
                                </list-select> 
                               
                            </b-col>

                            <b-col lg="12" class="pt-3">
                                
                                 <b-alert variant="warning" show v-if="selectedDoc.docId>0" >
                                    <span> {{$t('enu.teacherDocList.agreesubdivision')+':' }} 
                                        <strong>{{  $i18n.locale()=='kz' ? selectedDoc.subdivisionName : selectedDoc.subdivisionNameRu }} </strong> </span><br>                                 
                                                
                                  </b-alert>           
                                        
                            </b-col> 
                            
                            <b-col lg="12" class="pt-3">
                                
                                <b-alert variant="primary" show v-if="selectedDoc.docId>0" >
                                 
                                    <span> {{$t('enu.teacherForm.successDoc')+':' }} 
                                    <strong>{{  $i18n.locale()=='kz' ? selectedDoc.docUrl : selectedDoc.docUrlRu }} </strong> </span><br>
                                         
                                </b-alert>           
                                        
                            </b-col> 

                            <b-col lg="12" class="pt-3">
                                
                                <b-alert variant="primary" show v-if="formulaValue" >
                                 
                                    <span> {{$t('enu.teacherForm.yourAddedValue')+':' }} 
                                    <strong>{{formulaValue}} </strong> </span><br>
                                         
                                </b-alert>           
                                        
                            </b-col> 
                             
                            <b-col lg="12">

                                <b-row>
                                     
                                    <b-col lg="6" v-for="(p,pi) in parameters" :key="pi">
                                        
                                        <label class="w-100">{{p.name.replace("{","").replace("}","")}}</label>
                                        <input required  type="number" min="0" class="form-control" v-model=p.value>                                        

                                    </b-col> 
                                    <b-col sm="auto" md="12" >
                                        <label for="docDetail">{{$t('enu.teacherDocForm.shortDescription')}}</label>
                                        <b-form-textarea

                                            id="docDetail"
                                            v-model="teacherForm.description"
                                            :placeholder="$t('enu.teacherDocForm.shortDescription')"
                                        ></b-form-textarea>
                                    </b-col>
                                    <b-col lg="12" class="mb-3">
                                         <label for="docDetail">{{$t('enu.comment.agreetext')}}</label>                    
                                        <textarea  
                                            class="form-control" 
                                            :placeholder="$t('enu.comment.agreetext')"  
                                            id="floatingTextarea"
                                            v-model="teacherForm.expertComment" 
                                            required 
                                                                                        
                                        ></textarea>
                                                                    
                                    </b-col>        
                                    
                                    <b-col lg="6" class="pt-4" >                                                                                   
                                            <label for="docfile">{{$t('enu.teacherDocForm.warning')}}</label> 
                                        <b-form-file 
                                                                                                                                                                    
                                            class="mt-2" size="sm"                                                 
                                            slot="file-name"                                                 
                                            v-model="teacherForm.docDetails.docFile"
                                            :state="Boolean(teacherForm.docDetails.docFile)"
                                            :placeholder="$t('enu.teacherDocForm.chooseFile')"
                                            :drop-placeholder="$t('enu.teacherDocForm.dropHere')">                             
                                        
                                            <template slot="file-name" slot-scope="{ names }">
                                                <b-badge variant="secondary">{{ names[0] }}</b-badge>
                                                <b-badge v-if="names.length > 1" variant="secondary" class="ml-1">
                                                + {{ names.length - 1 }} файл
                                                </b-badge>
                                            </template>
                                            
                                        </b-form-file>
                                                                                    
                                    </b-col>

                                    <b-col lg="" v-if="docs.filter(d=> d.isTeam==1 && parseInt(d.docId)==parseInt(this.selectedDoc.docId)).length>0">

                                        <label for="teamCount">{{$t('enu.teacherForm.teamInputMsg')}}</label>
                                        <b-form-input
                                            id="teamCount"
                                            v-model="teacherForm.docDetails.teamCount"
                                            type="number"
                                            class="form-control"
                                            min=1
                                            :placeholder="$t('enu.teacherForm.teamInputMsg')"
                                        ></b-form-input>    
                                    </b-col>

                                    
                                </b-row>
                            </b-col>                         
                            
                        </b-row>
                    </b-col>
                </b-form-row>
                <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
                <b-button v-if="teacherForm.docDetails.blockId>0" type="reset" variant="danger">{{$t('system.cancelButtonText')}}</b-button>
                
            </b-form>  
        </b-overlay>  
    </b-modal>
</template>

<script>
import {apiDomain,getHeader,getMultipartHeader} from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import {EventBus} from '@/EventBus.js';
import { ListSelect } from 'vue-search-select';
export default {
    name : "ChangeTechDocs",

    props:['refreshRecordTable'],
    components:{
        ListSelect
    },
    data(){
        return{
            teacherForm:{
                
                relId : 0,
                description :"",
                descriptionRu :"",
                expertComment:"" ,               
                docDetails:{
                    userId :0,
                    isExpert:1,                    
                    docCatId:0,
                    docId:0, 
                    blockId:0,                   
                    teamCount:1,
                    maxBall:0,
                    formula:"",
                    formulaRu:"",
                    docUrl:"",
                    docUrlRu:"",
                    docFiles:"",
                    docFilesRu:"",
                    docFile:null,
                    docWarning:"",
                    docWarningRu:"",
                    userName:"",
                    teacherDocRelId:0,
                 
                    
                }

            },
            blocks:[],
            docCats:[],
            docs:[],           
            docCountInformation:null,
            overlayShow:false,
            selectedDoc:{},
            parameters: [],
            update:1,
            formulaValue:"",

        }
        
    },    

    methods:{

        getTwoOfDoc(docName){
            try{                
                let mainArr=docName;
                return mainArr;
            }
            catch(err){
                alert(err.Message)
                return "nodocs";
            }
        },
        selectDocument(selectedItem){
             
             let selectDocs = this.getTwoOfDoc(selectedItem.docId);                      
             if (selectDocs!="nodocs"){
             axios.post(apiDomain+'/admin/enu/kpibuisness/checkdocument',{"selectDocs":selectDocs,"eventType":this.update},{headers:getHeader()})
             .then(res=>{
                 if(res.data=="no"){
                     // alert(JSON.stringify(selectedItem))
                     this.selectedDoc=selectedItem;
                     if (selectedItem.docType == 3){                        
                         if (Vue.i18n.locale()=='kz'){
                             this.getParametersOfFormula(selectedItem.formula);
                         }
                         else{
                             this.getParametersOfFormula(selectedItem.formulaRu);
                         }                                            
                     }                        
                     else{   
                         this.parameters = [];
                     }
                     this.selectedDoc.formula=selectedItem.formula;
                     this.selectedDoc.formulaRu=selectedItem.formulaRu; 
                     this.selectedDoc.docType=selectedItem.docType;    
                 }
                 if(res.data=="yes"){                        
                     this.$bvToast.toast( Vue.i18n.translate('enu.teacherDocForm.fileRepeatError'),                        
                     {
                         variant:'danger',
                         position:'center',
                         title: Vue.i18n.translate('system.errorTitle'),
                         autoHideDelay: 4000
                     })    
                      return ;    
                 }
                 
             })
             .catch(err=>{
                  alert("server error "+JSON.stringify(err));
             })  
         }
         else{
             alert("something went wrong");
         }
         
     },          
       
        docForm(rData){
            //  alert(JSON.stringify(rData));                       
            this.docCountInformation=null;
            this.selectedDoc={};        
            this.teacherForm.docDetails.blockId=rData.item.blockId;
            this.teacherForm.docDetails.teacherDocRelId=rData.item.teacherDocRelId;   
            this.teacherForm.docDetails.userName=rData.item.userName;                         
            this.teacherForm.docDetails.docCatId=rData.item.docCatId;            
            // this.teacherForm.docDetails.isExpert=rData.isExpert;          
            this.formulaValue=rData.item.formula;                  
            this.teacherForm.description=rData.item.techdescription;                                     
            this.selectedDoc=this.docs.filter(d=>d.docId==rData.item.docId)[0];
            this.teacherForm.docDetails.docFile=[];
            if(rData.item.docType==3){
                if (Vue.i18n.locale()=='kz'){
                    this.getParametersOfFormula(rData.item.formulaDoc);
                }
                else{
                    this.getParametersOfFormula(rData.item.formulaDocRu);
                } 
            }
            this.$bvModal.show('modalCh');
        },


        getParametersOfFormula(formula) {
            this.parameters = [];
            let pattern = /\{(.*?)\}/g
            let matches  = formula.matchAll(pattern);
            let arr = Array.from(matches, m => m[0]);
            arr.forEach(element => 
                this.parameters.push({ name : element, value : 0})  
                
            );
            
            this.parameters.forEach(param => 
                formula = formula.replace(param.name,param.value)
                
                
            );
            
        },        
    
        docChange(type){
            //alert("doc has changed");
            if(type=='block'){
                if(parseInt(this.teacherForm.docDetails.blockId)==0){
                    this.teacherForm.docDetails.docCatId=0;
                    this.selectedDoc={

                    };
                }
            }
            if(type=='docCat'){
                
                if(parseInt(this.teacherForm.docDetails.docCatId)==0){
                    this.selectedDoc={};
                }
                else{
                    this.getDocCountInformation(parseInt(this.teacherForm.docDetails.docCatId));
                    this.selectedDoc={};
                }
            }
            
        },                
        
        getRefs(refType){
           
            axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
                .then(response=>{
                    if(refType=='block'){
                       this.blocks=response.data;
                        // alert(JSON.stringify(response.data));
                    }
                    if(refType=='docCat'){
                        //alert(JSON.stringify(response.data));
                        this.docCats=response.data;
                    }
                    if(refType=='docForExpert'){
                         //alert(JSON.stringify(response.data));
                        this.docs=response.data;
                    }
                    
                })
                .catch(() => {
                    //console.log(error.message)
                    //alert("server dr aldaa uuslee");
                }
            ) 
        },

        submitForm(evt){
            
            evt.preventDefault();

            if(!this.selectedDoc.docId || parseInt(this.selectedDoc.docId)==0){
                 this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
                    variant:'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })    
                return ;    
            }
            this.teacherForm.docDetails.docId=this.selectedDoc.docId;  
            if(parseInt(this.teacherForm.docDetails.blockId)==0
                || parseInt(this.teacherForm.docDetails.docCatId)==0 
                || parseInt(this.teacherForm.docDetails.docId)==0
             ){
                this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
                    variant:'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })    
                return ;
             }
          
            var formData = new FormData();
            
            if(this.teacherForm.docDetails.docFile.name){
               
                let checker = this.teacherForm.docDetails.docFile.name.split(".");

                if(checker.length!=2){
                    this.$bvToast.toast(Vue.i18n.translate('wrongFile'), {
                        toaster:'b-toaster-top-center',
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000,
                      
                    })   
                    return ;
                }
            }
            this.docFr

            this.teacherForm.docDetails.docType = this.selectedDoc.docType;
            if (this.selectedDoc.docType == 3) {
                //alert(JSON.stringify(this.selectedDoc));
                if(Vue.i18n.locale()=='kz')
                    this.teacherForm.docDetails.formula = this.selectedDoc.formula;
                if(Vue.i18n.locale()=='ru')
                    this.teacherForm.docDetails.formula = this.selectedDoc.formulaRu;         

                    this.parameters.forEach(parameter => {
                    this.teacherForm.docDetails.formula = this.teacherForm.docDetails.formula.replace(parameter.name, parameter.value);
                    
                    });
            }

            formData.append("docFile", this.teacherForm.docDetails.docFile);
            formData.append("docDetails",JSON.stringify(this.teacherForm));
            this.overlayShow=true;  
            let endPointUrl = this.teacherForm.docDetails.docFile.name ? apiDomain+'/admin/enu/expert/changeTechDocument' :
                apiDomain+'/admin/enu/expert/changeTechDocumentNoFile'; 
            // alert(endPointUrl);
            axios.post(endPointUrl,formData,{headers:getMultipartHeader()})
            .then((response)=>{
                // alert("came here");
               
                let alertMsg = Vue.i18n.translate('system.successMsg');
                let r=response.data;
                
                if(r=='success'){
                    this.$bvToast.toast(alertMsg, {
                        variant:'success',
                        title: Vue.i18n.translate('system.successTitle'),
                        autoHideDelay: 5000                       
                    });
                    this.$bvModal.hide('modalCh')
                    this.teacherForm={
                        relId : 0,
                        description : "",
                        descriptionRu : "",
                        expertComment:"",
                        docDetails:{
                            userId :0,
                            isExpert:1,
                            userName:"",
                            blockId:0,
                            docCatId:0,
                            docId:0,
                            docFile:[],
                            teamCount:1,
                            maxBall:0,
                            teacherForm:"",  
                            teacherDocRelId:0,
                                               
                            
                        },
                        
                    },
                    this.docCountInformation=null;
                    this.selectedDoc={};
                    this.overlayShow=false;
                }
                else{
                    let errorType=response.errorType;
                    let errorMsg =  null;       
                    if(errorType=='maxFileSize'){
                        errorMsg=Vue.i18n.translate('enu.teacherForm.networkOrFileError');
                    }
                    if(errorType=='noExtension'){
                        errorMsg=Vue.i18n.translate('enu.teacherForm.incorrectFileError');
                    }
                    if(errorType=='catFull'){
                        errorMsg=Vue.i18n.translate('enu.teacherDocForm.rowWarnMsg');
                    }

                    this.$bvToast.toast(errorMsg, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
                
                this.refreshRecordTable();
                this.$bvModal.hide('modal')
            })
            .catch(() => {
                    this.overlayShow=false;
                    //console.log(error.message)
                    this.$bvToast.toast(Vue.i18n.translate('enu.teacherForm.networkOrFileError'), {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            ) 
        },       

    },
  
    created(){
        this.getRefs('block');           
        this.getRefs('docCat');
        this.getRefs('docForExpert');

        var vm = this;
        EventBus.$on("docUpdate", (rData)=> vm.docForm(rData));
      
    },
    computed:{
        lang:function(){
            return Vue.i18n.locale();
        },
      
    }
     
    
}
</script>

<style>
    @media (min-width: 992px) { .modal .modal-huge { max-width: 90% !important; width: 95% !important;; } } 
    .custom-file-input:lang(en) ~ .custom-file-label::after {
        content: 'Файл';
    }
   select {
    max-width: 100%;
    white-space: normal;
    /* For Firefox: */
    text-overflow: ellipsis;
}
</style>