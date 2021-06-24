<template>
    <b-row>
        <b-col lg="12">
            <h5 class="text-center text-info pl-2">{{$t('enu.teacherDocList.cathedraInfo')}}</h5> 
            <table class="table-bordered"> 
                                                     
                <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.countProfessor')}}</th>
                    <th  style="width:10%;"></th>
                </tr>
                <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.ProfessorPercent')}}</th>
                    <th  style="width:10%;"></th>
                </tr>
                <tr>
                    <th style="width:10%;">{{$t('enu.teacherDocList.scinsePercent')}}</th>
                    <td style="width:10%;"></td>                       
                </tr>
                <tr>
                    <th  style="width:10%;">{{$t('enu.teacherDocList.levelOfEducation')}}</th>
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
                 <b-button variant="outline-info" size="sm" class="float-right mr-2" v-b-modal.cathmodal>{{$t('system.newButton.adddata')}}</b-button>                
            </b-col>            
        </b-col>    
    </b-row>    
</template>

<script>
    export default {
        name : "CathedraTemplate",  
    }
</script>
