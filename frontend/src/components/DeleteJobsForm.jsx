import React, { useState } from 'react';
import {DeleteFields} from '../helper';

const DeleteJobsForm = ({ deleteJob }) => {
    const [error, setError] = useState([]);
    const [JobId, setJobId] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();
        if (JobId) {    //user must provide at least the job id to delete a job
            //addJob(jobInfo);
            console.log("Job Info: ", JobId); //this wont interfere in the react output, only shows in the console

            let val;
            if (val = deleteJob(JobId)) { //error message returned from updateJob if job already exists
                setError(val); //backend issue
            }
            //Object.values(setJobInfo).forEach(val => val('')); // this is equivalent to setJobRole('') setJobCompany('') etc.
        //else print a message eg cannot submit
        }
        else {
            setError("You have not supplied the id to delete in the frontend"); //frontend issue
        }
        //ELSE??? cannot submit form??
    };


    return (
        <DeleteFields id={JobId} setJobId={setJobId} submit={handleSubmit} error = {error}/>
    );
};

export default DeleteJobsForm;


