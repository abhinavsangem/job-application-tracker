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

            <JobsList/>
        </>
    )
}

export default App;
