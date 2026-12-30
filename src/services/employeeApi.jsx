import axios from "axios";

const Api = "http://localhost:5000/api/student";


// GET DATA
// export const getEmployee = () => {
//     return axios.get(Api);
// };
// more  short
export const getEmployee = () => axios.get(Api);

// Add DATA
export const addEmployee = (data) => axios.post(Api, data);

// update data
export const updateEmployee = (id, data) => axios.put(`${API}/${id}`, data);

// delete data
export const deleteEmployee = (id) => axios.delete(`${API}/${id}`, data);