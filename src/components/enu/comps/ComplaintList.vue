<template>
    <b-col> 
     
        <b-row>
            <b-col lg="12" class="text-center">
                <div class="d-inline-block  text-center " >
                    <h3>
                        <span >{{$t('enu.teacherDocList.fillTitle')}}</span>
                    </h3>
                </div>
            </b-col>
            <b-col lg="12" class="pt-2">
                   
                <div>
                    <table class="table table-bordered">
                        <tr>
                            <th class="align-middle text-center" >{{$t('enu.ComplaintList.blockName')}}</th>
                            <th class="align-middle text-center" >{{$t('enu.ComplaintList.docName')}}</th>
                            <th class="align-middle text-center" >{{$t('enu.ComplaintList.departmentName')}}</th>
                            <th class="align-middle text-center" >{{$t('enu.ComplaintList.explanation')}}</th>
                        </tr>
                            
                    </table>
                    <tbody >
                                
                               
                    </tbody>

                    <b-row>
                        <b-col class="float-right w-25 mr-2 ">

                                <b-button class="float-right w-25 mr-2" variant="outline-success">{{$t('enu.teacherDocList.AddRow')}}</b-button>
                                <br> 
                                <br>
                                
                                <b-form-input
                                    id="email"                               
                                    type="text"  
                                    class="form-control"
                                    :placeholder="$t('enu.ComplaintList.email')"
                                ></b-form-input>
                                <br>

                                <b-form-input
                                    id="contact"
                                    type="text"                                    
                                    class="form-control"
                                    :placeholder="$t('enu.ComplaintList.contact')"
                                ></b-form-input>
                                <br>

                                 <b-button class="float-right w-25 mr-2" variant="outline-info">{{$t('system.submitButtonText')}}</b-button>
                            
                        </b-col>
                    </b-row>
 
                </div>
               
            </b-col>
        </b-row>
        
    </b-col>    
</template>

<script>

    export default {
       
        name : "ComplaintList",
        data(){
            return{
               
            }
        },
        
      
    }

    
</script>