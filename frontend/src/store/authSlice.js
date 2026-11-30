import { createSlice } from '@reduxjs/toolkit';

const savedAuth = JSON.parse(localStorage.getItem('authState') || 'null');

const initialState = {
  user: savedAuth?.user || null,
  isAuthenticated: savedAuth?.isAuthenticated || false,
  isKycVerified: savedAuth?.isKycVerified || false,
  kycDetails: savedAuth?.kycDetails || null,
};

const saveToStorage = (state) => {
  localStorage.setItem(
    'authState',
    JSON.stringify({
      user: state.user,
      isAuthenticated: state.isAuthenticated,
      isKycVerified: state.isKycVerified,
      kycDetails: state.kycDetails,
    })
  );
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action) => {
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.isKycVerified = action.payload.isKycVerified ?? false;
      saveToStorage(state);
    },
    completeKyc: (state, action) => {
      state.isKycVerified = true;
      state.kycDetails = action.payload;
      saveToStorage(state);
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.isKycVerified = false;
      state.kycDetails = null;
      localStorage.removeItem('authState');
    },
  },
});

export const { loginSuccess, completeKyc, logout } = authSlice.actions;
export default authSlice.reducer;