<template>
    <b-col lg="12">
        <br>
        <b-col lg="12">
            <b-row>
                <!-- <b-col lg="3" class="pt-2">
                    <b-button @click="toRefortUniversity"  size="sm" class="mr-2 no-print btn-outline-clr" block >
                        {{ $t('enu.teacherDocList.ReportUniversity') }}</b-button>
                </b-col> -->
                <b-col lg="1" class="pt-2">
                    <b-button @click="toReportChart"  size="sm" class="mr-2 no-print btn-outline-clr" block>
                        <b-icon icon="bar-chart-line" scale="1.5"></b-icon>
                    </b-button>
                </b-col>
                <b-col class="pt-2">
                    <b-button class="float-right  mr-1 no-print btn-outline-clr" @click="printPage" >
                        <b-icon icon="printer" scale="1.5"></b-icon>
                    </b-button>
                </b-col>
                <b-col lg="1" class="pt-2 no-print">
                    <b-avatar v-b-modal.FeedbackListForEx size="sm-xl" icon="envelope" :badge="countNewMsg" badge-top
                        badge-offset="-0.4em" v-b-tooltip="{ title: $t('system.message') }" variant="warning"></b-avatar>
                </b-col>
            </b-row>

            <b-row>
                <b-col class="pt-2">
                    <h4> <span class="text-center">{{ $t('enu.allShow.title') }}</span> </h4>
                </b-col>
            </b-row>
            <br>
            <b-row class="mr-2 mr-2 no-print">
                <b-col lg="3" class="form-control-sw w-100">

                    <b-input-group size="sm" class="mb-2">
                        <b-input-group-prepend is-text>
                            <b-icon icon="search"></b-icon>
                        </b-input-group-prepend>
                        <b-form-input v-model="filter" type="search" id="colorInput" size="sm" class="no-print"
                            :placeholder="$t('system.searchText')"></b-form-input>
                    </b-input-group>
                </b-col>
                <b-col lg="3">
                    <select class="form-control w-100 no-print" id="departmentId" v-model="departmentId"
                        @change="refreshTable()" :placeholder="$t('system.searchText')">
                        <option value=0>{{ $t('enu.docDepartmentList.chooseBlock') }}</option>

                        <option v-for="(d, k) in departments" :key="k" :value="d.departmentId">
                            {{ $i18n.locale() == 'kz' ? d.departmentName : d.departmentNameRu }}
                        </option>
                    </select>
                </b-col>
               <b-col lg="3">
                    <select class="form-control w-100 no-print" id="cathedraId" v-model="cathedraId"
                        @change="refreshTable()" :placeholder="$t('system.searchText')">
                        <option value=0>{{ $t('comboChooseText.cathedra') }}</option>
                        <option v-for="(c, k) in cathedraes.filter(c => c.departmentId == departmentId)" :key="k"
                            :value=c.cathedraId>
                            {{ $i18n.locale() == 'kz' ? c.cathedraName : c.cathedraNameRu }}
                        </option>

                    </select>
                </b-col>
                 <!-- 
                <b-col lg="3">
                    <select class="form-control w-100" id="roleId" v-model="roleId" @change="refreshTable()">
                        <option value=0>{{ $t('comboChooseText.roles') }}</option>
                        <option v-for="(d, k) in roles" :key="k" :value="d.roleId">
                            {{ $i18n.locale() == 'kz' ? d.roleDefination : d.roleDefinationRu }}
                        </option>
                    </select>
                </b-col> -->

                <b-col>
                    <h6 class="text-right no-print"><strong>{{ $t('system.recordCountText') }}:</strong> {{ totalRows }} </h6>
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
                        <span class="text-clr pl-2"><b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon></span>
                    </template>
                    <template v-slot:cell(blockActions)="row">
                        <b-button @click="row.toggleDetails" variant="outline-primary" size="sm">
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
                                    <span class="text-clr pl-2"><b-icon icon="chevron-compact-down"
                                            font-scale="1.5"></b-icon></span>
                                </template>

                                <template v-slot:cell(docCatActions)="row">
                                    <b-button @click="row.toggleDetails" variant="outline-primary" size="sm">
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

                                <!-- maximum point -->
                                <template #head(maxPoint)="data">
                                    <span class="text-clr">{{ $t(data.label) }}</span>
                                </template>

                                <!-- planned point -->
                                <template #head(plannedPoint)="data">
                                    <span class="text-clr">{{ $t(data.label) }}</span>
                                </template>
                                <template v-slot:cell(plannedPoint)="row">
                                    <!-- {{row.item}} -->
                                    {{ Math.round(row.item.plannedPoint) }}
                                </template>
                                <!--Persent value-->>
                                <template #head(persentColculation)="data">
                                    <span class="text-clr">{{ $t(data.label) }}</span>
                                </template>
                                <template v-slot:cell(persentColculation)="row">
                                    <strong class="text-clr">{{ row.item.persentColculation }}</strong>
                                </template>
                                <!-- taken point -->
                                <template #head(takenPoint)="data">
                                    <span class="text-clr">{{ $t(data.label) }}</span>
                                </template>
                                <template v-slot:cell(takenPoint)="row">
                                    {{ Math.round(row.item.takenPoint) }}
                                </template>

                                <!-- categordin bashanda shigatin docummentter -->
                                <template v-slot:row-details="row">
                                    <b-card>
                                        <h6>{{ $t('enu.documentList.title') }}</h6>
                                        <b-table striped :fields="docFields" hover table-variant="primary"
                                            :items="row.item.docs">
                                            <!-- docCatName name -->
                                            <template #head(docName)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(docName)="row">
                                                {{ $i18n.locale() == 'kz' ? row.item.docName : row.item.docNameRu }}
                                            </template>
                                            <template #head(formula)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>

                                            <template v-slot:cell(formula)="row">
                                                {{ row.item.formulaDoc ? (($i18n.locale() == 'kz' ?
                                                    row.item.formulaDoc : row.item.formulaDocRu) + " ==> " + row.item.formula) : "--"
                                                }}
                                            </template>

                                            <!-- maximum point ball -->
                                            <template #head(maxPoint)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>

                                            <template v-slot:cell(maxPoint)="row">
                                                {{ row.item.docType == 1 ? Math.round(row.item.maxPoint) :
                                                    Math.round(row.item.plannedPoint) }}
                                            </template>
                                            <!-- URL and doc-->
                                            <template #head(techdescription)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(techdescription)="row">
                                                <span style="max-width:300px; word-wrap:break-word; display:inline-block;">
                                                    {{ row.item.techdescription }}
                                                    <br>

                                                </span>
                                                <hr v-if="row.item.fileName != '' && row.item.fileName">
                                                <b-dropdown  v-if="(row.item.fileName!='' && row.item.fileName) || (row.item.fileNameExpert!='' && row.item.fileNameExpert)" id="dropdown-1" variant="warning" :text="$t('system.download')"
                                                    class="m-md-2">
                                                    <b-dropdown-item variant="primary" size="sm"
                                                        v-if="row.item.fileName != '' && row.item.fileName"
                                                        @click="downloadDoc(row, row.item.fileName)">
                                                        <b-icon icon="download"></b-icon>
                                                        {{ $t('enu.teacherDocList.downloadDocument') }}</b-dropdown-item>

                                                    <b-dropdown-item variant="primary"
                                                        v-if="row.item.fileNameExpert != '' && row.item.fileNameExpert"
                                                        @click="downloadDocExpert(row, row.item.teacherDocRelId, row.item.fileNameExpert)">
                                                        <b-icon icon="download"></b-icon>
                                                        {{ $t('enu.teacherDocList.downloadDocExpert') }}
                                                    </b-dropdown-item>
                                                </b-dropdown>

                                                <br>
                                            </template>
                                            <template #head(subdivision)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(subdivision)="row">
                                                {{ $i18n.locale() == 'kz' ? row.item.subdivisionName :
                                                    row.item.subdivisionNameRu }}
                                            </template>
                                            <template #head(status)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(status)="row">
                                                <b-alert variant="success" class="status" show v-if="row.item.docStatus ==1 && row.item.checkedUserId>0">{{
                                                    $t('commissionList.commagree') }}</b-alert>
                                                <b-alert variant="warning" class="status" show v-if="row.item.docStatus == 0 && row.item.checkedUserId==0">{{
                                                    $t('enu.teacherDocList.notViewed') }}</b-alert>
                                                <b-alert variant="danger" class="status" show v-if="row.item.docStatus == 0 && row.item.checkedUserId>0">{{
                                                    $t('commissionList.commdisagree') }}</b-alert>
                                            </template>  
                                            <template #head(agreeComment)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(agreeComment)="row">
                                                {{ row.item.agreeComment || row.item.desagreeComment }}
                                            </template>
                                            <!-- planned point -->
                                            <template #head(plannedPoint)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(plannedPoint)="row">
                                                {{ row.item.docType == 1 ? Math.round(row.item.maxPoint) :
                                                    Math.round(row.item.plannedPoint) }}
                                            </template>
                                            <!-- taken point -->
                                            <template #head(takenPoint)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(takenPoint)="row">
                                                <strong class="text-clr">{{ Math.round(row.item.takenPoint) }}</strong>

                                            </template>
                                            <template #head(docActions)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(docActions)="row">
                                                <!-- v-if="Number(row.item.catDownGrade)==1 || Number(row.item.isExpert)==1 " -->
                                                <b-button variant="danger" size="sm" class="mr-2"
                                                    @click="showConfirmModal(row.item.teacherDocRelId)">
                                                    {{ $t('commissionList.delete') }}
                                                </b-button>
                                                <br>
                                                <br>

                                            </template>


                                        </b-table>
                                        <b-row>
                                            <b-col lg="12" class="text-right py-2">
                                                <b-button size="sm" variant="warning"
                                                    @click="row.toggleDetails">{{ $t('enu.system.closeSubDocument') }}</b-button>
                                            </b-col>
                                        </b-row>
                                    </b-card>
                                </template>
                            </b-table>

                            <b-row>
                                <b-col lg="12" class="text-right py-2">
                                    <b-button size="sm" variant="primary"
                                        @click="row.toggleDetails">{{ $t('enu.system.closeSubCategory') }}</b-button>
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
                    <!-- Main  -->
                    <!-- <template #head(firstName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(fistName)="row">
                        {{row.item.firatName}}
                    </template> 
                     <template #head(thirName)="data">
                         <span class="text-clr">{{$t(data.label)}}</span>
                     </template>
                     <template v-slot:cell(thirName)="row">
                        {{row.item.thirName}}
                    </template> -->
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

                    <!-- maximum point -->
                    <template #head(maxPoint)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <!-- {{row.item}} -->
                    <!-- planned point -->
                    <template #head(plannedPoint)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(plannedPoint)="row">
                        <span class="no-print"> {{ Math.round(row.item.plannedPoint) }}</span>
                    </template>
                    <!-- taken point -->
                    <template #head(takenPoint)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template v-slot:cell(takenPoint)="row">
                        {{ Math.round(row.item.takenPoint) }}
                    </template>
                    <template #head(reportandplanDownload)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>  
                    
                    <template v-slot:cell(reportandplanDownload)="row" >
                        <span style="max-width:300px; word-wrap:break-word; display:inline-block;">                                                                                               
                                                                                                                                                                  
                        
                        <b-dropdown b-tooltip :title="$t('system.download')" class="m-md-2" variant="primary" > 
                            <template #button-content>
                                <b-icon icon="download" aria-hidden="true"></b-icon>
                            </template>                                               
                            <b-dropdown-item 
                                v-for="file in row.item.planAndReports"
                                :key="file"
                                variant="primary"
                                size="sm"  

                                @click="downloadFile(file.fileId,file.fileName,file.userId)"
                            >                                                    
                                <b-icon icon="download"></b-icon>
                                {{ file.fileType==1 ? $t('enu.teacherlist.planDownload'):$t('enu.teacherlist.reportDownload')}}
                                
                            </b-dropdown-item> 
                            <span v-if="row.item.planAndReports.length==0">{{ $t('system.fileNotUploaded') }}</span>
                        </b-dropdown>                                             
                        </span>
                       
                        
                    </template>
                    <!-- <template #head(extraPoint)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template> 
                    <template v-slot:cell(extraPoint)="row">
                        <b-button   block  variant="primary"  class="mr-2 mr-2 no-print" size="sm" @click="postConfirm(row,1)">
                            {{$t('allshowPage.addExtraBall')}}
                        </b-button>  
                    </template> -->
                    <!-- <template #head(percent)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>
                    <template #head(intervalPercent)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template>

                    <template #head(sizeRewards)="data">
                        <span class="text-clr">{{ $t(data.label) }}</span>
                    </template> -->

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
                        <div class="text-center text-clr my-2">
                            <b-spinner class="align-middle"></b-spinner>
                            <strong>Жүктелуде...</strong>
                        </div>
                    </template>
                </b-table>

            </b-col>

            <b-col lg="12">
                <b-pagination  v-model="currentPage" :total-rows="totalRows" :per-page="perPage" align="fill" size="sm" :limit="20" class="my-0 no-print"> </b-pagination>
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
            <AddDocRelComplaint :refreshRecordTable="refreshRecordTable" />
            <FeedbackList :refreshRecordTable="refreshRecordTable" />
        </b-row>

    </b-col>
</template>

<script>

import { apiDomain, getHeader, logoutMain } from "@/config/config";
import { mapState } from 'vuex';
import { EventBus } from '@/EventBus.js';
import AddDocRelComplaint from "@/components/enu/modal/AddDocRelComplaint";
import axios from 'axios';
import FeedbackList from "@/components/enu/modal/FeedbackList";
import Vue from "vue";
export default {
    name: "SuperviserAllReport",

    components: {
        AddDocRelComplaint,
        FeedbackList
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
                // {
                //     key: 'maxPoint',
                //     label: 'enu.blockForm.maxPoint',

                // },
                // {
                //     key: 'plannedPoint',
                //     label: 'enu.teacherDocList.plannedPoint',

                // },
                // {
                //     key: 'persentColculation',
                //     label: 'enu.persentValue.text',
                // },

                // {
                //     key: 'takenPoint',
                //     label: 'enu.teacherDocList.takenPoint',

                // }
            ],
            docFields: [
                {
                    key: 'docName',
                    label: 'enu.docForm.docName',

                },
                {
                    key: 'subdivision',
                    label: 'enu.teacherDocList.agreesubdivision',

                },
                {
                    key: 'techdescription',
                    label: 'enu.teacherDocList.Techdescription',

                },
                {
                    key: 'status',
                    label: 'enu.teacherDocList.status',
                    thStyle:{"width":"150px"}  
                }, 
                {
                    key: 'agreeComment',
                    label: 'enu.teacherDocList.agreeComment',

                },
                // {
                //     key: 'formula',
                //     label: 'commisionList.techerRelFormula',

                // },
                // {
                //     key: 'maxPoint',
                //     label: 'enu.blockForm.maxPointWr',

                // },

                // {
                //     key: 'takenPoint',
                //     label: 'enu.teacherDocList.takenPoint',

                // },
                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',

                }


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
                // {
                //    key: 'firstName',
                //     label: 'userList.firstName',
                //     sortable: false
                // },
                // {
                //    key: 'thirName',
                //    label: 'userList.thirName',
                //    sortable: false
                // },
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
                    key: 'reportandplanDownload',
                    label:'enu.teacherlist.reportandplanDownload',
                },

                {
                    key: 'blockName',
                    label: 'enu.documentCategory.blockListName',
                    sortable: false
                },

                // {
                //     key: 'maxPoint',
                //     label: 'enu.blockForm.maxPoint',
                //     sortable: false
                // },

                // {
                //     key: 'plannedPoint',
                //     label: 'enu.teacherDocList.plannedPoint',
                //     thClass: 'no-print',
                //     tdClass: 'no-print',
                //     sortable: false
                // },

                // {
                //     key: 'takenPoint',
                //     label: 'enu.teacherDocList.takenPoint',
                // },
                // {
                //     key: 'extraPoint',
                //     label: 'enu.teacherDocList.extraPoint',
                //     thClass:'no-print',
                //     sortable: false
                // },
                // {
                //     key: 'percent',
                //     label: 'enu.teacherDocList.Percent',
                //     sortable: true
                // },

                // {
                //     key: 'intervalPercent',
                //     label: 'enu.teacherDocList.intervalPercent',
                //     sortable: false
                // },
                // {
                //     key: 'sizeRewards',
                //     label: 'enu.teacherDocList.sizeRewards',
                //     sortable: false
                // }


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
            cathedraes: [],
            roles: [],
            departmentId: 0,
            cathedraId: 0,
            roleId: 0,
            blockId: 0,
            docTypeIndex: 0,
            downdocs: [],
            countNewMsg: 0

        }
    },

    methods: {

        downloadFile(fileId,fileName,userId){         
            axios.post(apiDomain+'/admin/enu/kpibuisness/downloadAlldoc',
                {
                    'fileId':fileId,
                    'userId':userId
                },
                {
                  responseType: 'blob', // important
                  headers:getHeader()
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
        },
        
        printPage() {
            window.print();
        },

        deleteDocument() {
            // alert("do something "+this.delTeacherDocRelId);  
            this.delOverlay = true;
            axios.post(apiDomain + '/admin/enu/kpibuisness/deltedoc',
                { 'teacherDocRelId': this.delTeacherDocRelId },
                { headers: getHeader() })
                .then(() => {
                    this.delOverlay = false;
                    this.$refs.recordTable.refresh();
                    this.hideModal();
                })
                .catch(error => {
                    this.delOverlay = false;
                    alert(error.message);
                });

        },


        postConfirm(docRow, isExpert) {
            EventBus.$emit('postTechConfirm', docRow.item.userId, docRow.item.blockId, docRow.item.userName, isExpert);
        },

        refreshRecordTable() {
            this.$refs.recordTable.refresh();

        },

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


        toRefortUniversity(){
            this.$router.push({name:"RefortUniversity"});
            EventBus.$emit('postBlockId', this.blockId)
        },
        toReportChart() {
            this.$router.push({ name: "ChartCathedraHead" });
        },

        downloadDoc(row) {

            let teacherDocRelId = row.item.teacherDocRelId;
            let userId = row.item.userId;
            let fileName = row.item.fileName;

            //   alert(teacherDocRelId + " "+userId);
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

        downloadDocExpert(row, teacherDocRelId, fileNameExpert) {

            let userId = row.item.userId;
            //  alert(teacherDocRelId + " "+userId+ " "+fileNameExpert);
            if (Number(teacherDocRelId) > 0) {

                axios.post(apiDomain + '/admin/enu/expert/exprtdownload',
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
                        // alert(JSON.stringify(response.data));
                        const url = window.URL.createObjectURL(new Blob([response.data]));
                        const link = document.createElement('a');
                        link.href = url;
                        link.setAttribute('download', fileNameExpert);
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

        onSelected(items) {
            this.selectedRows = items;
        },

        showConfirmModal(teacherDocRelId) {
            this.$refs['confirm-modal'].show();
            this.delTeacherDocRelId = teacherDocRelId;

        },
        refreshTable() {
            this.$refs.recordTable.refresh();
        },
        getRefs(refType) {
            axios.get(apiDomain + '/admin/delivery/refs/' + refType, { headers: getHeader() })
                .then(response => {

                    if (refType == 15) {
                        this.departments = response.data;

                    }
                    if (refType == 21) {
                        this.cathedraes = response.data;

                    }
                    if (refType == 18) {
                        this.roles = response.data;
                    }

                    if (refType == 39) {
                        const res = response.data;
                        this.countNewMsg = res[0].coutMsg
                    }


                })
                .catch(error => {
                    this.isLoad = false
                    if (error.message == "Request failed with status code 401") {
                        this.$bvToast.toast(Vue.i18n.translate('system.inTime') + "!!!", {
                            title: Vue.i18n.translate('system.errorTitle'),
                            toaster: 'b-toaster-top-center',
                            autoHideDelay: 5000,
                            variant: "danger",
                        })
                        setTimeout(logoutMain, 3000);
                    } else {
                        alert(error.message);
                    }
                    return [];
                });
        },

        recordProvider(ctx) {
            this.isBusy = true;
            ctx.roleId = this.roleId;
            ctx.departmentId = this.departmentId;
            ctx.cathedraId = this.cathedraId;
            ctx.blockId=this.blockId;
            //alert("after :"+this.blockId);
            let promise = axios.post(apiDomain + '/admin/enu/report/decanlistforrep', ctx, { headers: getHeader() });
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows = result.recordCount;
                return (result.items)
            })
                .catch(error => {
                    this.isLoad = false
                    if (error.message == "Request failed with status code 401") {
                        this.$bvToast.toast(Vue.i18n.translate('system.inTime') + "!!!", {
                            title: Vue.i18n.translate('system.errorTitle'),
                            toaster: 'b-toaster-top-center',
                            autoHideDelay: 5000,
                            variant: "danger",
                        })
                        setTimeout(logoutMain, 3000);
                    } else {
                        this.$bvToast.toast(error.message, {
                            title: Vue.i18n.translate('system.errorTitle'),
                            toaster: 'b-toaster-top-center',
                            autoHideDelay: 5000,
                            variant: "danger",
                        })
                    }
                    return [];
                });
        },

        reloadPage(blockId) {
            this.blockId=blockId;
            //window.location.reload();
            this.refreshTable();          
        }
    },
    created() {
        this.getRefs(17);
        this.getRefs(21);
        this.getRefs(3);
        this.getRefs(15);
        this.getRefs(18);
        this.getRefs(39);
        var vm = this;
        EventBus.$on("backrefresh", () => vm.reloadPage());
        EventBus.$on("blockSelected", (blockId) => vm.reloadPage(blockId));
 
    },

    computed: {
        ...mapState([
            'loginedUser'
        ]),

    }
}
</script>
<style scoped>
@media print {

    .no-print,
    .no-print * {
        display: none !important;
    }
}

@media print {

    .show-print,
    .show-print * {
        display: block !important;
        width: 100% !important;
    }
}
</style>
