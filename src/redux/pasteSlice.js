import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast';

const initialState = {
    pastes:localStorage.getItem("pastes")
    ? JSON.parse(localStorage.getItem("pastes"))
    : []
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {

    addToPaste: (state, action) => {
      const paste = action.payload;
      
      // add a check for duplicate entries
      if (state.pastes.some(item => item.title === paste.title)) {
         toast.error("Duplicate paste title!");
         return;
      }
      if (state.pastes.some(item => item.content === paste.content)) {
         toast.error("Duplicate paste content!");
         return;
      }

      state.pastes.push(paste);
      localStorage.setItem("pastes", JSON.stringify(state.pastes)),
      toast.success("Paste Created Succesfully")
    },

    updateToPaste: (state, action) => {
      const paste = action.payload;
      const index = state.pastes.findIndex((item) => item._id === paste._id)

      if (index >= 0){
        state.pastes[index] = paste;
        localStorage.setItem("pastes", JSON.stringify(state.pastes));
        toast.success("Paste Updated Succesfully")
      }
    },

    
    removeFromPaste: (state, action) => {
      const pasteId = action.payload;
      
      console.log("Paste Id : ", pasteId);
      const index = state.pastes.findIndex((item) => item._id === pasteId)
      
      if (index >= 0){
        state.pastes.splice(index,1);
        localStorage.setItem("pastes", JSON.stringify(state.pastes))
        toast.success("Paste Deleted Succesfully")
      }
    },

    resetAllPaste: (state) => {
      state.pastes = []
      localStorage.removeItem("pastes")
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPaste, updateToPaste, resetAllPaste, removeFromPaste } = pasteSlice.actions

export default pasteSlice.reducer