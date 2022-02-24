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
                            required
                                                                        
                        ></textarea>
                                                    
                    </b-col>                
                </b-form-row>

                <b-button  type="submit" variant="primary" class="mr-2">{{$t('system.submitButtonText')}}</b-button>
                    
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
                            v-model="commentForm.disAgreeComment"
                            required
                            trim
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
               agreeComment : "",
               disAgreeComment:"",
               teacherDocRelId: 0,
               isAgree:0
            }
        }

    },
    methods:{
       
        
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
            }
                        
        },
         changeConfirm(teacherDocRelId,isAgree){
        //     let result =  " the teacher doc rel id =  "+teacherDocRelId;
        //     let def = isAgree == 1 ? "rukhsat berdi " : " rukhsat bermedi";
        //     let final = result + def;
        //    alert(final);
            this.commentForm.teacherDocRelId=teacherDocRelId;
            this.commentForm.isAgree=isAgree;
            
             isAgree==1 ? this.$bvModal.show('agreeModal') : this.$bvModal.show('desagreeModal');
        }
        
    
    },
    created(){

        var vm = this;
        EventBus.$on("changeTeacherConfirm", (teacherDocRelId,isAgree)=> vm.changeConfirm(teacherDocRelId,isAgree));
    }
    
    
}
</script>



