<template>
    <b-modal id="documentModal" :title="$t('system.newRecord')" hide-footer size="xl" @show="onModalShow" @hidden="clearForm">
        <b-form v-on:submit.prevent="submitForm">
            <b-form-row class="mb-3">                
                <b-col lg="12">
                    <b-alert variant="primary" show v-if="$i18n.locale()=='kz'" >
                        <span style="color: rgb(0, 102, 204);"><strong>Құрметті қолданушылар!</strong> </span><br>
                        <span style="color: rgb(0, 102, 204);">Сіз тек өзіңіз енгізген көрсеткіштерге ғана апелляциялық өтініш бере аласыз, басқа көрсеткіштер сізге көрінбейді!</span>
                    </b-alert>
                    <b-alert variant="primary" show v-if="$i18n.locale()=='ru'" >
                        <span style="color: rgb(0, 102, 204);"><strong>Уважаемые пользователи!</strong> </span><br>
                        <span style="color: rgb(0, 102, 204);">Вы можете подать апелляцию только по тем показателям, которые вы ввели, остальные показатели вам не будут видны!</span>
                    </b-alert>    
                </b-col>      
                <b-col sm="auto" md="12">
                    <label for="blockId">{{$t('enu.docCatList.chooseBlock')}}</label>
                    <select v-model="compForm.blockId" id="blockId" class="form-control">
                        <option value="0">{{$t('comboChooseText')}}</option>
                        <option v-for="(b,k) in blocks" :key="k" :value="b.blockId">
                            {{$i18n.locale()=='kz' ? b.blockName : b.blockNameRu}}
                        </option>
                    </select>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="docCatId">{{$t('enu.docList.chooseDocCat')}}</label>
                    <select v-model="compForm.docCatId" id="docCatId" class="form-control">
                        <option value="0">{{$t('comboChooseText')}}</option>
                        <option v-for="(dc,k) in docCats.filter(d=>d.blockId==compForm.blockId)" :key="k" :value="dc.docCatId">
                            {{$i18n.locale()=='kz' ? dc.docCatName : dc.docCatNameRu}}
                        </option>
                    </select>
                </b-col>

                <b-col lg="12">
                    <label id="docId">{{$t('enu.docForm.docNamesel')}}</label>
                        
                    <list-select v-if="lang=='kz'"
                        :list="docs.filter(d=>d.docCatId==compForm.docCatId)"
                        :selected-item="selectedDoc"                                    
                        :placeholder="$t('enu.docForm.docName')"                                    
                        option-value="docId"
                        option-text="docName"
                        @select="selectDocument" 
                    >
                    </list-select >
                        
                    <list-select v-if="lang=='ru'"
                        :list="docs.filter(d=>d.docCatId==compForm.docCatId)"
                        :selected-item="selectedDoc"
                        :placeholder="$t('enu.docForm.docNameRu')"
                        option-value="docId"
                        option-text="docNameRu"
                        @select="selectDocument"
                    >
                    </list-select> 
                    
                </b-col>
                <b-col lg="12">
                    <label for="subdivision">{{$t('enu.addDocument.subdivision')}}</label>
                    <select 
                    v-model="compForm.subdivisionId" 
                    @change="checkSubdivision" 
                    required                  
                    id="subdivisionId"   
                    class="form-control ">                        
                        <option value=0>{{$t('comboChooseText')}}</option>
                        <option v-for="(sd,k) in subdivisions" :key="k" :value="sd.subdivisionId"> 
                             {{$i18n.locale()=='kz' ? sd.subdivisionName : sd.subdivisionNameRu}}    
                        </option>
                    </select>
                </b-col>    
               
                <b-col sm="auto" lg="12" md="12" >                    
                    <label for="docWarning">{{$t('enu.addDoc.description')}}</label>
                     <b-form-textarea
                        id="docWarning"
                        v-model="compForm.comment"                        
                        required
                        :placeholder="$t('enu.addDoc.description')"
                    ></b-form-textarea> 
                </b-col> 
               <b-col sm="auto" lg="12" md="12" >                                                                                   
                    <label for="docfile">{{$t('enu.teacherDocForm.warning')}}</label> 
                    <b-form-file                                                                                                                             
                        class="mt-2" size="sm"                                                 
                        slot="file-name"                                                 
                        v-model="compForm.compFile"
                        :state="Boolean(compForm.compFile)"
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
                
            </b-form-row>
            <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
            <b-button type="reset" variant="danger">{{$t('system.cancelButtonText')}}</b-button>
        </b-form>    
    </b-modal>
</template>

<script>
import {apiDomain,getHeader,getMultipartHeader} from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import {EventBus} from '@/EventBus.js';
import { ListSelect } from 'vue-search-select';
export default {
    name : "AddDocToComplaint",
    props:['refreshRecordTable'],
    components:{
        ListSelect
    },
    data(){
        return{
            compForm:{
                subdivisionId : 0,
                blockId:0,
                docCatId:0,
                docId:0,
                docCatName :"",
                docName : "",
                comment :"",
                compFile:null,
               
            },

            blocks:[],
            docCats:[],
            docs:[],
            subdivisions:[],           
            selectedDoc:{},

        }
    },
    
    methods:{
        
        selectDocument(selectedItem){          
            const docId=selectedItem.docId;  
            this.compForm.docId=docId;
            this.selectedDoc=selectedItem;         
        },
        
        checkSubdivision(){ 
            if(this.selectedDoc.subdivisionId!=this.compForm.subdivisionId){               
                this.compForm.subdivisionId=0;
                this.$bvToast.toast( Vue.i18n.translate('enu.addCopmlaint.subdivisionNotEqual'),{
                    variant:'success',
                    toaster: 'b-toaster-top-center',
                    position:'center',
                    title: Vue.i18n.translate('enu.addDoc.docwarning'),
                    autoHideDelay: 10000
                })  

            }

        },
        
        submitForm(evt){
            if(this.compForm.blockId==0){
                this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
                    variant:'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })    
                return ;  
            }
            if(this.compForm.docCatId==0){
                this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
                    variant:'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })    
                return ;  
            }
            if(this.compForm.docId==0){
                this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
                    variant:'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })    
                return ;  
            }
            if(this.compForm.subdivisionId==0){
                this.$bvToast.toast(Vue.i18n.translate('enu.teacherDocForm.fillAllError'), {
                    variant:'danger',
                    title: Vue.i18n.translate('system.errorTitle'),
                    autoHideDelay: 5000
                })    
                return ;  
            }
            evt.preventDefault(); 
            var formData = new FormData();
            if(this.compForm.compFile!=null){
                let checker = this.compForm.compFile.name.split(".");
                if(checker.length!=2){
                    this.$bvToast.toast(Vue.i18n.translate('wrongFile'), {
                        toaster:'b-toaster-top-center',
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000,
                        solid: true, // Ensures the toast has a solid background for styling
                        appendToast: true, // Allows appending custom content to the toast
                        // Add custom style for the text (you can adjust the 'font-size' property)
                        toastClass: 'custom-toast-style',
                      
                    })   
                    return ;
                }
            }

            formData.append("compFile", this.compForm.compFile);
            formData.append("compForm",JSON.stringify(this.compForm));
            this.overlayShow=true;  
            let endPointUrl = this.compForm.compFile!=null ?  apiDomain+'/admin/enu/kpibuisness/postteacherdocument1' : apiDomain+'/admin/enu/kpibuisness/postteacherdocumentnofile1';           
             axios.post(endPointUrl,formData,{headers:getMultipartHeader()})

            .then(()=>{
                this.clearForm();
                this.$bvModal.hide('documentModal')   
                // console.log(clearForm()) ;             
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
            this.getRefs('docCat');
            this.getRefs('docForComplaint');
            this.getRefs('subdivision');
        },
        getRefs(refType){
            axios.post(apiDomain+'/admin/enu/ref/getdatalist',{refType:refType},{headers:getHeader()})
                .then(response=>{
                    if(refType=='block'){
                        this.blocks=response.data;
                    }
                    if(refType=='docCat'){
                       // alert(JSON.stringify(response.data));
                        this.docCats=response.data;
                    }
                    if(refType=='docForComplaint'){
                        //alert(JSON.stringify(response.data));
                        this.docs=response.data;                        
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
            this.compForm={
                subdivisionId : 0,
                blockId:0,
                docCatId:0,
                docId:0,
                docCatName :"",
                docName : "",
                comment :"",
                compFile:null,
                   
            },
            this.selectedDoc={};
        }

    },
    created(){
        var vm = this;        
        EventBus.$on("updateDocument", (rData)=> vm.updateRecord(rData));
    },
    computed:{
        lang:function(){
            return Vue.i18n.locale();
        }
    }   
    
    
}
</script>
<style scoped>
      
</style>