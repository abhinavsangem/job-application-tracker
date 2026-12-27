import React, { useEffect, useState } from 'react';
import api from '../api.js';

const jobId = 142;

const JobList = async() => {
    try {
        const jobInfo = {
            role: 'kds',
            company: 'lee',
            status: 'Applied',
            salary: '',
            description: 'string',
            closing: '2026-12-21'
        };

        //await api.post('/jobs', jobInfo);
        await api.patch(`/jobs/${jobId}`, jobInfo);
        const response = await api.get('/jobs');
        console.log(response.data);
    }
    catch (error) { //this will catch python exceptions
        console.error("Error fetching jobs: ", error.response.data);
    }
};

await JobList()

//console.log(await JobList());

//export default JobList;