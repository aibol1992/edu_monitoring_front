<template>    
    <b-col lg="12">
        <b-row>
            <b-col lg="5" class="pt-2" >
                <b-button @click="toComplaintListForExpert"  size="sm" class="mr-2 btn-outline-clr" block>
                    {{$t('enu.teacherDocList.appeals')}}  
                </b-button>  

                <h4 class="pt-3"> <span class="text-center">{{$t('enu.documentComList.title')}}</span> </h4>  
            </b-col>
          
            <!-- <b-col lg="6" class="pt-2" >
                <b-row>                          
                    <iframe v-if="$i18n.locale()=='kz'" class="mr-2" width="300" height="120" src="https://www.youtube.com/embed/v46W9QG-mck" title="каз эксперт 2022"  frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>                     
                    <iframe v-if="$i18n.locale()=='ru'" class="mr-2"  width="300" height="120" src="https://www.youtube.com/embed/sSv-uIs2LU8" title="рус эксперт 2022" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </b-row>
            </b-col> -->
            <b-col  class="pt-3 text-right" >               
                <b-avatar class="float-right" v-b-modal.FeedbackListForEx size="lg"  icon="envelope" :badge="countNewMsg" badge-top badge-offset="-0.5em"  v-b-tooltip="{ title: $t('enu.teacherDocList.feedBackHis')}" variant="warning"></b-avatar>
            </b-col>
                  
        </b-row>      
        <b-col lg="12" >                 
                          
            <b-row class="pt-2">              
                <b-col lg="3" class="form-control-sw w-100"  >
                    <b-input-group size="sm" class="mb-2">
                        <b-input-group-prepend is-text>
                        <b-icon icon="search"></b-icon>
                        </b-input-group-prepend>
                        <b-form-input
                            v-model="filter"
                            type="search"
                            id="colorInput"
                            size="sm"
                            :placeholder="$t('system.searchText')"
                        ></b-form-input>
                    </b-input-group>
                    
                </b-col>
                                  
                <b-col lg="3">                    
                    <select class="form-control w-100"
                        id="departmentId"
                        v-model="departmentId"  
                        @change="refreshTable()"
                        :placeholder="$t('system.searchText')"
                        size="sm"
                        >
                        <option value=0>{{$t('enu.docDepartmentList.chooseBlock')}}</option>
                        <option v-for="(d,k) in departments" :key="k" :value="d.departmentId"> 
                        {{$i18n.locale()=='kz' ? d.departmentName : d.departmentNameRu}}    
                        </option>
                    </select>                
                </b-col>
                <b-col lg="3" sm="auto" md="12">
                    <select v-model="blockId" id="blockId" class="form-control" @change="refreshTable()">
                        <option value="0">{{ $t('enu.docCatList.chooseBlock') }}</option>
                        <option v-for="(b, k) in blocks" :key="k" :value="b.blockId">
                            {{ $i18n.locale() == 'kz' ? b.blockName : b.blockNameRu }}
                        </option>
                    </select>
                </b-col>
                <!-- <b-col lg="3">
                    <select class="form-control w-100"
                        id="roleId"
                        v-model="roleId"  
                        size="sm"
                        @change="refreshTable()">                  
                        <option value=0>{{$t('comboChooseText.roles')}}</option>
                        <option v-for="(d,k) in roles" :key="k" :value="d.roleId"> 
                        {{$i18n.locale()=='kz' ? d.roleDefination : d.roleDefinationRu}}    
                        </option>
                    </select>  
                </b-col> -->
                <b-col>
                <h6 class="text-right"><strong >{{$t('system.recordCountText')}}:</strong> {{totalRows}} </h6> 
                </b-col>            
            </b-row>                   
              
           
        </b-col>
        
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
                   @row-selected="onSelected">
                    
                    <!-- block ashatin icon -->
                    <template #head(blockActions)="row">
                        <span class="text-success pl-2 "><b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon></span>
                    </template>
                    <template v-slot:cell(blockActions)="row">
                        <b-button @click="showDocCats(row)" 
                            variant="outline-success"  size="sm" >
                           <b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon>
                        </b-button>
                    </template>

                    <!-- blocktin ishindegi document categoyalari  -->
                    <template v-slot:row-details="row">
                        <b-card>
                            <b-row>
                                <b-col lg="12">
                                    
                                    <h6>{{$t('enu.teacherDocListSunDocCatListTitle')}}</h6>
                                </b-col>
                            </b-row>                        

                            <b-table striped :fields="docCatFields" hover
                                    table-variant="warning" :items="row.item.docCats">

                                    <template #head(docCatActions)>
                                        <span class="text-success pl-2"><b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon></span>
                                    </template>

                                    <template v-slot:cell(docCatActions)="row">
                                        <b-button @click="showCatDocs(row)" 
                                            variant="outline-success"  size="sm" >
                                            <b-icon icon="chevron-compact-down" font-scale="1.5"></b-icon>
                                        </b-button>    
                                     </template>

                                    <!-- docCatName name --> 
                                    <template #head(docCatName)="data">
                                        <span class="text-clr">{{$t(data.label)}}</span>
                                    </template>
                                    <template v-slot:cell(docCatName)="row">
                                        {{$i18n.locale()=='kz' ? row.item.docCatName : row.item.docCatNameRu}}
                                    </template>
                                
                                    <!-- maximum point -->
                                    <template #head(maxPoint)="data">
                                        <span class="text-clr">{{$t(data.label)}}</span>
                                    </template>
                                                                
                                    <!-- planned point -->
                                      <template #head(plannedPoint)="data">
                                        <span class="text-clr">{{$t(data.label)}}</span>
                                    </template>
                                    <template v-slot:cell(plannedPoint)="row">
                                        {{Math.round(row.item.plannedPoint)}}
                                    </template>
                    
                                    <!-- taken point -->
                                    <template #head(takenPoint)="data">
                                        <span class="text-clr">{{$t(data.label)}}</span>
                                    </template>
                                     <template v-slot:cell(takenPoint)="row">
                                        {{Math.round(row.item.takenPoint)}}
                                    </template> 

                                <!-- categordin bashanda shigatin docummentter -->
                                <template v-slot:row-details="doc">
                                    <b-card>
                                        <h6>{{$t('enu.documentList.title')}}</h6>

                                        <b-table striped :fields="docFields" hover
                                            table-variant="success" :items="doc.item.docs">
                                           
                                            <template #head(docName)="data">
                                                <span class="text-clr">{{$t(data.label)}}</span>
                                            </template>
                                            <template v-slot:cell(docName)="cd">
                                                {{$i18n.locale()=='kz' ? cd.item.docName : cd.item.docNameRu}}
                                            </template>                                    
                                                                                  
                                            <template #head(maxPoint)="data"> 
                                                <span class="text-clr">{{$t(data.label)}}</span>
                                            </template>

                                            <template v-slot:cell(maxPoint)="cd">
                                               {{cd.item.docType==1 ? cd.item.maxPoint : 
                                                     cd.item.plannedPoint}} 
                                            </template>
                                           
                                            <template #head(techdescription)="data">
                                                <span class="text-clr">{{$t(data.label)}}</span>
                                            </template>

                                            <template v-slot:cell(techdescription)="dow" >
                                                <span style="max-width:300px; word-wrap:break-word; display:inline-block;">                                                                                               
                                                {{dow.item.techdescription}}                                                                                                                                           
                                                <hr v-if="(dow.item.fileName!='' || dow.item.fileNameExpert!='') || (dow.item.fileName || dow.item.fileNameExpert)">
                                                <b-dropdown v-if="(dow.item.fileName!='' && dow.item.fileName) || dow.item.fileNameExpert!='' && dow.item.fileNameExpert" id="dropdown-1" variant="warning" v-b-tooltip :title="$t('system.download')" class="m-md-2"> 
                                                    <template #button-content>
                                                        <b-icon icon="download" aria-hidden="true"></b-icon>
                                                    </template>                                               
                                                    <b-dropdown-item 
                                                       variant="primary"
                                                       size="sm"                                                                                                       
                                                       v-if="dow.item.fileName!='' && dow.item.fileName"
                                                       @click="downloadDoc(row,dow.item.teacherDocRelId,dow.item.fileName)"
                                                    >                                                    
                                                    <b-icon icon="download"></b-icon>
                                                    {{$t('enu.teacherDocList.downloadDocument')}}
                                                </b-dropdown-item> 
                                                <b-dropdown-item variant="primary"
                                                    v-if="dow.item.fileNameExpert!='' && dow.item.fileNameExpert"
                                                    @click="downloadDocExpert(row,dow.item.teacherDocRelId,dow.item.fileNameExpert)"
                                                >                                                        
                                                    <b-icon icon="download"></b-icon>
                                                    {{$t('enu.teacherDocList.downloadDocExpert')}}
                                                    </b-dropdown-item> 
                                                </b-dropdown>                                             
                                                </span>

                                                <span
                                                    style="max-width:300px; word-wrap:break-word; display:inline-block;">
                                                    {{ row.item.techdescription }}
                                                    <hr v-if="row.item.fileName != '' && row.item.fileName">
                                                    <b-button v-if="row.item.fileName != '' && row.item.fileName"
                                                        size="sm" class="float-left" variant="success" v-b-tooltip
                                                        :title="$t('system.download')"
                                                        @click="downloadDoc(row.item.teacherDocRelId, row.item.fileName)">
                                                        <b-icon icon="download"></b-icon>
                                                        <!-- {{ $t('enu.teacherDocList.downloadDocument')}} -->
                                                    </b-button>
                                                    <!-- <b-dropdown id="dropdown-1" variant="success"
                                                        :text="$t('system.download')" class="m-md-2">
                                                        <b-dropdown-item variant="success"
                                                            v-if="row.item.fileName != '' && row.item.fileName" size="sm"
                                                            class="float-left"
                                                            @click="downloadDoc(row.item.teacherDocRelId, row.item.fileName)">
                                                            <b-icon icon="download"></b-icon>
                                                            {{ $t('enu.teacherDocList.downloadDocument')
                                                            }}</b-dropdown-item>

                                                        <b-dropdown-item variant="primary"
                                                            v-if="row.item.fileNameExpert != '' && row.item.fileNameExpert"
                                                            @click="downloadDocExpert(row)">
                                                            <b-icon icon="download"></b-icon>
                                                            {{ $t('enu.teacherDocList.downloadDocExpert') }}
                                                        </b-dropdown-item>
                                                    </b-dropdown> -->

                                                </span>
                                            </template>

                                            <template #head(subdivision)="data">
                                                <span class="text-clr">{{$t(data.label)}}</span>
                                            </template>

                                            <template v-slot:cell(subdivision)="row">
                                                {{$i18n.locale()=='kz' ? row.item.subdivisionName : row.item.subdivisionNameRu}}
                                            </template>

                                            <template #head(formula)="data">
                                                <span class="text-clr">{{$t(data.label)}}</span>
                                            </template>
                                            
                                            <template v-slot:cell(formula)="row">
                                                {{ row.item.formulaDoc ? ( ($i18n.locale()=='kz' ? row.item.formulaDoc:row.item.formulaDocRu)+" ==>  "+row.item.formula) : "--" }}
                                            </template>

                                            <template #head(plannedPoint)="data">
                                                <span class="text-clr">{{$t(data.label)}}</span>
                                            </template>
                                            
                                            <template v-slot:cell(plannedPoint)="row">
                                                <strong class="text-clr">{{Math.round(row.item.plannedPoint)}}</strong>
                                            </template>

                                            <template #head(takenPoint)="data">
                                                <span class="text-clr">{{$t(data.label)}}</span>
                                            </template>
                                            
                                            <template v-slot:cell(takenPoint)="row">
                                                <strong class="text-clr">{{Math.round(row.item.takenPoint)}}</strong>
                                            </template>
                                            <template #head(status)="data">
                                                <span class="text-clr">{{ $t(data.label) }}</span>
                                            </template>
                                            <template v-slot:cell(status)="row">
                                                <b-alert variant="success" class="status" show v-if="row.item.checkedUserId != 0">{{
                                                    $t('enu.teacherDocList.viewed') }}</b-alert>
                                                <b-alert variant="danger" class="status" show v-if="row.item.checkedUserId == 0">{{
                                                    $t('enu.teacherDocList.notViewed') }}</b-alert>
                                            </template>  
                                            
                                            <template #head(agreeComment)="data">
                                                <span class="text-clr">{{$t(data.label)}}</span>
                                            </template>                                           

                                            <template v-slot:cell(agreeComment)="row">
                                                <span style="max-width:300px; word-wrap:break-word; display:inline-block;"> 
                                                    {{row.item.agreeComment||row.item.desagreeComment}}
                                                </span>
                                            </template>                                           
                                            
                                            <template #head(docActions)="data">
                                                <span class="text-clr">{{$t(data.label)}}</span>
                                            </template>
                                           
                                            <template v-slot:cell(docActions)="ac" >
                                              
                                                <b-row> 
                                                    <!-- {{ac.item}} -->
                                                    <!-- expertStatus bul toltiruga dostup, poinType 2 bolsa ozibagalaidi doc 0 bolsa rastaitin doc, teacherView bagalaytin doc -->
                                                    <!-- rastau-->
                                                    <b-button pill v-if="ac.item.teacherView==0 && expertStatus==1 && ac.item.poinType!=2"   size="sm" v-b-tooltip="{ title: $t('commissionList.agree')}" id=agree variant="success"  class="mr-2" @click="changeConfirm(ac,1)">
                                                        <b-icon icon="check-circle"></b-icon>                                                    
                                                    </b-button>                                                
                                                    <!-- bagalay -->                                                 
                                                    <b-button pill v-if="ac.item.teacherView==1 && expertStatus==1 && ac.item.poinType!=2" size="sm" id=addSelectBall v-b-tooltip :title="$t('commissionList.downGrade')" variant="btn btn-warning"   class="mr-2" @click="addSelectBall(ac,1)">
                                                        <b-icon icon="check2-square"></b-icon> 
                                                    </b-button>
                                                    <!-- ozgerty bagalaydin -->                                                 
                                                    <b-button pill v-if="ac.item.teacherView==1 && expertStatus==1 && ac.item.poinType!=2" size="sm" id=addSelectBall v-b-tooltip :title="$t('system.updateButton')" variant="btn btn-warning"   class="mr-2" @click="addSelectBall(ac,1)">
                                                        <b-icon icon="pencil-square"></b-icon> 
                                                    </b-button>
                                                    <!-- ozi baga koyadi -->
                                                    <b-button v-if="ac.item.poinType==2 && ac.item.docStatus==0 && expertStatus==1" size="sm" v-b-tooltip="{ title: $t('commissionList.downGrade')}" id=downGrade  variant="btn btn-success"   class="mr-2" @click="addDownConfirm(ac,1)">
                                                        <b-icon icon="check2-square"></b-icon> 
                                                    </b-button>
                                                    <!-- ozgerty ozi baga koyadi-->
                                                    <b-button pill v-if="expertStatus==1 && ac.item.poinType==2 && ac.item.docStatus==1 && ac.item.docType!=3" size="sm" v-b-tooltip="{ title: $t('system.updateButton')}" id=downGrade  variant="btn btn-success"  class="mr-2" @click="addSelectBall(ac,1)">
                                                        <b-icon icon="pencil-square"></b-icon>  
                                                    </b-button>                                                                                                                                              
                                                    <!-- ozgertu -->                                        
                                                    <b-button pill v-if="ac.item.teacherView==0 && expertStatus==1 && ac.item.poinType!=2"  size="sm" variant="primary"  class="mr-2" v-b-tooltip :title="$t('system.updateButton')" @click="changeTechDoc(ac,1)">
                                                        <b-icon icon="pencil-square"></b-icon>                            
                                                    </b-button>
                                                    <!-- rastamau -->
                                                    <b-button pill v-if="ac.item.teacherView==0 && expertStatus==1 && ac.item.poinType!=2"  size="sm" variant="danger" v-b-tooltip :title="$t('commissionList.disagree')"  class="mr-2" @click="changeConfirm(ac,0)">
                                                        <b-icon icon="bookmark-x-fill"></b-icon>                                                        
                                                    </b-button>
                                                    <!-- joyu -->
                                                    <b-button  pill v-if="expertStatus==1 && ac.item.poinType==2 && ac.item.docStatus==1" size="sm" v-b-tooltip :title="$t('commissionList.delete')" variant="danger" class="mr-2"  @click="showConfirmModal(ac.item.teacherDocRelId)">
                                                        <b-icon icon="x"></b-icon>  
                                                    </b-button>    
                                                </b-row>
                                            </template>
                                        </b-table>
                                        <b-row>
                                            <b-col lg="12" class="text-right py-2">
                                                <b-button size="sm" variant="warning" @click="row.toggleDetails">{{$t('enu.system.closeSubDocument')}}</b-button>
                                            </b-col>
                                        </b-row>
                                    </b-card>
                                </template>
                            </b-table>
                                                     
                            <b-row>                               
                                <b-col lg="12" class="text-right py-2">                                   
                                    <b-button size="sm" variant="success" @click="row.toggleDetails">{{$t('enu.system.closeSubCategory')}}</b-button>
                                </b-col>
                            </b-row>
                        </b-card>
                    </template>

                    <!-- block name -->                     
                    <template #head(blockName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(blockName)="row">
                        {{$i18n.locale()=='kz' ? row.item.blockName : row.item.blockNameRu}}
                    </template>
                    <template #head(lastName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                     <template v-slot:cell(lastName)="row">
                        {{row.item.lastName}}
                    </template>
                    <!-- Main  -->
                    <template #head(firstName)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(fistName)="row">
                        {{row.item.firatName}}
                    </template> 
                     <template #head(departmentName)="data">
                         <span class="text-clr">{{$t(data.label)}}</span>
                    </template>           
                    <template v-slot:cell(departmentName)="row">
                         {{$i18n.locale()=='kz' ? row.item.departmentName : row.item.departmentNameRu}}
                    </template> 
                     <template #head(cathedraName)="data">
                         <span class="text-clr">{{$t(data.label)}}</span>
                    </template>           
                    <template v-slot:cell(cathedraName)="row">
                         {{$i18n.locale()=='kz' ? row.item.cathedraName : row.item.cathedraNameRu}}
                    </template>            
                    <!-- maximum point -->
                    <template #head(maxPoint)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                    <!-- planned point -->
                    <template #head(plannedPoint)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                      <template v-slot:cell(plannedPoint)="row">
                         {{Math.round(row.item.plannedPoint)}}
                    </template>
                    <!-- taken point -->
                    <template #head(takenPoint)="data">
                        <span class="text-clr">{{$t(data.label)}}</span>
                    </template>
                     <template v-slot:cell(takenPoint)="row">
                         {{Math.round(row.item.takenPoint)}}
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
                <b-pagination
                    v-model="currentPage"
                    :total-rows="totalRows"
                    :per-page="perPage"
                    :limit="20"
                    align="fill"
                    size="sm"
                    class="my-0 custom-pagination"
                    
                ></b-pagination>
                <b-modal ref="confirm-modal" hide-footer :title="$t('system.confirmMsg')" @hide="hideModal">
                    <b-overlay :show="delOverlay" rounded="sm">                       
                        <b-button class="mt-3 " size="sm" variant="outline-danger" block @click="deleteDocument">Ok</b-button>
                        <b-button class="mt-2" size="sm" variant="outline-warning" block @click="hideModal">Cancel</b-button>
                    </b-overlay>
                </b-modal>
                
            </b-col>
         
          <AddComment :refreshRecordTable="refreshRecordTable"/>
          <AddExpertDocument :refreshRecordTable="refreshRecordTable"/>
          <AddDowmGrade :refreshRecordTable="refreshRecordTable"/>
          <ChangeTechDocs :refreshRecordTable="refreshRecordTable"/>
          <AddSelectBall :refreshRecordTable="refreshRecordTable"/>
          <FeedbackList :refreshRecordTable="refreshRecordTable"/>
        </b-row>
    </b-col>
        
</template>

<script>

import {apiDomain,getHeader,logoutMain} from "@/config/config";
import AddExpertDocument from "@/components/enu/modal/AddExpertDocument";
import AddComment from "@/components/enu/modal/AddComment";
import AddDowmGrade from "@/components/enu/modal/AddDowmGrade";
import AddSelectBall from "@/components/enu/modal/AddSelectBall";
import {mapState} from 'vuex';
import ChangeTechDocs from "@/components/enu/modal/ChangeTechDocs";
import {EventBus} from '@/EventBus.js';
import axios from 'axios';
import FeedbackList from "@/components/enu/modal/FeedbackList";
import Vue from 'vue';

export default {
    name : "CommissionList",

    components:{
    AddExpertDocument,
    AddComment,
    AddDowmGrade,
    ChangeTechDocs,
    AddSelectBall,
    FeedbackList

},
    data(){
        return{
           
            docCatFields:[
                {
                    key: 'docCatActions',
                    label: 'enu.teacherDocList.categoryName',
                },

                {
                    key: 'docCatName',
                    label: 'enu.teacherDocList.categoryName',
                },
                {
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPoint',
                },
                {
                    key: 'plannedPoint',
                    label: 'enu.teacherDocList.plannedPoint',
                },
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                }
            ],
            docFields:[
                {
                    key: 'docName',
                    label: 'enu.docForm.docName',
                    
                },
                {
                    key: 'subdivision',
                    label:'enu.teacherDocList.agreesubdivision',
                    
                },
                {
                    key: 'techdescription',
                    label:'enu.teacherDocList.Techdescription',
                },
                {
                    key: 'formula',
                    label:'commisionList.techerRelFormula',
                },
                {
                    key: 'plannedPoint',
                    label: 'enu.teacherDocList.plannedPoint',
                    thStyle:{"width":"150px"}    
                
                },                        
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                    thStyle:{"width":"150px"}  
                }, 
                {
                    key: 'status',
                    label: 'enu.teacherDocList.status',
                    thStyle:{"width":"150px"}  
                }, 
                {
                    key: 'agreeComment',
                    label: 'enu.teacherDocList.agreeComment',
                    thStyle:{"width":"200px"}  
                },                
                {
                    key: 'docActions',
                    label: 'enu.teacherDocList.docActions',                  
                    thStyle:{"width":"170px"}                   
                }
                
            ],
           
            fields: [
                {
                    key: 'blockActions',
                    
                },
                {
                    key: 'lastName',
                    label: 'userList.lastName',
                },
                {
                    key: 'firstName',
                    label: 'userList.firstName',
                },
                {
                    key: 'departmentName',
                    label: 'userList.departmentName',
                },
                {
                    key: 'cathedraName',
                    label: 'userList.cathedraName',
                },

                {
                    key: 'blockName',
                    label: 'enu.documentCategory.blockListName',
                },
             
                {
                    key: 'maxPoint',
                    label: 'enu.blockForm.maxPoint',
                },
                
                {
                    key: 'plannedPoint',
                    label: 'enu.teacherDocList.plannedPoint',
                },
               
                {
                    key: 'takenPoint',
                    label: 'enu.teacherDocList.takenPoint',
                },
                
                
            ],
           
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage: 1,
            perPage: 20, 
            filter:"",
            selectMode:'multi',      
            selectedRows:[],
            delTeacherDocRelId :null,
            delOverlay:false,
            departments:[],
            cathedraes:[],
            departmentId:0,
            roleId:0,
            blockId:0,
            cathedraId:0,
            docTypeIndex:0,
            downdocs:[],
            expertStatus:0,            
            expandedUsers:[],// ashilgan adamdar
            expandedCats:[], // ashilgan doc categorylar
            teacherDocRelId:0,
            roles:[],
            countNewMsg:0,
            docExpert:0,
            blocks:[]
           
        }
    },

       methods:{
        
        showDocCats(row){
            row.toggleDetails();
            // detect by userId who was expanded before refreshing 
            if(!row.detailsShowing){// ashih turgan user degen soz 
                let inserted=false;
                this.expandedUsers.forEach((u)=>{
                    if (Number(u.item.userId)==Number(row.item.userId)){
                        inserted=true;
                    }
                })
                if(!inserted) this.expandedUsers.push(row);
            }else{
                this.expandedUsers.forEach((u,i)=>{
                    if (Number(u.item.userId)==Number(row.item.userId)){
                        this.expandedUsers.splice(i,1)
                    }
                })
            }
        },
        
        showCatDocs(catRow){            
            catRow.toggleDetails();           
            if(!catRow.detailsShowing){ // ashih turgan category degen soz
                let inserted=false;
                this.expandedCats.forEach((c)=>{
                    if(Number(catRow.item.catId)==Number(c.item.catId)){
                        inserted=true;
                    }
                });
                if (!inserted) this.expandedCats.push(catRow);
            }else{
                this.expandedCats.forEach((c,ci)=>{
                    if(Number(catRow.item.catId)==Number(c.item.catId)){
                        this.expandedCats.splice(ci,1);
                    }
                });
            }
        },
        getTypeRef(refType) {
            axios.post(apiDomain + '/admin/enu/ref/getdatalist', { refType: refType }, { headers: getHeader() })
                .then(response => {
                    if (refType == 'block') {
                        this.blocks = response.data;
                    }
                   
                })
                .catch(error => {
                this.isBusy = false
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
            })
        },

        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
            .then(response=>{
                if(refType==15){
                  this.departments=response.data;                 
                }
                if(refType==21){
                 this.cathedraes=response.data;                    
                }
                if(refType==18){
                  this.roles=response.data;
                }                
                if(refType==17){                   
                  this.isBusy = false;
                  this.downdoc=response.data;
                }  
                if(refType==27){
                    const exStatus=response.data;
                    this.expertStatus=exStatus[0].configValue;

                    if(exStatus[0].configValue==0){
                        this.expertStatus=this.docExpert;
                    }
                }
                if(refType==39){
                  const res=response.data;
                  this.countNewMsg=res[0].coutMsg                  
                }                         
                           
          })
       
        },
       
        changeConfirm(docRow,isAgree){
            EventBus.$emit('changeTeacherConfirm',docRow.item.teacherDocRelId,isAgree,docRow.item.docId,docRow.item.userId);
        },

        addDownConfirm(docRow,isAgree){
            //alert(JSON.stringify(docRow.item.docType));
            EventBus.$emit('addDowmConfirm',docRow.item.docId,isAgree,docRow.item.userId,docRow.item.maxPoint,Number(docRow.item.teacherDocRelId),docRow.item.downBall,docRow.item.docType,docRow.item.formulaDoc,docRow.item.formulaDocRu);
        },

        addSelectBall(docRow,isAgree){ 

            EventBus.$emit('addBallConfirm',Number(docRow.item.teacherDocRelId),isAgree,docRow.item.maxPoint,docRow.item.downBall,docRow.item.userId,docRow.item.docId,docRow.item.docType);
        },

        changeTechDoc(rData,isExpert){ 
            EventBus.$emit('docUpdate',rData,isExpert);  
        }, 

        showConfirmModal(teacherDocRelId){
            this.$refs['confirm-modal'].show();
            this.delTeacherDocRelId=teacherDocRelId;            
        },

        hasRole(roleName){
            let roleNames = this.loginedUser.roles;
            if(roleNames.length>0){
                for(let r=0;r<roleNames.length;r++){
                    if(roleNames[r].roleName===roleName){
                        return true;
                    }
                }
            }
            else{
                return false;
            }
        
        },
        toDecans(){
            this.$router.push({name:"CommissionList"});
        },
        toFacultyEmployee(){
            this.$router.push({name:"CommissionList"});
        },
        toComplaintList(){
            this.$router.push({name:"ComplaintList"});
        },
        toYearPlan(){
            this.$router.push({name:"TeacherFillDoc"});
        },
        toComplaintListForExpert(){
            this.$router.push({name:"ComplaintListForExpert"});
        },
       
        downloadDoc(row,teacherDocRelId,fileName){
            let userId = row.item.userId;
            if(Number(teacherDocRelId)>0 && Number(userId)>0){                
                axios.post(apiDomain+'/admin/enu/expert/admindownload',
                    {
                        'teacherDocRelId':teacherDocRelId,
                        'userId':userId
                    },
                    {
                    responseType: 'blob', 
                    headers:getHeader()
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
            }
            
        },

        downloadDocExpert(row,teacherDocRelId,fileNameExpert){            
            let userId = row.item.userId;
            if(Number(teacherDocRelId)>0){                
                axios.post(apiDomain+'/admin/enu/expert/exprtdownload',
                    {
                        'teacherDocRelId':teacherDocRelId,
                        'userId':userId
                    },
                    {
                    responseType: 'blob', // important
                    headers:getHeader()
                    }
                )
                .then((response) => {
                    const url = window.URL.createObjectURL(new Blob([response.data]));
                    const link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download',fileNameExpert);
                    document.body.appendChild(link);
                    link.click();
                });
            }
            
        },          
       
        hideModal() {
            this.delTeacherDocRelId=null;
            this.$refs['confirm-modal'].hide();     
        },
      
        deleteDocument() {
            this.delOverlay=true;
            axios.post(apiDomain+'/admin/enu/kpibuisness/deltedoc',
            {'teacherDocRelId':this.delTeacherDocRelId},
            {headers:getHeader()})
            .then(()=>{
                this.delOverlay=false;
                this.$refs.recordTable.refresh(); 
                this.hideModal();   
            })
            .catch(error => {
                this.delOverlay=false;
                if(error.message=="Request failed with status code 401"){                    
                    alert('Жүйедегі уақыт аяақталды');                  
                    logoutMain();
                }else{
                    alert(error.message);
                }
                return [];
            });
            
        },
        
        onSelected(items){
            this.selectedRows=items;
        },
        refreshTable(){
            this.$refs.recordTable.refresh();
        },
        
        recordProvider(ctx){                                               
            this.isBusy = false;
            ctx.departmentId=this.departmentId;
            ctx.blockId=this.blockId;
            ctx.roleId=this.roleId;
            let promise = axios.post(apiDomain+'/admin/enu/expert/teacherdoclist',ctx,{headers:getHeader()});   
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;                  
                result.items.forEach(su => {
                    this.expandedUsers.forEach(cu=>{
                        if(Number(su.userId)==cu.item.userId) su._showDetails=true;      
                    });
                    su.docCats.forEach(sc=>{
                        this.expandedCats.forEach(cc=>{
                            if(Number(sc.docCatId)==Number(cc.item.docCatId)
                             && cc.item.userId==Number(su.userId)){sc._showDetails=true;} 
                        })
                        
                    })
                });
                return(result.items)
                
            })
            .catch(error => {
                this.isBusy = false
                if(error.message=="Request failed with status code 401"){                    
                   alert('Жүйедегі уақыт аяақталды');                  
                    logoutMain();
                }else{
                    alert(error.message);
                }
                return [];
            });
        },
        refreshRecordTable(){
            this.$refs.recordTable.refresh();
        },
        reloadPage() {
            window.location.reload();
        },
        checkUser() {
            if (this.loginedUser.userId > 0) {
                let userId = this.loginedUser.userId;                
                axios.post(apiDomain + '/admin/enu/ref/getStatus', {userId}, { headers: getHeader() })
                .then(response => {
                    const result = response.data;                   
                    this.docExpert=result[0].docExpert;
                                     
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

    created(){
        this.checkUser();
        this.getRefs(17);        
        this.getRefs(3);
        this.getRefs(15);
        this.getRefs(18);
        this.getRefs(21);
        this.getRefs(27);
        this.getRefs(39); 
        this.getTypeRef('block');
        var vm = this;      
        EventBus.$on("backrefresh", ()=> vm.reloadPage());
    },

    computed:{
        ...mapState([
            'loginedUser'
        ]),
       
    },
    
    
   
}
</script>
