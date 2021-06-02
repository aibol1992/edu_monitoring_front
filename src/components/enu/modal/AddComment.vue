<template>
    <b-row>
        <b-modal id="agreeComment" :title="$t('system.newComment')"  hide-footer >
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

        <b-modal id="desagreeComment" :title="$t('system.newComment')" hide-footer >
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
               refType:'comment',
               agreeComment:"",
               desagreeComment:"",
                 refId:0
            }
        }
    },
    methods:{
       
        submitForm(evt){
            evt.preventDefault();
           
            axios.post(apiDomain+'/admin/enu/ref/commentexpert/',this.commentForm,{headers:getHeader()})
            .then(()=>{
                let alertMsg = Vue.i18n.translate('system.successMsg');
                this.$bvToast.toast(alertMsg, {
                    variant:'success',
                    title: Vue.i18n.translate('system.successTitle'),
                    autoHideDelay: 5000
                });  
                this.$bvModal.hide('agreemodal')
                this.commentForm={
                    refType:'comment',
                    agreeComment:"",
                    desagreeComment:"",
                     refId:0
                }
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

        EventBus.$on("updateDepartment", (rData)=> vm.updateRecord(rData));
    }
    
    
}
</script>



