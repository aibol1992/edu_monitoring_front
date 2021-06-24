<template>
    <b-row>
        <b-col lg="12">
            <h5 class="text-center text-info pl-2">{{$t('enu.teacherDocList.departmentInfo')}}</h5> 
            <table class="table-bordered" >                                                      
                <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.cathedraCount')}}</th>
                    <td style="width:10%;"></td>                        
                </tr>
                <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.countLowerCathedra')}}</th>
                    <td style="width:10%;"></td>                       
                </tr>
                <tr>    
                    <th  style="width:10%;" >{{$t('enu.teacherDocList.levelOfEducation')}}</th>
                    <td style="width:10%;"></td>
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.bachelor')}}</th>
                    <td style="width:10%;"></td>
                </tr>                
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.magister')}}</th>
                    <td style="width:10%;"></td>
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.doctoral')}}</th>
                    <td style="width:10%;"></td>
                </tr>
            </table> 
            <br>
            <b-col >
                <!-- <b-button variant="outline-info"  size="sm" class="float-right "  @click="updateRecord" >{{$t('system.updateButton')}}</b-button> -->
                <b-button variant="outline-info" size="sm" class="float-right mr-2" v-b-modal.depmodal>{{$t('system.newButton.adddata')}}</b-button>                
            </b-col>          
        </b-col>    
    </b-row> 
       
</template>

<script>
import {apiDomain,getHeader} from "@/config/config";
import axios from 'axios';
export default {
    name : "DecanTemplate",
     props:['refreshRecordTable'],

    data(){

        return{
        
            deps:[]
        
        }
    },

    methods:{

        getRefs(refType){
            axios.get(apiDomain+'/admin/delivery/refs/'+refType,{headers:getHeader()})
          .then(response=>{
              
              if(refType==19){
                  this.deps=response.data;
                  alert(JSON.stringify(response.data));
              }
                         
                           
          })
          .catch(() => {
              //console.log(error.message)
              //alert("server dr aldaa uuslee");
          }
        ) 
        },

    
    },
     
}   

</script>