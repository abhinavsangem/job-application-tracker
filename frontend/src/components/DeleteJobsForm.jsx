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



        // <div className="update-jobs"> {/* repeated code - turn to a function? */ }
        //     <form onSubmit={handleSubmit}>
        //         <h2>Add Job</h2>
        //         <div className="form-field">
        //             {/* the htmlFor tells the browser, "this text label belongs to that exact box", when you click on the label, it will focus on corresponding id input box */}
        //             <label htmlFor="role">Role</label> 
        //             <input
        //                 id = "role"
        //                 type="text"
        //                 value={jobInfo.role}
        //                 onChange={(e) => setJobInfo.role(e.target.value)}
        //                 placeholder="Enter name of role"
        //             />
        //         </div>
        //         <div className="form-field">
        //             <label htmlFor="company">Company</label>
        //             <input
        //                 id = "company"
        //                 type="text"
        //                 value={jobInfo.company}
        //                 onChange={(e) => setJobInfo.company(e.target.value)}
        //                 placeholder="Enter company name"
        //             />
        //         </div>

        //         <div className="form-field">
        //             <label htmlFor="status">Status</label>
        //             <select
        //                 id="status"
        //                 type="text"
        //                 value={jobInfo.status}
        //                 onChange={(e) => setJobInfo.status(e.target.value)}
        //                 placeholder="Enter job status"                    >
        //                 <option value="Applied">Applied</option>
        //                 <option value="Interview">Interview</option>
        //                 <option value="Offer">Offer</option>
        //                 <option value="Rejected">Rejected</option>
        //             </select>
        //         </div>
        //         <div className="form-field">
        //             <label htmlFor="salary">Salary</label>
        //             <input
        //                 id = "salary"
        //                 type="number"
        //                 value={jobInfo.salary}
        //                 onChange={(e) => setJobInfo.salary(e.target.value)}
        //                 placeholder="Enter job salary"
        //             />
        //         </div>
        //         <div className="form-field">
        //             <label htmlFor="description">Description</label>
        //             <input
        //                 id = "description"
        //                 type="text"
        //                 value={jobInfo.description}
        //                 onChange={(e) => setJobInfo.description(e.target.value)}
        //                 placeholder="Enter job description"
        //             />
        //         </div>
        //         <div className="form-field">
        //             <label htmlFor="closing-date">Closing Date</label>
        //             <input
        //                 id = "closing-date"
        //                 type="date"
        //                 value={jobInfo.closing}
        //                 onChange={(e) => setJobInfo.closing(e.target.value)}
        //                 placeholder="Enter closing date"
        //             />
        //         </div>

        //         <button type="submit">
        //             Add Job
        //         </button> 
                
        //         <p className="error">
        //             {error}
        //         </p>
        //     </form>
        // </div>

