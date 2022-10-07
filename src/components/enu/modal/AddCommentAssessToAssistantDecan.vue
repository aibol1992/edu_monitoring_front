<template>
    <b-row>
        <b-modal id="assAgreeModal" :title="$t('system.newComment')"  hide-footer >
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3" >
                          22222  
                    <b-col lg="12" class="mb-3">                    
                        <textarea  
                            class="form-control" 
                            :placeholder="$t('enu.comment.agreetext')"  
                            id="floatingTextarea"
                            v-model="commentForm.agreeComment"                                                  
                        ></textarea>
                                                    
                    </b-col>                
                </b-form-row>

                <b-button type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
                    
            </b-form>

        </b-modal>

        <b-modal id="assDesagreeModal" :title="$t('system.newComment')" hide-footer >
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3">
                            
                    <b-col lg="12" class="mb-4">                    
                        <textarea 
                            class="form-control" 
                            :placeholder="$t('enu.comment.desagreetext')" 
                            id="floatingTextarea"
                            v-model="commentForm.disAgreeComment"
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
    name : "AddCommentAssessToAssistantDecan",
    props:['refreshRecordTable'],
    data(){

        return{
            commentForm:{
               agreeComment : "",
               disAgreeComment:"",
               teacherDocRelId: 0,
               isAgree:0
            }
        }

    },
    methods:{
        changeAssitantConfirm(teacherDocRelId,isAgree){
            alert(teacherDocRelId,isAgree);
            this.commentForm.teacherDocRelId=teacherDocRelId;
            this.commentForm.isAgree=isAgree;
            isAgree==1 ? this.$bvModal.show('assAgreeModal') : this.$bvModal.show('assDesagreeModal');
        },
        
        clearForm(){
            this.commentForm={
               agreeComment : "",
               disAgreeComment:"",
               teacherDocRelId: 0,
               isAgree:0
              
            }
        },

        submitForm(evt){
            evt.preventDefault();
           
            if(Number(this.commentForm.teacherDocRelId)>0){ // haiken kunde bir document tandalu kerer

                axios.post(apiDomain+'/admin/enu/kpibuisness/postexpertcomment',this.commentForm,{headers:getHeader()})
                .then(()=>{
                
                    this.$bvModal.hide('assAgreeModal')                   
                    this.$bvModal.hide('assDesagreeModal')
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
        
    
    },
    created(){

        var vm = this;
        EventBus.$on("changeAssistantConfirm", (teacherDocRelId,isAgree)=> vm.changeAssitantConfirm(teacherDocRelId,isAgree));
    }
    
    
}
</script>



