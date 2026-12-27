import { useState } from 'react';
import './App.css';
import AddFields, {UpdateFields, DeleteFields} from './helper';
import JobsList from './components/Jobs';

 
function App() {
    return (
        <>
            <header>
                <h1>Job Application Tracker</h1>
                <h2>An app to update and view job applications</h2>
            </header>

            {/* <div className = "main">
                <section id="input-jobs">
                    <AddFields cName="update-jobs" description="Add Job" />
                    <UpdateFields cName="update-jobs" description="Update Job" />
                    <DeleteFields cName="update-jobs" description="Delete Job" />
                </section>
                
                <section id="list-jobs">
                    <h2>View Jobs</h2>
                </section>
            </div>  */}

            <JobsList/>
        </>
    )
}

export default App;
