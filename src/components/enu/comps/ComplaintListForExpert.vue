<template>
    <b-col lg="12">
        <b-row>
            <b-col lg="3">

                <h3 class="pt-2">
                    <span class="bd-content-title">{{ $t('enu.teacherDocList.fillTitle') }}</span>
                </h3>
                <b-col class="pt-2">
                    <select class="form-control w-100" id="departmentId" v-model="departmentId" @change="refreshTable()"
                        :placeholder="$t('system.searchText')">
                        <option value=0>{{ $t('enu.docDepartmentList.chooseBlock') }}</option>

                        <option v-for="(d, k) in departments" :key="k" :value="d.departmentId">
                            {{ $i18n.locale() == 'kz' ? d.departmentName : d.departmentNameRu }}
                        </option>
                    </select>
                </b-col>
            </b-col>

            <!-- <b-col lg="7">
                <b-row>
                    <iframe v-if="$i18n.locale() == 'kz'" class="mr-1 pt-1" width="300" height="120"
                        src="https://www.youtube.com/embed/Kf1IavIqIso" title="каз апелляция" frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen></iframe>
                    <iframe v-if="$i18n.locale() == 'ru'" class="mr-1 pt-1" width="300" height="120"
                        src="https://www.youtube.com/embed/zl5yLBB_7Os" title="рус апелляция" frameborder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen></iframe>
                </b-row>
            </b-col> -->
            
            <b-col  class="pt-3 float-right">
                <b-button @click="toCommissionList" v-if="hasRole('ROLE_CHECKER')" 
                    class="mr-2 btn-outline-clr ">{{ $t('system.backbutton') }}</b-button>
                <b-button @click="toTeacherDocList" v-if="hasRole('ROLE_DECAN') "
                    variant="btn btn-outline-primary" class="mr-2">{{ $t('system.backbutton') }}</b-button>                
            </b-col>
            <b-col class="pt-3 text-right">
                <strong>{{ $t('system.recordCountText') }}:</strong> {{ totalRows }}
            </b-col>
        </b-row>

        <br>
        <b-row>
            <!-- <b-col lg="3">                    
                <select class="form-control-sw w-100"
                    id="cathedraId"
                    v-model="cathedraId"  
                    @change="refreshTable()"
                    :placeholder="$t('system.searchText')"
                    >
                    <option value=0>{{$t('comboChooseText.cathedra')}}</option>
                    <option v-for="(c,k) in cathedraes.filter(c=>c.departmentId==departmentId)" 
                        :key="k" :value=c.cathedraId>
                        {{$i18n.locale()=='kz' ? c.cathedraName : c.cathedraNameRu}}
                    </option> 
                        
                </select>                
            </b-col> -->

        </b-row>
        <b-row>
            <b-col lg="12" class="pt-2">
                <b-table ref="recordTable" striped hover selectable :items="recordProvider" :fields="fields"
                    :busy.sync="isBusy" :current-page="currentPage" @change="refreshTable()" :per-page="perPage"
                    :filter="filter" :select-mode="'multi'" selected-variant="danger" @row-selected="onSelected">

                    <template #head(fullName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(fullName)="row">
                        {{ row.item.lastName + " " }}{{ row.item.firstName + " " }}{{ row.item.thirName }}
                    </template>
                    <!--  -->

                    <template #head(departmentName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(departmentName)="row">
                        {{ $i18n.locale() == 'kz' ? row.item.departmentName + " --> " : row.item.departmentNameRu + " --> "
                        }}{{ $i18n.locale() == 'kz' ? row.item.cathedraName : row.item.cathedraNameRu }}
                    </template>
                    <template #head(cathedraName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>

                    <template #head(blockName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(blockName)="row">
                        {{ $i18n.locale() == 'kz' ? row.item.blockName : row.item.blockNameRu }}
                    </template>
                    <template #head(docCatName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(docCatName)="row">
                        {{ row.item.docCatName }}
                    </template>
                    <template #head(docName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(docName)="row">
                        {{ row.item.docName }}
                    </template>

                    <template #head(subdivision)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(subdivision)="row">
                        {{ $i18n.locale() == 'kz' ? row.item.subdivisionName : row.item.subdivisionNameRu }}
                    </template>
                    <template #head(docwarning)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(docwarning)="row">
                        <span style="max-width:300px; word-wrap:break-word; display:inline-block;">
                            {{ row.item.docWarning }}
                            <!-- {{row.item}} -->
                            <br>
                            <hr v-if="row.item.fileName != '' && row.item.fileName">
                            <b-button variant="warning" size="sm" class="float-left"
                                v-if="row.item.fileName != '' && row.item.fileName"
                                @click="downloadCompDoc(row.item.complaintId, row.item.fileName, row.item.userId)"
                                v-b-tooltip="{ title: $t('enu.teacherDocList.downloadDocument') }">
                                <b-icon icon="download"></b-icon>
                            </b-button>
                        </span>
                        <br>
                    </template>
                    <template #head(agreeComment)="data">
                        <span class="text-clr">{{$t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(agreeComment)="row">
                        <span style="max-width:300px; word-wrap:break-word; display:inline-block;">{{
                            row.item.desagreeComment }}</span>
                    </template>
                    <template #head(status)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(status)="row">
                        <b-alert variant="primary" class="status" show v-if="row.item.checkedUserId !=0">{{
                            $t('enu.teacherDocList.viewed') }}</b-alert>
                        <b-alert variant="danger" class="status" show v-if="row.item.checkedUserId == 0">{{
                            $t('enu.teacherDocList.notViewed') }}</b-alert>
                    </template>
                    <template #head(docActions)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(docActions)="row">
                        <b-row>
                            <!-- <b-button v-if="compExpertStatus == true" variant="primary" v-b-tooltip
                                :title="$t('commissionList.agreeOrdisagree')" size="sm" class="mr-2"
                                @click="changeConfirm(row)">
                                <b-icon icon="chat-text"></b-icon>
                            </b-button> -->
                            <b-button pill v-if="compExpertStatus==1"   size="sm" v-b-tooltip="{ title: $t('commissionList.agree')}" 
                            id=agree variant="primary"  class="mr-2" @click="changeConfirm(row,1)">
                                <b-icon icon="check-circle"></b-icon>                                                    
                            </b-button>                                                
                                <!-- rastamau -->
                            <b-button pill v-if="compExpertStatus==1"  size="sm" variant="danger" v-b-tooltip :title="$t('commissionList.disagree')"  
                            class="mr-2" @click="changeConfirm(row,0)">
                                <b-icon icon="bookmark-x-fill"></b-icon>                                                        
                            </b-button>
                           
                        </b-row>
                    </template>


                </b-table>
            </b-col>
            <b-col lg="12">
                <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" align="fill" size="sm"
                    class="my-0 custom-pagination"></b-pagination>
            </b-col>
        </b-row>
        <AddDocRelComplaint :refreshRecordTable="refreshRecordTable" />
        <AddStatusCommentForComplaint :refreshRecordTable="refreshRecordTable" />
    </b-col>
</template>

<script>
import { apiDomain, getHeader } from "@/config/config";
import AddDocRelComplaint from "@/components/enu/modal/AddDocRelComplaint";
import AddStatusCommentForComplaint from "@/components/enu/modal/AddStatusCommentForComplaint";
import { EventBus } from '@/EventBus.js';
import axios from 'axios';
import { mapState } from 'vuex';
import Vue from 'vue';
export default {
    name: "ComplaintListForExpert",
    components: {
        AddDocRelComplaint,
        AddStatusCommentForComplaint

    },
    data() {
        return {

            fields: [
                {
                    key: 'fullName',
                    label: 'userPage.fullName',
                },

                {
                    key: 'departmentName',
                    label: 'userList.departmentName',
                },

                {
                    key: 'blockName',
                    label: 'enu.documentCategory.blockListName',

                },
                {
                    key: 'docCatName',
                    label: 'enu.teacherDocList.categoryName',

                },
                {
                    key: 'docName',
                    label: 'enu.docForm.docName',

                },

                {
                    key: 'subdivision',
                    label: 'enu.teacherDocList.agreesubdivision',


                },
                {
                    key: 'docwarning',
                    label: 'enu.addDoc.description',


                },
                {
                    key: 'agreeComment',
                    label: 'enu.teacherDocList.agreeComment',
                },
                {
                    key: 'status',
                    label: 'enu.teacherDocList.status',
                },

                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',
                }


            ],
            isSmall: false,
            isBusy: false,
            totalRows: 0,
            currentPage: 1,
            perPage: 20,
            filter: "",
            selectedRows: [],
            departments: [],
            departmentId: 0,
            compExpertStatus: false,
            complaintExpert:false




        }
    },
    methods: {

        onSelected(items) {
            this.selectedRows = items;
        },

        // postConfirm(docRow, isExpert) {
        //     EventBus.$emit('postTechConfirm', docRow.item.userId, docRow.item.blockId, docRow.item.userName, isExpert);
        // },

        changeConfirm(docRow,status) {
            EventBus.$emit('complaintConfirm', docRow.item.complaintId,status,docRow.item.reletedDocId,docRow.item.fileName);
        },

        hasRole(roleName) {
            let roleNames = this.loginedUser.roles;
            if (roleNames.length > 0) {
                for (let r = 0; r < roleNames.length; r++) {
                    if (roleNames[r].roleName === roleName) {
                        return true;
                    }
                }
            }
            else {
                return false;
            }

        },


        deleteRecord() {
            let warn = confirm(Vue.i18n.translate('system.confirmMsg'));

            if (warn) {
                if (this.selectedRows.length > 0) {
                    let o = new Object();

                    o.selectedRows = this.selectedRows;
                    o.type = 'enu_complaint';
                    axios.post(apiDomain + '/admin/delivery/deleteref', o, { headers: getHeader() })
                        .then(() => {
                            this.refreshRecordTable();

                        })
                        .catch(error => {
                            this.$bvToast.toast(error.message, {
                                title: 'қате',
                                autoHideDelay: 5000
                            })
                        })
                }
            }

        },

        downloadCompDoc(comaplaintId, fileName, userId) {
            axios.post(apiDomain + '/admin/enu/kpibuisness/downloadcompdoc',
                {
                    'complaintId': comaplaintId,
                    'userId': userId
                },
                {
                    responseType: 'blob', // important
                    headers: getHeader()
                }
            )
                .then((response) => {
                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', fileName);

                    document.body.appendChild(link);
                    link.click();
                });
        },

        refreshTable() {
            this.$refs.recordTable.refresh();
        },

        getRefs(refType) {
            axios.get(apiDomain + '/admin/delivery/refs/' + refType, { headers: getHeader() })
                .then(response => {
                    if (refType == 3) {
                        this.userRoles = this.userRoles.concat(response.data);
                    }
                    if (refType == 15) {
                        this.departments = response.data;
                    }
                    if (refType == 21) {
                        this.cathedraes = response.data;
                    }
                    if (refType == 18) {
                        this.roles = response.data;
                    }
                    if (refType == 17) {
                        this.isBusy = false;
                        this.downdoc = response.data;
                    }
                    if (refType == 29) {
                        const compExStatus = response.data;
                        this.compExpertStatus = compExStatus[0].configValue;
                        if(compExStatus[0].configValue==0){
                            this.compExpertStatus=this.complaintExpert;
                        }
                    }

                })
                .catch(() => {
                    //console.log(error.message)
                    //alert("server dr aldaa uuslee");
                })

        },

        recordProvider(ctx) {
            // alert("yes");
            this.isBusy = true;
            ctx.departmentId = this.departmentId;
            let promise = axios.post(apiDomain + '/admin/enu/kpi/complaintlistforcheck', ctx, { headers: getHeader() });
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows = result.recordCount;
                //alert(JSON.stringify(result));
                return (result.items)
            })
                .catch(error => {
                    this.isBusy = false
                    alert(error.message);
                    return [];
                });
        },
        refreshRecordTable() {
            this.$refs.recordTable.refresh();
        },
        toCommissionList() {
            this.$router.push({ name: "CommissionList" });
        },
        toTeacherDocList() {
            this.$router.push({ name: "TeacherDocList" });
        },
        checkUser() {
            if (this.loginedUser.userId > 0) {
                let userId = this.loginedUser.userId;
                axios.post(apiDomain + '/admin/enu/ref/getStatus', {userId}, { headers: getHeader() })
                .then(response => {
                    const result = response.data;                   
                    this.complaintExpert=result[0].complaintExpert==1;
                                     
                }).catch(error => {
                    this.$bvToast.toast(Vue.i18n.translate('system.notDefined') + error.message, {
                        title: Vue.i18n.translate('system.errorTitle'),
                        toaster: 'b-toaster-top-center',
                        autoHideDelay: 5000,
                        variant: "danger",
                    });


                });

            }
        },

    },
    created() {
        this.checkUser();
        this.getRefs(17);
        this.getRefs(3);
        this.getRefs(15);
        this.getRefs(18);
        this.getRefs(21);
        this.getRefs(29);

    },
    computed: {
        ...mapState([
            'loginedUser'
        ])
    }

}
</script>
<style >
.status {
    border-radius: 10px;
    padding: 0.25em 0.5rem;
    text-transform: uppercase;
    font-weight: 900;
    font-size: 11px;
    letter-spacing: .2px;
}
</style>