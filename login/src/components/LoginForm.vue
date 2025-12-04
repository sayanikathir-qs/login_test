

<script setup>
import {ref} from'vue';
import {useAuthstore} from '@/stores/authstore';
const authstore=useAuthStore();

const isPassword=ref(true);

const rules={
    username:[
        (value)=>{
            if(value) return true;
            return 'Username is required' },
        (value) =>{
            if(value.length >=3) return true;
            return 'username must be atleast 3 characters'
        },
    ],
    password:[
        (value)=>{
            if(value) return true;
            return 'password is required'
        },
        (value)=>{
            if(value.length>=6) return true;
            return 'password dont matches the requirements'
        },
    ],
        
    
};
</script>

<template>
    
        
<h2> Login</h2>
    <v-form>
        <v-text-field label ="UserName" />
        <v-text-field label ="Password"/>
        <v-btn color="primary" >submit</v-btn>
    </v-form>
</template>