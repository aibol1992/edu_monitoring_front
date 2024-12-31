<template>
 <div class="app"> 
   <LandingHeader />
 
    <b-container  fluid>
      <b-row class="pt-5 mt-5"> 
        <b-col lg="8" class="pt-4">
          <router-view></router-view>
        </b-col>
       
      </b-row>  
    </b-container>
    
   <!-- <LandingFooter/> -->
 </div>
</template>

<script>
  import LandingHeader from "@/components/enu/landing/LandingHeader";
  export default {
    components:{
      LandingHeader,
     
     
    },
    name:"Login"
  }
</script>

<style scoped>

</style>