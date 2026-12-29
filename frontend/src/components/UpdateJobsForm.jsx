import React, { useState } from 'react';
import {UpdateFields} from '../helper';

const UpdateJobsForm = ({ updateJob }) => {
    const [error, setError] = useState([]);
    const [JobId, setJobId] = useState('');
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
        if (JobId) {    //user must provide at least the job id to update a job
            //addJob(jobInfo);
            console.log("Job Info: ", jobInfo); //this wont interfere in the react output, only shows in the console

            let val;
            if (val = updateJob(JobId, jobInfo)) { //error message returned from updateJob if job already exists
                setError(val); //backend issue
            }
            //Object.values(setJobInfo).forEach(val => val('')); // this is equivalent to setJobRole('') setJobCompany('') etc.
        //else print a message eg cannot submit
        }
        else {  
            setError("You have not supplied appropriate values in the frontend"); //frontend issue
        }
        //ELSE??? cannot submit form??
    };


    return (
        <UpdateFields id={JobId} setJobId={setJobId} job={jobInfo} setJob={setJobInfo} submit={handleSubmit} error = {error}/>
    );
};

export default UpdateJobsForm;


