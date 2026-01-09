import { STATUS } from "@prisma/client";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";
type TodoState ={
    selectedUserId:number|null,
    activeTodoId:number|null,
    isEditModalOpen:boolean,
    status:string
}
const initialState:TodoState={
    selectedUserId:null,
    activeTodoId:null,
    isEditModalOpen:false,
    status:""
}
const todoSlice = createSlice({
    name:"todo",
    initialState,
    reducers:{
        selectUser(state,action:PayloadAction<number>){
            state.selectedUserId = action.payload
        },
        openEditModal(state,action:PayloadAction<number>){
            state.activeTodoId = action.payload
            state.isEditModalOpen = true
        },
        closeEditModal(state) {
            state.activeTodoId = null
            state.isEditModalOpen = false
        },
        selectStatus(state,action:PayloadAction<string>) {
            state.status = action.payload
           
        },
    }
})

export const todoReducer = todoSlice.reducer
export const {selectUser,openEditModal,closeEditModal,selectStatus} = todoSlice.actions
export default todoSlice.reducer