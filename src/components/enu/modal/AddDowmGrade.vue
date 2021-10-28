<template>
    <b-row>

        <b-modal ref="downModal" :title="$t('enu.comment.downgrade')"  hide-footer >                  
            
                                         
              

            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3" >
                    <b-col lg="12" mb-3 v-for="(p,pi) in parameters" :key="pi">
                                         
                        <label class="w-100">{{p.name.replace("{","").replace("}","")}}</label>
                        <input required  type="number" min="0" class="form-control" v-model=p.value>                                        

                    </b-col>  
                    <br>   
                    <br> 
                    <br>   
                    <br>   
                    <b-col lg="12" class="mb-3">                    
                        <textarea  
                            class="form-control" 
                            :placeholder="$t('enu.comment.downgrade')"  
                            id="floatingTextarea"
                            v-model="addDownDocForm.agreeComment"                                                  
                        ></textarea>
                                                    
                    </b-col>                
                </b-form-row>
                <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button> 
            </b-form>

        </b-modal>

        
    </b-row>
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import {EventBus} from '@/EventBus.js';
export default {
    name : "AddDownGrade",
    props:['refreshRecordTable'],
    data(){
        return{
            addDownDocForm:{
               agreeComment : "",             
               docId: 0,
               isAgree:0,
               formula:"",
               userId:""
            },
            docs:[],
            parameters: []
        }

    },
    
    methods:{
        addDowmConfirm(docId,isAgree,formula,userId){
            // alert(docId)
            // console.info(this.addDownDocForm);
            this.addDownDocForm.docId=docId;
            this.addDownDocForm.isAgree=isAgree;
            this.addDownDocForm.formula=formula;
            this.addDownDocForm.userId=userId;
            this.getParametersOfFormula(formula);
            this.$refs['downModal'].show();
            
        },
        
        clearForm(){
            this.addDownDocForm={
               agreeComment : "",            
               docId: 0,
               isAgree:0,
               formula:"",
               userId:""
              
            }
        },
       
     
    
        

        submitForm(evt){
            evt.preventDefault();
           
            if(Number(this.addDownDocForm.docId)>0){ // haiken kunde bir document tandalu kerer
                this.parameters.forEach(parameter => {
                    this.addDownDocForm.formula = this.addDownDocForm.formula.replace(parameter.name, parameter.value);
                });
                // alert(JSON.stringify(this.addDownDocForm));
                axios.post(apiDomain+'/admin/enu/kpibuisness/postexpertdowngrade',this.addDownDocForm,{headers:getHeader()})
                .then(()=>{
                
                    this.$refs['downModal'].hide()
                    this.clearForm();
                    this.refreshRecordTable();
                })
                .catch(error => {
                        
                        this.$bvToast.toast(error.message, {
                            variant:'danger',
                            title: Vue.i18n.translate('system.errorTitle'),
                            autoHideDelay: 5000
                        })
                    }
                ) 
            }
            
            
        },
        getParametersOfFormula(formula) {
            // alert(formula);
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
        }
        
    
    },
    created(){

        var vm = this;
        EventBus.$on("addDowmConfirm", (docId,isAgree,formula,userId)=>{vm.addDowmConfirm(docId,isAgree,formula,userId)} );
    }
    
    
}
</script>



