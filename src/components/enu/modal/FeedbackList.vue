<template>
    <b-modal id="FeedbackListForEx" :title="$t('system.message')"  hide-footer   @hide="hideModal" size="huge" >
        <b-col lg="12">        
            <b-row>
                <b-col lg="12">
                    <b-alert variant="primary" show v-if="$i18n.locale()=='kz'" >
                        <span style="color: rgb(0, 102, 204);"><strong>Құрметті қолданушылар!</strong> </span><br>
                        <span style="color: rgb(0, 102, 204);">Бұл жерде сіздің бөліміңізге өтініштер мен ұсыныстар келеді, жауапты көрсетілген электронды почтасына немесе телефонына хабарласып бересіз!</span>
                    </b-alert>
                    <b-alert variant="primary" show v-if="$i18n.locale()=='ru'" >
                        <span style="color: rgb(0, 102, 204);"><strong>Уважаемые пользователи!</strong> </span><br>
                        <span style="color: rgb(0, 102, 204);">Сюда будут приходить запросы и предложения для ваших отдел, ответить на них можно обратившись по указанному адресу электронной почты или номеру телефона!</span>
                    </b-alert>    
                </b-col>                
                <b-col class="text-right">
                    <strong>{{$t('system.recordCountText')}}:</strong> {{totalRows}}  
                </b-col>
            </b-row>
            <b-row>
                <b-col lg="12" class="pt-2">
                    <b-table 
                        ref="recordTable"
                        striped hover selectable
                        :items="recordProvider" 
                        :fields="fields"
                        :busy.sync="isBusy"
                        :current-page="currentPage"
                        :per-page="perPage"
                        :filter="filter"
                        :select-mode="'multi'"
                        selected-variant="danger"
                        >

                        <template #head(fullName)="data"> 
                            <span class="text-clr">{{$t(data.label)}}</span>
                        </template>
                        <template #head(contact)="data"> 
                            <span class="text-clr">{{$t(data.label)}}</span>
                        </template>
                        <template v-slot:cell(contact)="row">
                            {{"email :"}}{{row.item.email}}<br>{{" тел :"}}{{row.item.phoneNumber}}
                        </template>
                        <template #head(subdivisionName)="data">
                            <span class="text-clr">{{$t(data.label)}}</span>
                        </template>
                        <template v-slot:cell(subdivisionName)="row">
                            <span style="max-width:250px; word-wrap:break-word; display:inline-block;">{{$i18n.locale()=='kz' ? row.item.subdivisionName : row.item.subdivisionNameRu}}</span>
                        </template>

                        <template #head(description)="data">
                            <span class="text-clr">{{$t(data.label)}}</span>
                        </template>
                        
                        <template #head(createdDate)="data"> 
                            <span class="text-clr">{{$t(data.label)}}</span>
                        </template>
                        <template v-slot:cell(createdDate)="row">
                            {{timeFormat(row.item.createdDate)}}
                        </template>

                        <template #head(modiDate)="data">
                            <span class="text-clr">{{$t(data.label)}}</span>
                        </template> 
                        <template v-slot:cell(modiDate)="row">
                            {{timeFormat(row.item.modiDate)}}
                        </template> 

                        <template #head(status)="data">
                            <span class="text-clr">{{$t(data.label)}}</span>
                        </template>
                               
                        <template v-slot:cell(status)="row" >                           
                            <b-alert variant="primary" class="status"  show v-if="row.item.status==1" >{{$t('enu.teacherDocList.viewed')}}</b-alert>
                            <b-alert variant="danger" class="status"  show v-if="row.item.status==0" >{{$t('enu.teacherDocList.notViewed')}}</b-alert>
                            <b-alert variant="primary" class="status"  show v-if="row.item.status==2" >{{$t('enu.teacherDocList.answered')}}</b-alert>                           
                        </template>
                        <template #head(docActions)="data">
                            <span class="text-clr">{{$t(data.label)}}</span>
                        </template>
                        <template v-slot:cell(docActions)="row"> 
                            <span style="max-width:100px; word-wrap:break-word; display:inline-block;">                      
                                <b-row>
                                    <b-button pill size="sm" @click="submitForm(row.item.feedbackId,1)" class="text-right mr-2" variant="primary"  v-b-tooltip="{ title: $t('enu.teacherDocList.viewed')}">
                                        <b-icon icon="check2"></b-icon>                                                    
                                    </b-button>                             
                                    <b-button pill size="sm" @click="submitForm(row.item.feedbackId,2)"  class="mr-2 "  variant="primary" v-b-tooltip :title="$t('enu.teacherDocList.answered')">
                                        <b-icon icon="check2-all" aria-hidden="true"></b-icon>                                
                                    </b-button>
                                </b-row>
                            </span>
                        </template> 
                      

                    </b-table>
                    <b-modal ref="confirm-modal" hide-footer :title="$t('system.confirmMsg')" @hide="hideModal">
                    <b-overlay :show="delOverlay" rounded="sm">                        
                        <b-button class="mt-3 " size="sm" variant="outline-danger" block @click="deleteCont">Ok</b-button>
                        <b-button class="mt-2" size="sm" variant="outline-warning" block @click="hideModal">Cancel</b-button>
                    </b-overlay>
                    </b-modal>                
                </b-col>
                <b-col lg="12">
                    <b-pagination
                        v-model="currentPage"
                        :total-rows="totalRows"
                        :per-page="perPage"
                        align="fill"
                        size="sm"
                        class="my-0 custom-pagination"
                        
                    ></b-pagination>
                </b-col>
            </b-row>
       
        </b-col>    
       
    </b-modal>
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
import {mapState} from 'vuex';
import {EventBus} from '@/EventBus.js';
import Vue from 'vue';
export default {
    name : "FeedbackList",
    components:{        
        
    },
    data(){
        return{
        
            fields: [
                {
                    key: 'fullName',
                    label: 'userPage.fullName',
                },
                {
                    key: 'contact',
                    label: 'enu.system.contactUsTxt',
                },
                              
                {
                    key: 'subdivisionName',
                    label: 'enu.departmentList.departmentName',
                },
                {
                    key: 'description',
                    label: 'system.newComment',
                },
                
                {
                    key: 'createdDate',
                    label:'enu.blockForm.createdDate',
                },                

                {
                    key: 'modiDate',
                    label:'enu.teacherDocList.modiDate',
                },

                {
                    key: 'status',
                    label: 'enu.teacherDocList.status',
                    thStyle:{"width":"170px"}  
                },
                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',
                    thStyle:{"width":"170px"}  
                }                              
                            
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage:1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
            feedForm:{
                feedId:0,
                status:0   
            }

        }
    },
    methods:{                
        
        recordProvider(ctx){
            this.isBusy = true;
            let promise = axios.post(apiDomain+'/admin/enu/kpi/getfeedbackForExList',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                //alert(JSON.stringify(result));
                return(result.items)
            })
            .catch(error => {
                this.isBusy = false
                alert(error.message);
                return [];
            });
        },

        submitForm(feedId,status){
            this.feedForm.feedId=feedId;
            this.feedForm.status=status;
            axios.post(apiDomain+'/admin/enu/kpibuisness/postUpdateFeedBack',this.feedForm,{headers:getHeader()})
            .then(()=>{
                this.refreshRecordTable(); 
                EventBus.$emit('backrefresh');                 
            })
            .catch(error => {
                    this.$bvToast.toast(error.message, {
                        variant:'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
            ) 
            
        },
        

        refreshRecordTable(){
            this.$refs.recordTable.refresh();
        },

        timeFormat(dateUse){
            const dateString = dateUse;
            const date = new Date(dateString);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            const hours = String(date.getHours()).padStart(2, '0');
            const minutes = String(date.getMinutes()).padStart(2, '0');
            const seconds = String(date.getSeconds()).padStart(2, '0');
            const formattedDate = `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
            return formattedDate;
        },

        hideModal() {           
            this.$refs['confirm-modal'].hide();
            EventBus.$emit('backrefresh');  
        },
        showConfirmModal(contId){
            this.contentForm.contentId=contId;
            this.$refs['confirm-modal'].show();          
        },
        
    },

    computed:{
    ...mapState([
            'loginedUser'
        ])
    }, 
    
}
</script>
<style scoped>
    .status{
        border-radius: 10px;
        padding: 0.45em 0.5rem;
        text-transform: uppercase;
        font-weight: 900;
        text-align: center;
        font-size: 11px;
        letter-spacing: .2px;
    }

</style>