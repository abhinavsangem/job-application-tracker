import React, { useState } from 'react';
import {UpdateFields} from '../helper';

const UpdateJobsForm = ({ updateJob }) => {
    const [error, setError] = useState('');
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


    const handleSubmit = async(event) => {
        event.preventDefault();
        if (JobId) {    //user must provide at least the job id to update a job
            //addJob(jobInfo);
            console.log("Job Info: ", jobInfo); //this wont interfere in the react output, only shows in the console

            // this makes no sesne since the addJob(jobInfo) will always return a promise and therefore the if statement will always pass
            // let val;
            // if (val = addJob(jobInfo)) { //error message returned from addJob if job already exists
            //     console.log(val);
            //     setError(val);
            // }


            const val = await updateJob(jobInfo); //use await to pause the execution of handlesubmit and wait till it capture the actual return val of addjob rather than just a promise object (ie. fullfilled/pending/rejected etc) and WAIT FOR IT to actually get the value befreo moving on to the if statement. 
            // async functions (eg updateJob) should be awaited to capture its actual value and not just a promise
            // handlesubmit will be paused at that line and the remaining code in the main file will keep running. handlesubmit only resumes when the await finishes running.
            // if a function (eg func1) contains 'await func2' then
            // - func1 must be async
            // - func2 just needs to return a promise, not necessarily be async (the await unwraps the promise and captures the actual value inside it)
            // - func1 always returns a promise since its async

            if (val) {
                setError(val);
            }
            else {
                setError('');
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


