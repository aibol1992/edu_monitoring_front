<template>
    <b-modal id="depmodal" :title="$t('about.department.info')" hide-footer >
        <b-form v-on:submit.prevent="submitForm">
            <b-form-row class="mb-3">
                
                <b-col sm="auto" md="12">
                    <label for="cathedraCount">{{$t('enu.teacherDocList.cathedraCount')}}</label>
                    <b-form-input
                        id="cathedraCount"
                        v-model="depForm.cathedraCount" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="countLowerCathedra">{{$t('enu.teacherDocList.countLowerCathedra')}}</label>
                    <b-form-input
                        id="countLowerCathedra"
                        v-model="depForm.countLowerCathedra" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>               
                <b-col sm="auto" md="12">
                    <label for="levelOfEducation">{{$t('enu.teacherDocList.levelOfEducation')}}</label>
                    <b-form-input
                        id="levelOfEducation"
                        v-model="depForm.levelOfEducation"
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>
                 <b-col sm="auto" md="12">
                    <label for="bachelor">{{$t('enu.teacherDocList.bachelor')}}</label>
                    <b-form-input
                        id="bachelor"
                        v-model="depForm.bachelor" 
                        type="text"
                        required
                       
                    ></b-form-input>
                </b-col>
                  <b-col sm="auto" md="12">
                    <label for="magister">{{$t('enu.teacherDocList.magister')}}</label>
                    <b-form-input
                        id="magister"
                        v-model="depForm.magister"
                        type="text"
                        required
                     
                    ></b-form-input>
                </b-col>
                 <b-col sm="auto" md="12">
                    <label for="doctoral">{{$t('enu.teacherDocList.doctoral')}}</label>
                    <b-form-input
                        id="doctoral"
                        v-model="depForm.doctoral"
                        type="text"
                        required
                     
                    ></b-form-input>
                </b-col>
                
            </b-form-row>
            <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
            <b-button type="reset" variant="danger">{{$t('system.cancelButtonText')}}</b-button>
        </b-form>    
    </b-modal>
</template>



<script>
import {apiDomain,getHeader} from "@/config/config";
import {EventBus} from '@/EventBus.js';
import axios from 'axios';
import Vue from "vue";

export default {
    name : "AddaboutDepartament",
    props:['refreshRecordTable'],

    data(){
        return{
            depForm:{
                refType:"departmentinfo",
                refId:0,
               cathedraCount:"",
               countLowerCathedra:"",
               levelOfEducation:"",
               bachelor:"",
               magister:"",
               doctoral:""            
            },
            defInfos:[]
           
        }
    },


    methods:{
        updateRecord(rData){
            this.depForm.refType="departmentInfo";
            this.depForm.refId=userId;
            this.depForm.cathedraCount=rData.cathedraCount;
            this.depForm.countLowerCathedra=rData.countLowerCathedra;
            this.depForm.levelOfEducation=rData.levelOfEducation;
            this.depForm.bachelor=rData.bachelor;
            this.depForm.magister=rData.magister;
            this.depForm.doctoral=rData.doctoral;
            this.$bvModal.show('depmodal');
        },

        hideModal() {
            //alert("hide detected");
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();
        },
        clearForm(){
           this.depForm={  
            refType:"departmentinfo",
            refId:0,                  
            cathedraCount:"",
            countLowerCathedra:"",
            levelOfEducation:"",
            bachelor:"",
            magister:"",
            doctoral:""        
            
            }
        },

        submitForm(evt){
            evt.preventDefault();           
            

            axios.post(apiDomain+'/admin/enu/ref/depinfo/',this.depForm,{headers:getHeader()})
            .then(()=>{
            
                this.$bvModal.hide('depmodal')                
                this.clearForm();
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
                    
            
        }
      
    },
    created(){
        var vm = this;

        EventBus.$on("updateInfoDep", (rData)=> vm.updateRecord(rData));
    }

   
}
</script>
