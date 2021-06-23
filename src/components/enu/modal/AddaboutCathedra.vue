<template>
    <b-modal id="cathmodal" :title="$t('about.department.info')" hide-footer >
        <b-form v-on:submit.prevent="submitForm">
            <b-form-row class="mb-3">
                
                <b-col sm="auto" md="12">
                    <label for="cathedraCount">{{$t('enu.teacherDocList.countProfessor')}}</label>
                    <b-form-input
                        id="cathedraCount"
                        v-model="cathForm.countProfessor" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>
                <b-col sm="auto" md="12">
                    <label for="countLowerCathedra">{{$t('enu.teacherDocList.ProfessorPercent')}}</label>
                    <b-form-input
                        id="countLowerCathedra"
                        v-model="cathForm.professorPercent" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col> 
               
                <b-col sm="auto" md="12">
                    <label for="countLowerCathedra">{{$t('enu.teacherDocList.scinsePercent')}}</label>
                    <b-form-input
                        id="countLowerCathedra"
                        v-model="cathForm.scinsePercent" 
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>                             
                <b-col sm="auto" md="12">
                    <label for="levelOfEducation">{{$t('enu.teacherDocList.levelOfEducation')}}</label>
                    <b-form-input
                        id="levelOfEducation"
                        v-model="cath.levelOfEducation"
                        type="text"
                        required
                        
                    ></b-form-input>
                </b-col>
                 <b-col sm="auto" md="12">
                    <label for="bachelor">{{$t('enu.teacherDocList.bachelor')}}</label>
                    <b-form-input
                        id="bachelor"
                        v-model="cathForm.bachelor" 
                        type="text"
                        required
                       
                    ></b-form-input>
                </b-col>
                  <b-col sm="auto" md="12">
                    <label for="magister">{{$t('enu.teacherDocList.magister')}}</label>
                    <b-form-input
                        id="magister"
                        v-model="cathForm.magister"
                        type="text"
                        required
                     
                    ></b-form-input>
                </b-col>
                 <b-col sm="auto" md="12">
                    <label for="doctoral">{{$t('enu.teacherDocList.doctoral')}}</label>
                    <b-form-input
                        id="doctoral"
                        v-model="cathForm.doctoral"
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
    name : "AddaboutCathedra",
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
            this.cathFormrefType="cathedraInfo";
            this.cathFormrefId=userId;
            this.cathForm.countProfessor=rData.countProfessor;
            this.cathForm.professorPercent=rData.professorPercent;
            this.cathForm.scinsePercentt=rData.scinsePercent;
            this.cathForm.levelOfEducation=rData.levelOfEducation;
            this.cathForm.bachelor=rData.bachelor;
            this.cathForm.magister=rData.magister;
            this.cathForm.doctoral=rData.doctoral;
            this.$bvModal.show('cathmodal');
        },

        hideModal() {
            //alert("hide detected");
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();
        },
        clearForm(){
           this.cathForm={  
            refType:"cathedrainfo",
            refId:0,                  
            countProfessor:"",
            professorPercent:"",
            scinsePercent:"",
            levelOfEducation:"",
            bachelor:"",
            magister:"",
            doctoral:""        
            
            }
        },

        submitForm(evt){
            evt.preventDefault();           
            

            axios.post(apiDomain+'/admin/enu/ref/cathinfo/',this.cathForm,{headers:getHeader()})
            .then(()=>{
            
                this.$bvModal.hide('cathmodal')                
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

        EventBus.$on("updateInfoCath", (rData)=> vm.updateRecord(rData));
    }

   
}
</script>
