<template>
    <b-modal id="Commodal" :title="$t('afterComlaint.fullList')"  hide-footer  size="huge"  @show="onModalShow">
       <b-col lg="12">
        
        <b-row>
          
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
                    @row-selected="onSelected">

                    <template #head(docCatName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docCatName)="row">
                        {{$i18n.locale()=='kz' ? row.item.docCatName : row.item.docCatNameRu}}
                    </template>
                   
                    <template #head(docName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(docName)="row">
                        {{$i18n.locale()=='kz' ? row.item.docName : row.item.docNameRu}}
                    </template>  
                   
                    <template #head(maxPoint)="data"> 
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>

                    <template v-slot:cell(maxPoint)="row">
                        
                        {{row.item.docType==1 ? row.item.maxPoint : 
                                row.item.plannedPoint }}
                    </template>

                    <template #head(appeal3)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(plannedPoint)="row">
                        {{row.item.docType==1 ? row.item.maxPoint : 
                                row.item.plannedPoint }} 
                    </template>  

                    <template #head(techdescription)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>

                    <template #head(subdivision)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(subdivision)="row">
                        {{$i18n.locale()=='kz' ? row.item.subdivisionName : row.item.subdivisionNameRu}}
                    </template>  

                    <template v-slot:cell(techdescription)="row">
                        <br>
                        <hr v-if="row.item.fileName!='' && row.item.fileName">
                        <b-button variant="info" v-if="row.item.fileName!='' && row.item.fileName" size="sm" class="float-left" 
                            @click="downloadDoc(row.item.teacherDocRelId,row.item.fileName)">
                            {{$t('enu.teacherDocList.downloadDocument')}}
                        </b-button>
                    </template>                                           
                                       
                    <template #head(takenPoint)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(takenPoint)="row">
                        <span class="text-danger">{{row.item.takenPoint }}</span>                             
                    </template>                  
                             
                </b-table>
            </b-col>
            <b-col lg="12">
                <b-pagination
                    v-model="currentPage"
                    :total-rows="totalRows"
                    :per-page="perPage"
                    align="fill"
                    size="sm"
                    class="my-0"
                    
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

export default {
    name : "AfterComplainrList",
    components:{
        
        
    },
    data(){
        return{
        
            fields: [
               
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
                    label:'enu.teacherDocList.agreesubdivision',
                },
               
                {
                    key: 'techdescription',
                    label:'enu.teacherDocList.Techdescription',
                },
                {
                    key: 'maxPoint',
                    label: 'enu.teacherDocList.takenPoint',
                
                },               
              
               
            
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage:1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
         


        }
    },
    methods:{
                
        
        downloadDoc(teacherDocRelId,fileName){
            //alert("here ");
            axios.post(apiDomain+'/admin/enu/kpibuisness/downloaddoc',
                {
                    'teacherDocRelId':teacherDocRelId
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
        
           

        
        recordProvider(ctx){
            // alert("yes");
            this.isBusy = true;
            let promise = axios.post(apiDomain+'/admin/enu/kpi/allcomplaintlist',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                //   alert(JSON.stringify(result));
                return(result.items)
            })
            .catch(error => {
                this.isBusy = false
                alert(error.message);
                return [];
            });
        },
        refreshRecordTable(){
            this.$refs.recordTable.refresh();
        },
      
        
    },
     computed:{
    ...mapState([
            'loginedUser'
        ])
    } 
   
}
</script>
<style scoped>

</style>