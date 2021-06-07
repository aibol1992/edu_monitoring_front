<template>
    <b-row>
        <b-modal id="agreeModal" :title="$t('system.newComment')"  hide-footer >
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3" >
                            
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

        <b-modal id="desagreeModal" :title="$t('system.newComment')" hide-footer >
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3">
                            
                    <b-col lg="12" class="mb-4">                    
                        <textarea 
                            class="form-control" 
                            :placeholder="$t('enu.comment.desagreetext')" 
                            id="floatingTextarea"
                            v-model="commentForm.desagreeComment"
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
    name : "AddComment",
    props:['refreshRecordTable'],
    data(){
        return{
            commentForm:{
               

               agreeComment:"",
               desagreeComment:"",
              
            }
        }
    },
    methods:{
         updateRecord(rData){
            this.commentForm.refType="comment";
            this.commentForm.refId=rData.teacherDocRelId;
            this.commentForm.agreeComment=rData.departmentName;
            this.commentForm.agreeComment=rData.departmentNameRu;
            this.$bvModal.show('agreemodal');
        },
        
        clearForm(){
            this.commentForm={
               agreeComment:"",
               desagreeComment:"",
              
            }
        },
        submitForm(evt){
            evt.preventDefault();
           
            alert("comment form "+JSON.stringify(this.commentForm));
            axios.post(apiDomain+'/admin/enu/kpibuisness/postexpertcomment',this.commentForm,{headers:getHeader()})
            .then(()=>{
             
                this.$bvModal.hide('agreeModal')
                this.$bvModal.hide('desagreeModal')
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
            
        },
        
    
    },
    created(){
        var vm = this;

        EventBus.$on("updateComment", (rData)=> vm.updateRecord(rData));
    }
    
    
}
</script>



