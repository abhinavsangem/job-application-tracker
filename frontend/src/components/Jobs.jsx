import React, { useEffect, useState } from 'react';
import AddJobsForm from './AddJobsForm';
import UpdateJobsForm from './UpdateJobsForm';
import DeleteJobsForm from './DeleteJobsForm';
import api from '../api';

const JobsList = () => {
  const [jobs, setJobs] = useState([]); //this is a const rather than a let because we are not 
  //reassigning the variable, we are recreating it whenever the 
  // compoennt rerenders after the setJobs function is called. 
  // This is because useState returns a new state value whenever the setter function is called, rather than modifying the existing state value in place.

  const fetchJobs = async () => {
    try {
      const response = await api.get('/jobs');
      setJobs(response.data); //this causes the component to rerender with the new jobs data, because setJobs updates the state and triggers a re-render in React.
    } catch (error) {
        if (error.response) {
          return JSON.stringify(error.response.data); // Return the error message to the caller (fastapi side error eg 4xx/5xx server side error)
        }
        else {
          return error.message; // network error message to the caller (couldnt even reach fasta pi eg fastapi is not running or network connection fails)
        }
    }
  };

  const addJob = async (jobInfo) => {
    try { //await = wait till im done before moving on
      await api.post('/jobs', jobInfo);
      await fetchJobs();  // Refresh the list after adding a job. await is used twice to ensure its posted and fully refresed (SEQUENTIALLY) before exiting function
    } catch (error) {
        if (error.response) {
          return JSON.stringify(error.response.data); // Return the error message to the caller (fastapi side error eg 4xx/5xx server side error)
        }
        else {
          return error.message; // network error message to the caller (couldnt even reach fasta pi eg fastapi is not running or network connection fails)
        }
    }

  };

  const updateJob = async (jobId, jobInfo) => {
    try {
      await api.patch(`/jobs/${jobId}`, jobInfo);
      await fetchJobs();  // Refresh the list after updating a job
    } catch (error) {
        if (error.response) {
          return JSON.stringify(error.response.data) // Return the error message to the caller (error returned as a dict so we need to convert to string)
        }
        else {
          return error.message; // network error message to the caller (couldnt even reach fasta pi eg fastapi is not running or network connection fails)
        }
    }
  };

    const deleteJob = async (jobId) => {
      try {
        await api.delete(`/jobs/${jobId}`);
        await fetchJobs();  // Refresh the list after updating a job
      } catch (error) {
          if (error.response) {
            return JSON.stringify(error.response.data) // Return the error message to the caller (error returned as a dict so we need to convert to string)
          }
          else {
            return error.message; // network error message to the caller (couldnt even reach fasta pi eg fastapi is not running or network connection fails)
          }
      }
  };

  useEffect(() => {
    fetchJobs();
  }, []); // Fetch jobs when the component first loads (empty dependency array means it runs only once at the start)


  return (
    <div className = "main">
      <section id="input-jobs">
        <AddJobsForm addJob={addJob} />
        <UpdateJobsForm updateJob={updateJob} />
        <DeleteJobsForm deleteJob={deleteJob} />
      </section>

      <section id="list-jobs">
        <h2>View Jobs</h2>
        <table className = "job-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Role</th>
              <th>Company</th>
              <th>Status</th>
              <th>Salary</th>
              <th>Description</th>
              <th>Closing</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job, index) => (
              <tr key={index}>
                <td>{job.id}</td>
                <td>{job.role}</td>
                <td>{job.company}</td>
                <td>{job.status}</td>
                <td>{job.salary}</td>
                <td>{job.description}</td>
                <td>{job.closing}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default JobsList;