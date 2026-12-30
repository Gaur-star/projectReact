import {useEffect, useState} from "react";
import {getEmployee} from "../services/employeeApi";

export default function EmployeeList(){
    const [getemployee, setEmployee] = useState([]);

    useEffect( () => {
        fetchEmployee();
    }, []);

    const fetchEmployee = async()=>{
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
                <h3>{emp.age}</h3>
                <p>{emp.course}</p>
            </div>
        })};    
        </div>
    );
}