<template>
    <b-col lg="12">
        <br>
        <b-col lg="12">
            <h4> <span class="text-center">{{ $t('enu.documentComList.title') }}</span> </h4>

            <b-row>
                <b-col lg="4" class="form-control-sw w-100">
                    <b-input-group size="sm" class="mb-2">
                        <b-input-group-prepend is-text>
                            <b-icon icon="search"></b-icon>
                        </b-input-group-prepend>
                        <b-form-input v-model="filter" type="search" id="colorInput" size="sm"
                            :placeholder="$t('system.searchText')"></b-form-input>
                    </b-input-group>

                </b-col>
                <b-col lg="4">
                    <select class="form-control w-100" id="departmentId" v-model="departmentId" @change="refreshTable()"
                        :placeholder="$t('system.searchText')">
                        <option value=0>{{ $t('enu.docDepartmentList.chooseBlock') }}</option>

                        <option v-for="(d, k) in departments" :key="k" :value="d.departmentId">
                            {{ $i18n.locale() == 'kz' ? d.departmentName : d.departmentNameRu }}
                        </option>
                    </select>
                </b-col>
                <!-- <b-col lg="3">
                    <select class="form-control-sw w-100"
                        id="roleId"
                        v-model="roleId"  
                        @change="refreshTable()">                  
                        <option value=0>{{$t('comboChooseText.roles')}}</option>
                        <option v-for="(d,k) in roles" :key="k" :value="d.roleId"> 
                        {{$i18n.locale()=='kz' ? d.roleDefination : d.roleDefinationRu}}    
                        </option>
                    </select>  
                </b-col>                                  -->

                <b-col>
                    <h6 class="text-right"><strong>{{ $t('system.recordCountText') }}:</strong> {{ totalRows }} </h6>
                </b-col>
            </b-row>
        </b-col>

        <b-row>
            <b-col lg="12" class="pt-2">
                <b-table ref="recordTable" hover selectable :items="recordProvider" :fields="fields" :busy.sync="isBusy"
                    :current-page="currentPage" :per-page="perPage" :limit="20" :filter="filter" :select-mode="'multi'"
                    selected-variant="danger" @row-selected="onSelected">
                    <!-- block ashatin icon -->

                    <template #head(blockActions)>
                        <span class="text-success pl-2"><b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon></span>
                    </template>
                    <template v-slot:cell(blockActions)="row">
                        <b-button @click="row.toggleDetails" variant="outline-success" size="sm">
                            <b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon>
                        </b-button>
                    </template>

                    <!-- blocktin ishindegi document categoyalari  -->
                    <template v-slot:row-details="row">
                        <b-card>
                            <b-row>
                                <b-col lg="12">
                                    <h6>{{ $t('enu.teacherDocListSunDocCatListTitle') }}</h6>
                                </b-col>
                            </b-row>

                            <b-table striped :fields="docCatFields" hover table-variant="warning" :items="row.item.docCats">

                                <template #head(docCatActions)>
                                    <span class="text-success pl-2"><b-icon icon="chevron-compact-down"
                                            font-scale="1.5"></b-icon></span>
                                </template>

                                <template v-slot:cell(docCatActions)="row">
                                    <b-button @click="row.toggleDetails" variant="outline-success" size="sm">
                                        <b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon>
                                    </b-button>
                                </template>

                                <!-- docCatName name -->
                                <template #head(docCatName)="data">
                                    <span class="text-clr">{{ $t(data.label) }}</span>
                                </template>
                                <template v-slot:cell(docCatName)="row">
                                    {{ $i18n.locale() == 'kz' ? row.item.docCatName : row.item.docCatNameRu }}
                                </template>


                                <!-- categordin bashanda shigatin docummentter -->
                                <template v-slot:row-details="row">
                                    <b-card>
                                        <h6>{{ $t('enu.documentList.title') }}</h6>
                                        <b-table striped :fields="docFields" hover table-variant="success"
                                            :items="row.item.docs">
                                            <!-- docCatName name -->
                                            <template #head(docName)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(docName)="row">
                                                {{ $i18n.locale() == 'kz' ? row.item.docName : row.item.docNameRu }}
                                            </template>

                                            <template #head(agreeComment)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(agreeComment)="row">
                                                {{ row.item.agreeComment || row.item.desagreeComment }}
                                            </template>
                                            <template #head(createdDate)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(createdDate)="row">
                                                <span class="text-danger">{{ row.item.createdDate }}</span>
                                            </template>
                                            <template #head(modiDate)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(modiDate)="row">
                                                <span class="text-danger">{{ row.item.modiDate }}</span>
                                            </template>
                                            <template #head(status)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(status)="row">
                                                <span class="text-danger" v-if="row.item.checkedUserId !== 0">                                                    
                                                    {{ $i18n.locale() === 'kz' ? (row.item.docStatus === 1 ? "расталды":"расталмады") : (row.item.docStatus === 1 ? "подтверждено" : "не подтверждено") }}
                                                </span>
                                                <span class="text-danger" v-else>
                                                    {{ $i18n.locale() === 'kz' ? 'Қаралмады' : 'Не просмотрено' }}
                                                </span>
                                            </template>
                                            <template #head(ipAddress)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(ipAddress)="row">
                                                <span class="text-danger">{{ row.item.ipAddress }}</span>
                                            </template>
                                            <template #head(checkedUser)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(checkedUser)="row">
                                                {{ row.item.checkedUserFullName ? row.item.checkedUserFullName : "-" }}
                                            </template>
                                            <template #head(subdivision)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(subdivision)="row">
                                                {{ $i18n.locale() == 'kz' ? row.item.subdivisionName :
                                                    row.item.subdivisionNameRu }}
                                            </template>


                                        </b-table>
                                        <b-row>
                                            <b-col lg="12" class="text-right py-2">
                                                <b-button size="sm" variant="warning" @click="row.toggleDetails">{{
                                                    $t('enu.system.closeSubDocument') }}</b-button>
                                            </b-col>
                                        </b-row>
                                    </b-card>
                                </template>
                            </b-table>

                            <b-row>
                                <b-col lg="12" class="text-right py-2">
                                    <b-button size="sm" variant="success" @click="row.toggleDetails">{{
                                        $t('enu.system.closeSubCategory') }}</b-button>
                                </b-col>
                            </b-row>
                        </b-card>
                    </template>

                    <!-- block name -->
                    <template #head(blockName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(blockName)="row">
                        {{ $i18n.locale() == 'kz' ? row.item.blockName : row.item.blockNameRu }}
                    </template>
                    <template #head(lastName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(lastName)="row">
                        {{ row.item.lastName }}{{ " " }}{{ row.item.firstName }}{{ " " }}{{ row.item.thirName }}
                    </template>

                    <template #head(departmentName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(departmentName)="row">
                        {{ $i18n.locale() == 'kz' ? row.item.departmentName : row.item.departmentNameRu }}
                    </template>
                    <template #head(cathedraName)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(cathedraName)="row">
                        {{ $i18n.locale() == 'kz' ? row.item.cathedraName : row.item.cathedraNameRu }}
                    </template>


                    <template v-slot:cell(departmentId)="{ rowSelected }">
                        <template v-if="rowSelected">
                            <span aria-hidden="true">&check;</span>
                            <span class="sr-only">Selected</span>
                        </template>
                        <template v-else>
                            <span aria-hidden="true">&nbsp;</span>
                            <span class="sr-only">Not selected</span>
                        </template>
                    </template>
                    <template v-slot:table-busy>
                        <div class="text-center text-success my-2">
                            <b-spinner class="align-middle"></b-spinner>
                            <strong>Жүктелуде...</strong>
                        </div>
                    </template>
                </b-table>

            </b-col>

            <b-col lg="12">
                <b-pagination v-model="currentPage" :total-rows="totalRows" :per-page="perPage" align="fill" size="sm"
                    :limit="20" class="my-0 no-print custom-pagination"></b-pagination>
                <b-modal ref="confirm-modal" hide-footer :title="$t('system.confirmMsg')" @hide="hideModal">
                    <b-overlay :show="delOverlay" rounded="sm">
                        <!-- <div class="d-block text-center">
                            <h3>{{$t('system.confirmMsg')}}</h3>
                        </div> -->
                        <b-button class="mt-3 " size="sm" variant="outline-danger" block
                            @click="deleteDocument">Ok</b-button>
                        <b-button class="mt-2" size="sm" variant="outline-warning" block
                            @click="hideModal">Cancel</b-button>

                    </b-overlay>
                </b-modal>

            </b-col>

        </b-row>

    </b-col>
</template>

<script>

import { apiDomain, getHeader } from "@/config/config";

import { mapState } from 'vuex';
import axios from 'axios';
export default {
    name: "logTeacher",

    components: {

    },
    data() {
        return {

            docCatFields: [
                {
                    key: 'docCatActions',
                    label: 'enu.teacherDocList.categoryName',

                },

                {
                    key: 'docCatName',
                    label: 'enu.teacherDocList.categoryName',

                },

            ],
            docFields: [

                {
                    key: 'docName',
                    label: 'enu.docForm.docName',

                },

                {
                    key: 'createdDate',
                    label: 'enu.blockForm.createdDate',

                },
                {
                    key: 'modiDate',
                    label: 'enu.teacherDocList.modiDate',
                },
                {
                    key: 'ipAddress',
                    label: 'enu.teacherDocList.ipAddress',
                },

                {
                    key: 'status',
                    label: 'enu.teacherDocList.status',
                },

                {
                    key: 'checkedUser',
                    label: 'enu.teacherDocList.checkedUser',
                },
                {
                    key: 'subdivision',
                    label: 'enu.teacherDocList.agreesubdivision',
                },



            ],

            fields: [
                {
                    key: 'blockActions',
                    sortable: false,
                    thClass: 'no-print',
                    tdClass: 'no-print',
                },
                {
                    key: 'lastName',
                    label: 'userPage.fullName',
                    sortable: false
                },

                {
                    key: 'departmentName',
                    label: 'userList.departmentName',
                    sortable: false
                },
                {
                    key: 'cathedraName',
                    label: 'userList.cathedraName',
                },

                {
                    key: 'blockName',
                    label: 'enu.documentCategory.blockListName',
                    sortable: false
                },




            ],

            isSmall: false,
            isBusy: false,
            totalRows: 0,
            currentPage: 1,
            perPage: 20,
            filter: "",
            selectedRows: [],
            delTeacherDocRelId: null,
            delOverlay: false,
            departments: [],
            departmentId: 0,
            roleId: 0,
            cathedraId: 0,
            blockId: 0,
            docTypeIndex: 0,
            downdocs: []


        }
    },

    methods: {

        hasRole(roleName) {
            let roleNames = this.loginedUser.roles;
            if (roleNames.length > 0) {
                //alert(JSON.stringify(roleNames));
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

        downloadDoc(row) {

            let teacherDocRelId = row.item.teacherDocRelId;
            let userId = row.item.userId;
            let fileName = row.item.fileName;

            //  alert(teacherDocRelId + " "+userId);
            if (Number(teacherDocRelId) > 0 && Number(userId) > 0) {

                axios.post(apiDomain + '/admin/enu/expert/admindownload',
                    {
                        'teacherDocRelId': teacherDocRelId,
                        'userId': userId
                    },
                    {
                        responseType: 'blob', // important
                        headers: getHeader()
                    }
                )
                    .then((response) => {
                        //alert(JSON.stringify(response.data));
                        const url = window.URL.createObjectURL(new Blob([response.data]));
                        const link = document.createElement('a');
                        link.href = url;
                        link.setAttribute('download', fileName);

                        document.body.appendChild(link);
                        link.click();
                    });
            }

        },

        hideModal() {
            //alert("hide detected");
            this.delTeacherDocRelId = null;
            this.$refs['confirm-modal'].hide();
        },

        showConfirmModal(teacherDocRelId) {
            this.$refs['confirm-modal'].show();
            this.delTeacherDocRelId = teacherDocRelId;


        },
        onSelected(items) {
            this.selectedRows = items;
        },
        refreshTable() {
            this.$refs.recordTable.refresh();
        },
        getRefs(refType) {
            axios.get(apiDomain + '/admin/delivery/refs/' + refType, { headers: getHeader() })
                .then(response => {

                    if (refType == 15) {
                        this.departments = response.data;
                        // alert(JSON.stringify(response.data));
                    }
                    if (refType == 18) {
                        this.roles = response.data;
                    }
                    if (refType == 17) {
                        // alert(JSON.stringify(response.data));
                        this.isBusy = false;
                        this.downdoc = response.data;
                        // return (result.items)
                    }

                })
                .catch(() => {
                    //console.log(error.message)
                    //alert("server dr aldaa uuslee");
                }
                )
        },

        recordProvider(ctx) {


            this.isBusy = true;
            ctx.departmentId = this.departmentId;
            ctx.cathedraId = this.cathedraId;
            ctx.roleId = this.roleId;
            let promise = axios.post(apiDomain + '/admin/enu/teachlogs/logdoclist', ctx, { headers: getHeader() });

            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows = result.recordCount;

                // alert(JSON.stringify(result));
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

    },
    created() {
        // this.downGradeCat(ctx);
        this.getRefs(17);
        this.getRefs(3);
        this.getRefs(15);
        this.getRefs(18);


    },

    computed: {
        ...mapState([
            'loginedUser'
        ])
    }
}
</script>
