<template>    
    <b-col lg="12">
        <b-col lg="12">
            <h5>
                <span class="bd-content-title">{{$t('enu.decanList.title')}}</span>
            </h5>
        </b-col>
            
        <b-row>
            <b-col lg="12" >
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

                    <template #head(departmentName)="data">
                        <span class="text-info">{{$t(data.label)}}</span>
                    </template>
                    <template v-slot:cell(departmentName)="row">
                        {{$i18n.locale()=='kz' ? row.item.departmentName : row.item.departmentNameRu}}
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
                        <div class="text-center text-info my-2">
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
                    align="fill"
                    size="sm"
                    class="my-0"
                    
                ></b-pagination>
            </b-col>
        </b-row>
        <AddDepartment :refreshRecordTable="refreshRecordTable"/>
    </b-col>    
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import AddDepartment from "@/components/enu/modal/AddDepartment";
import axios from 'axios';
export default {
    name : "DepartmentList",
    components:{
        AddDepartment
    },
    data(){
        return{
            fields: [
                {
                    key: 'departmentId',
                    label: 'ID'
                },
                {
                    key: 'departmentName',
                    label: 'enu.departmentList.departmentName',
                },
            ],
            isSmall:false,
            isBusy:false,
            totalRows:0,
            currentPage: 1,
            perPage: 20, 
            filter:"",
            selectedRows:[],
        }
    },
    methods:{
            onSelected(items){
            this.selectedRows=items;
        },
        
        recordProvider(ctx){
            //alert("yes");
            this.isBusy = true;
            let promise = axios.post(apiDomain+'/admin/enu/kpi/departmentlist',ctx,{headers:getHeader()});
            return promise.then((response) => {
                const result = response.data;
                this.isBusy = false;
                this.totalRows=result.recordCount;
                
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
        }
    }
}
</script>
<style scoped>

</style>