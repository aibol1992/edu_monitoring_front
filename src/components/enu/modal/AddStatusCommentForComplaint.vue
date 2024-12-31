<template>
    <b-row>
        <b-modal id="desagreeModal" :title="$t('system.newComment')" hide-footer>
            <b-form v-on:submit.prevent="submitForm">
                <b-form-row class="mb-3">
                    <b-col lg="12" class="mb-4">
                        <textarea class="form-control" :placeholder=" $t('enu.comment.desagreetext') "
                            id="floatingTextarea" v-model="commentForm.disAgreeComment" type="text" required></textarea>
                    </b-col>

                </b-form-row>

                <b-button type="submit" variant="primary" class="mr-2">{{ $t('system.submitButtonText') }}</b-button>

            </b-form>
        </b-modal>
        <div>
            <!-- The modal -->
            <b-modal size="lg" id="my-modal" :title="$t('system.wanring')" hide-footer>
                <b-form v-html="$t('complaintList.Warning')">
                </b-form>
                <hr>
                <b-button variant="primary" class="mr-2" @click="closeWar()">Ok</b-button>
                <b-button variant="danger" class="mr-2" @click="closeWar()">{{ $t('system.close') }}</b-button>
            </b-modal>
        </div>
    </b-row>
</template>

<script>
import { apiDomain, getHeader } from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import { EventBus } from '@/EventBus.js';
export default {
    name: "AddStatusCommentForComplaint",
    props: ['refreshRecordTable'],
    data() {

        return {
            commentForm: {
                disAgreeComment: "",
                complaintId: 0,
                status:0,
                fileName:"",
                reletedDocId:0,
                userId:0
            }
        }

    },
    methods: {

        closeWar() {
            this.$bvModal.hide('my-modal')
        },
        clearForm() {
            this.commentForm = {
                disAgreeComment: "",
                complaintId: 0,
                status:0,
                fileName:"",
                reletedDocId:0,
                userId:0
            }
        },

        submitForm(evt) {
            evt.preventDefault();

            if (Number(this.commentForm.complaintId) > 0) { // haiken kunde bir document tandalu kerer

                axios.post(apiDomain + '/admin/enu/expert/expertcommentforcomplaint', this.commentForm, { headers: getHeader() })
                    .then(() => {
                        this.$bvModal.hide('desagreeModal')
                        this.clearForm();
                        this.refreshRecordTable();
                        // this.$bvModal.show('my-modal')
                    })
                    .catch(error => {
                        //console.log(error.message)
                        this.$bvToast.toast(error.message, {
                            variant: 'danger',
                            title: Vue.i18n.translate('system.errorTitle'),
                            autoHideDelay: 5000
                        })
                    }
                    )
            }


        },

        changeConfirm(complaintId,status,reletedDocId,fileName) {
            // let result =  " complaintId =  "+complaintId;
            //     let def = isAgree == 1 ? "rukhsat berdi " : " rukhsat bermedi";
            //     let final = result + def;
            // alert(result);
            this.commentForm.complaintId = complaintId;
            this.commentForm.status=status;
            this.commentForm.reletedDocId=reletedDocId;
            this.commentForm.fileName=fileName;
            

            if(status==1){
                this.commentForm.disAgreeComment="Келісем"
            }else{
                this.commentForm.disAgreeComment=""
            }
            this.$bvModal.show('desagreeModal');
        }


    },

    created() {

        var vm = this;
        EventBus.$on("complaintConfirm", (complaintId,status,reletedDocId,fileName) => vm.changeConfirm(complaintId,status,reletedDocId,fileName));
    }


}
</script>



