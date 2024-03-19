<template>
    <b-modal id="access-modal" :title="$t('system.access')" hide-footer size="lg" @hidden="clearForm">
        <b-form v-on:submit.prevent="submitForm">
            <b-row>
                <b-col class="pt-2 ">
                    <h6> <span class="text-center">{{ $t('enu.user.generalАccess') }}</span> </h6>
                </b-col>
            </b-row>

            <b-form-row class="mb-2">
                <b-button class="mr-2 my-2" size="sm" @click="addDocLock" v-if="statusType == 1 && addDocStatus == true"
                    variant="outline-success">
                    <b-icon icon="unlock" aria-hidden="true"></b-icon>
                    <span>{{ $t("system.addDocStatus") }} </span>
                </b-button>
                <b-button class="mr-2 my-2" size="sm" @click="addDocLock"
                    v-if="statusType == 1 && addDocStatus == false" variant="outline-danger">
                    <b-icon icon="lock" aria-hidden="true"></b-icon>
                    <span>{{ $t("system.addDocStatus") }} </span>
                </b-button>

                <b-button class="mr-2 my-2" size="sm" @click="expertLock" v-if="statusType == 2 && expertStatus == true"
                    variant="outline-success">
                    <b-icon icon="unlock" aria-hidden="true"></b-icon>
                    <span>{{ $t("blockList.expert") }} </span>
                </b-button>
                <b-button class="mr-2 my-2" size="sm" @click="expertLock"
                    v-if="statusType == 2 && expertStatus == false" variant="outline-danger">
                    <b-icon icon="lock" aria-hidden="true"></b-icon>
                    <span>{{ $t("blockList.expert") }} </span>
                </b-button>

                <b-button class="mr-2 my-2" size="sm" @click="complaintLock"
                    v-if="statusType == 3 && complaintStatus == true" variant="outline-success">
                    <b-icon icon="unlock" aria-hidden="true"></b-icon>
                    <span>{{ $t("blockList.addAppel") }} </span>
                </b-button>
                <b-button class="mr-2 my-2" size="sm" @click="complaintLock"
                    v-if="statusType == 3 && complaintStatus == false" variant="outline-danger">
                    <b-icon icon="lock" aria-hidden="true"></b-icon>
                    <span>{{ $t("blockList.addAppel") }} </span>
                </b-button>

                <b-button class="mr-2 my-2" size="sm" @click="complaintExpertLock"
                    v-if="statusType == 4 && compExpertStatus == true" variant="outline-success">
                    <b-icon icon="unlock" aria-hidden="true"></b-icon>
                    <span>{{ $t("blockList.addAppelExpert") }} </span>
                </b-button>
                <b-button class="mr-2 my-2" size="sm" @click="complaintExpertLock"
                    v-if="statusType == 4 && compExpertStatus == false" variant="outline-danger">
                    <b-icon icon="lock" aria-hidden="true"></b-icon>
                    <span>{{ $t("blockList.addAppelExpert") }} </span>
                </b-button>
            </b-form-row>

            <b-row>
                <b-col class="pt-2">
                    <h6> <span class="text-center">{{ $t('enu.user.personalAccess') }}</span> </h6>
                </b-col>
            </b-row>

            <FindUserModal :type="statusType" class="mb-3" />
            <b-row>
                <b-col class="pt-2">
                    <h6> <span class="text-center">{{ $t('enu.user.personalAccessList') }}</span> </h6>
                </b-col>
                <b-col class="text-right">
                    <h7><strong>{{ $t('system.recordCountText') }}:</strong> {{ totalRows }}
                    </h7>
                </b-col>
            </b-row>

            <b-table ref="recordTable" striped hover selectable :items="recordProvider" :fields="fields"
                :busy.sync="isBusy" :current-page="currentPage" :per-page="perPage" :filter="filter"
                :select-mode="'multi'" selected-variant="danger">

                <template #head(fullName)="data">
                    <span class="text-clr">{{ $t(data.label) }}</span>
                </template>
                <template v-slot:cell(fullName)="row">
                    {{ row.item.firstName }} {{ row.item.lastName }} {{ row.item.thirName }}
                </template>


                <template #head(docActions)="data">
                    <span class="text-clr">{{ $t(data.label) }}</span>
                </template>
                <template v-slot:cell(docActions)="row">
                    <span style="max-width:100px; word-wrap:break-word; display:inline-block;">
                        <b-row>
                            <b-button pill size="sm" @click="lockUser(row.item.userId)" class="text-right mr-2"
                                variant="success" v-b-tooltip="{ title: $t('system.accessDenied') }">
                                <b-icon icon="unlock" aria-hidden="true"></b-icon>
                            </b-button>

                        </b-row>
                    </span>
                </template>

            </b-table>

        </b-form>
    </b-modal>

</template>

<script>
import { apiDomain, getHeader } from "@/config/config";
import axios from 'axios';
import Vue from "vue";
import FindUserModal from "@/components/enu/modal/FindUserModal";
import { EventBus } from '@/EventBus.js';
export default {
    name: "AddDepartment",
    components: {
        FindUserModal
    },
    props: ['refreshRecordTable'],
    data() {
        return {
            fields: [
                {
                    key: 'fullName',
                    label: 'userPage.fullName',
                },

                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',
                    thStyle: { "width": "170px" }
                }

            ],
            addDocStatus: false,
            expertStatus: false,
            complaintStatus: false,
            compExpertStatus: false,
            statusType: 0,
            searchQuery: '',
            users: [
            ],
            filter: "",
            searchResults: [],
            selectedItem: null,
            currentPage: 1,
            perPage: 20,
            totalRows: 0


        }
    },
    methods: {
        lockUser(userId) {
            let type = this.statusType;
            //alert("userId :"+userId+ " type :"+type)
            if (userId > 0) {
                axios.post(apiDomain + '/admin/enu/kpibuisness/lockuser', { userId, type }, { headers: getHeader() })
                    .then(() => {
                        if (this.statusType == 1) {
                            EventBus.$emit('accessStatus', 47);
                        }
                        if (this.statusType == 2) {
                            EventBus.$emit('accessStatus', 48);
                        }
                        if (this.statusType == 3) {
                            EventBus.$emit('accessStatus', 49);
                        }

                        if (this.statusType == 4) {
                            EventBus.$emit('accessStatus', 50);
                        }
                        this.refreshRecordTableList();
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
        recordProvider(ctx) {
            this.isBusy = true;
            ctx.type = this.statusType;
            let promise = axios.post(apiDomain + '/admin/enu/kpi/getAccessList', ctx, { headers: getHeader() });
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows = result.recordCount;

                return (result.items)
            })
                .catch(error => {
                    this.isBusy = false
                    alert(error.message);
                    return [];
                });
        },

        addDocLock(evt) {
            evt.preventDefault();
            axios.post(apiDomain + '/admin/enu/kpibuisness/postadddoc', {}, { headers: getHeader() })
                .then(() => {
                    this.getRefs(26);
                    EventBus.$emit('accessStatus', 26);
                    if (this.addDocStatus == true) {
                        this.refreshRecordTableList();
                    }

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
        },

        expertLock(evt) {
            evt.preventDefault();
            axios.post(apiDomain + '/admin/enu/kpibuisness/postexpertlock', {}, { headers: getHeader() })
                .then(() => {
                    this.getRefs(27);
                    EventBus.$emit('accessStatus', 27);
                    if (this.expertLock == true) {
                        this.refreshRecordTableList();
                    }


                })
                .catch(error => {
                    this.$bvToast.toast(error.message, {
                        variant: 'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
                )

        },
        complaintLock(evt) {
            evt.preventDefault();
            axios.post(apiDomain + '/admin/enu/kpibuisness/complaintLock', {}, { headers: getHeader() })
                .then(() => {
                    this.getRefs(28);
                    EventBus.$emit('accessStatus', 28);
                    if (this.complaintStatus == true) {
                        this.refreshRecordTableList();
                    }

                })
                .catch(error => {
                    this.$bvToast.toast(error.message, {
                        variant: 'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
                )

        },
        complaintExpertLock(evt) {
            evt.preventDefault();
            axios.post(apiDomain + '/admin/enu/kpibuisness/postcompexpertLock', {}, { headers: getHeader() })
                .then(() => {
                    this.getRefs(29);
                    EventBus.$emit('accessStatus', 29);
                    if (this.compExpertStatus == true) {
                        this.refreshRecordTableList();
                    }

                })
                .catch(error => {
                    this.$bvToast.toast(error.message, {
                        variant: 'danger',
                        title: Vue.i18n.translate('system.errorTitle'),
                        autoHideDelay: 5000
                    })
                }
                )

        },
        getRefs(refType) {
            axios.get(apiDomain + '/admin/delivery/refs/' + refType, { headers: getHeader() })
                .then(response => {

                    if (refType == 2) {
                        const users = response.data;
                        this.users = users;

                    }
                    if (refType == 26) {
                        const addStatus = response.data;
                        this.addDocStatus = addStatus[0].configValue;
                    }
                    if (refType == 27) {
                        const exStatus = response.data;
                        this.expertStatus = exStatus[0].configValue;
                    }
                    if (refType == 28) {
                        const compStatus = response.data;
                        this.complaintStatus = compStatus[0].configValue;
                    }
                    if (refType == 29) {
                        const compExStatus = response.data;
                        this.compExpertStatus = compExStatus[0].configValue;
                    }
                    if (refType == 30) {
                        const decanHeadExStatus = response.data;
                        this.expertDecanHeadStatus = decanHeadExStatus[0].configValue;
                    }
                    if (refType == 31) {
                        const giftStatus = response.data;
                        this.giftStatusShow = giftStatus[0].configValue;
                    }
                    if (refType == 40) {
                        const giftStatusSub = response.data;
                        this.giftStatusForSub = giftStatusSub[0].configValue;
                    }

                })
        },

        openModal(statusType) {
            this.statusType = statusType;
            this.$bvModal.show('access-modal');
        },
        closeModal() {
            this.$bvModal.hide('access-modal');
        },
        refreshRecordTableList() {
            this.$refs.recordTable.refresh();

        },

    },
    created() {
        this.getRefs(2);
        this.getRefs(26);
        this.getRefs(27);
        this.getRefs(28);
        this.getRefs(29);
        this.getRefs(30);
        this.getRefs(31);
        this.getRefs(40);
        var vm = this;
        EventBus.$on("access-modal", (statusType) => vm.openModal(statusType));
        EventBus.$on("accessListReload", () => vm.refreshRecordTableList());

    }


}
</script>
<style scoped></style>