import { createSlice } from "@reduxjs/toolkit"

const companySlice = createSlice({
    name: "company",
    initialState: {
        singleCompany: null,
        companies: [],
        searchCompanyByText: "",
        searchJobByText: "",
    },
    reducers: {
        //actions

        setSingleCompany: (state, action) => {
            state.singleCompany = action.payload;
        },
        setCompanies: (state, action) => {
            state.companies = action.payload;
        },
        setSearchCompanyByText: (state, action) => {
            state.searchCompanyByText = action.payload;
        },
        setSearchJobByText: (state, action) => {    
            state.searchJobByText = action.payload;
        },
    }
});

export const { setSingleCompany, setCompanies, setSearchCompanyByText, setSearchJobByText } = companySlice.actions;
export default companySlice.reducer;