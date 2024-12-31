<template>
    
    <b-row>
        <b-col lg="4">
            <DepartmentList/>
          
        </b-col>

        <b-col lg="4">
            
            <CathedraList/>
        </b-col>

        <b-col lg="4">
            
            <ExpertList/>
        </b-col>
       
        
    </b-row>
        
    
</template>

<script>
import DepartmentList from "@/components/enu/comps/DepartmentList";
import ExpertList from "@/components/enu/comps/ExpertList";
import CathedraList from "@/components/enu/comps/CathedraList";
export default {
    
    name: "StructureLists",
    components: {
        DepartmentList,
        ExpertList,
        CathedraList
    },
    data() {
        return {
           
        }
    },
    methods: {

        
    }
}
</script>

<style></style>