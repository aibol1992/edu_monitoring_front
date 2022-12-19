<template> 
    <b-row>
        <b-col lg="12">
            <br>            
            <b-row>
                <b-col lg="12"> 
                    <h5 class="text-center text pl-2">ППС с ученой степени</h5><br>                    
                </b-col>                    
            </b-row>
            
            <b-row>   
                <b-col>
                    <table class="table-bordered">
                        <thead>
                            <th>Аты-жөні</th>                
                            <th v-for="(da,d) in documents" :key="d">                                           
                                <tr>{{docNameSplit(da.docName )}} </tr>                                   
                            </th>
                        </thead>
                        <tbody>
                            <tr v-for="(pa,p) in participants" :key="p">                    
                                <td><div class="p-2">{{pa.lastName+" "+pa.firstName+" "+(pa.thirName ? pa.thirName:"")}}</div></td>                                     
                                <td v-for="(da,d) in documents" :key="d">                                       
                                    <div v-for="(pd,pdi) in pa.docs" :key="pdi">
                                        <div v-if="pd.tDocId===da.docId">
                                            {{pd.takenPoint}}
                                        </div>                                       
                                    </div>
                                </td>
                            </tr> 
                        </tbody>                 
                    </table>
                    <div class="text-center text-info my-2" v-if="documents==0 || participants==0">           
                    <b-spinner class="align-middle"  style="width: 3rem; height: 3rem;"></b-spinner>              
                    <strong variant="info">Жүктелуде...</strong>              
                    </div>
                </b-col>
            </b-row>
            
        </b-col>
    </b-row>    
</template>

<script>

import {apiDomain,getHeader} from "@/config/config";
import {mapState} from 'vuex';
import axios from 'axios';
export default {
    name : "ForStatia",

    data(){
        return{         
            documents:[],
            participants:[]          
        }
    },

    methods:{
           
        docNameSplit(x){
            var number =x.split(" ")[0];          
            
            return number;
        },
        filt(){
             let intersection = documents.filter(x => participants.includes(x));
             alert(intersection);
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

        refreshTable(){
            this.$refs.recordTable.refresh();
        },

        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
            .then(response=>{
                       
                if(refType==32){
                    this.documents=response.data;
                }         
                           
            })
            .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }) 
        },

        getReportData(){                 
            axios.post(apiDomain+'/admin/enu/teachlogs/statiareport',{},{headers:getHeader()})
            .then(response=>{       
                this.participants=response.data;                
                console.log(this.participants);
            })
            .catch(() => {
                // console.log(error.message)
                alert("server kate");
            })
        },
               
    },
    created(){
        this.getRefs(32);
        this.getReportData();        
    },
   
    computed:{
    ...mapState([
            'loginedUser'
        ])
    } 
}
</script>
