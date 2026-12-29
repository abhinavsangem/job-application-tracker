import React, { useState } from 'react';
import AddFields from '../helper';

const AddJobsForm = ({ addJob }) => {
    const [error, setError] = useState('');
    const [JobRole, setJobRole] = useState('');
    const [JobCompany, setJobCompany] = useState('');
    const [JobStatus, setJobStatus] = useState('Applied');
    const [JobSalary, setJobSalary] = useState('');
    const [JobDescription, setJobDescription] = useState('');
    const [JobClosing, setJobClosing] = useState('');

    const jobInfo = {
        role: JobRole,
        company: JobCompany,
        status: JobStatus,
        salary: JobSalary,
        description: JobDescription,
        closing: JobClosing
    };

    const setJobInfo = {
        role: setJobRole,
        company: setJobCompany,
        status: setJobStatus,
        salary: setJobSalary,
        description: setJobDescription,
        closing: setJobClosing
    };


    const handleSubmit = (event) => {
        event.preventDefault();
        if (JobRole && JobDescription) {   
            //addJob(jobInfo);
            console.log("Job Info: ", jobInfo); //this wont interfere in the react output, only shows in the console

            let val;
            if (val = addJob(jobInfo)) { //error message returned from addJob if job already exists
                setError(val);
            }
            //Object.values(setJobInfo).forEach(val => val('')); // this is equivalent to setJobRole('') setJobCompany('') etc.
        //else print a message eg cannot submit
        }

        else {
            setError("You have not supplied appropriate values in the frontend"); //frontend issue
        }
        
    };

    return (
        <AddFields job={jobInfo} setJob={setJobInfo} submit={handleSubmit} error = {error}/>
    );
};

export default AddJobsForm;


