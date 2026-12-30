import axios from "axios";

const Api = "http://localhost:5000/Api/employee";


// GET DATA
export const getEmployee = () => {
    return axios.get(Api);
};

// Add DATA
export const addEmployee = (data) => {
    return axios.post(Api, data);
};

// update data
export const updateEmployee = (id, data) => {
    return axios.put(`API/${id}`, data);
};

// delete data
export const deleteEmployee = (id) => {
    return axios.delete(`API/${id}`, data);
};