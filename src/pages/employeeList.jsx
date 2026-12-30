import {useEffect, useState} from "react";
import {getEmployees} from "../services/employeeApi";

export default EmployeeList(){
    const [getemployee, setEmployee] = useState([]);
    useEffect( () => {
        fetchEmployees();
    }, []);
    const fetchEmployees = async()=>{
        try{
            const response = await getEmployee();
            setEmployee(response.data);
        }catch(error){
            console.log(error);
            
        }
    };

    return(
        <div>
        <h2>Emplyee List</h2>
        {employee.map( (emp)=>{
            <div key={emp._id}>
                <h3>{emp.name}</h3>
                <p>{emp.email}</p>
            </div>
        })};    
        </div>
    );
}