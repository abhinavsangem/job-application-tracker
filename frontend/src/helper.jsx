const AddFields = ({job, setJob, submit, error}) => {
    return (
        <div className="update-jobs"> {/* repeated code - turn to a function? */ }
            <form onSubmit={submit}>
                <h2>Add Job</h2>
                <div className="form-field">
                    {/* the htmlFor tells the browser, "this text label belongs to that exact box", when you click on the label, it will focus on corresponding id input box */}
                    <label htmlFor="add-role">Role</label> 
                    <input
                        id = "add-role"
                        type="text"
                        value={job.role}
                        onChange={(e) => setJob.role(e.target.value)}
                        placeholder="Enter name of role"
                    />
                </div>
                <div className="form-field">
                    <label htmlFor="add-company">Company</label>
                    <input
                        id = "add-company"
                        type="text"
                        value={job.company}
                        onChange={(e) => setJob.company(e.target.value)}
                        placeholder="Enter company name"
                    />
                </div>
                <div className="form-field">
                    <label htmlFor="add-status">Status</label>
                    <select
                        id="add-status"
                        type="text"
                        value={job.status} 
                        onChange={(e) => setJob.status(e.target.value)}
                        placeholder="Enter job status"                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
                <div className="form-field">
                    <label htmlFor="add-salary">Salary</label>
                    <input
                        id = "add-salary"
                        type="number"
                        value={job.salary}
                        onChange={(e) => setJob.salary(e.target.value)}
                        placeholder="Enter job salary"
                    />
                </div>
                <div className="form-field">
                    <label htmlFor="add-description">Description</label>
                    <input
                        id = "add-description"
                        type="text"
                        value={job.description}
                        onChange={(e) => setJob.description(e.target.value)}
                        placeholder="Enter job description"
                    />
                </div>
                <div className="form-field">
                    <label htmlFor="add-closing-date">Closing Date</label>
                    <input
                        id = "add-closing-date"
                        type="date"
                        value={job.closing}
                        onChange={(e) => setJob.closing(e.target.value)}
                        placeholder="Enter closing date"
                    />
                </div>
                <button type="submit">
                    Add Job
                </button> 

                <p className="error">
                    {error}
                </p>
            </form>
        </div>
    )
}

export const DeleteFields = ({id, setJobId, submit, error}) => {
    return (
        <div className="update-jobs"> {/* repeated code - turn to a function? */ }
            <form onSubmit={submit}>
                <h2>Delete Job</h2>
                <div className="form-field">
                    <label htmlFor="delete-Id">Id</label>
                    <input
                        id = "delete-Id"
                        type="number"
                        value={id}
                        onChange={(e) => setJobId(e.target.value)}
                        placeholder="Enter job ID"
                    />
                </div>
                <button type="submit">
                    Delete Job
                </button> 

                <p className="error">
                    {error}
                </p>
            </form>
        </div>
    )
}

export const UpdateFields = ({id, setJobId, job, setJob, submit, error}) => {
    return (
        <div className="update-jobs"> {/* repeated code - turn to a function? */ }
            <form onSubmit={submit}>
                <h2>Update Job</h2>
                <div className="form-field">
                    <label htmlFor="update-Id">Id</label>
                    <input
                        id = "update-Id"
                        type="number"
                        value={id}
                        onChange={(e) => setJobId(e.target.value)}
                        placeholder="Enter job ID"
                    />
                </div>
                <div className="form-field">
                    {/* the htmlFor tells the browser, "this text label belongs to that exact box", when you click on the label, it will focus on corresponding id input box */}
                    <label htmlFor="update-role">Role</label> 
                    <input
                        id = "update-role"
                        type="text"
                        value={job.role}
                        onChange={(e) => setJob.role(e.target.value)}
                        placeholder="Enter name of role"
                    />
                </div>
                <div className="form-field">
                    <label htmlFor="update-company">Company</label>
                    <input
                        id = "update-company"
                        type="text"
                        value={job.company}
                        onChange={(e) => setJob.company(e.target.value)}
                        placeholder="Enter company name"
                    />
                </div>
                <div className="form-field">
                    <label htmlFor="update-status">Status</label>
                    <select
                        id="update-status"
                        type="text"
                        value={job.status} 
                        onChange={(e) => setJob.status(e.target.value)}
                        placeholder="Enter job status"                    >
                        <option value="Applied">Applied</option>
                        <option value="Interview">Interview</option>
                        <option value="Offer">Offer</option>
                        <option value="Rejected">Rejected</option>
                    </select>
                </div>
                <div className="form-field">
                    <label htmlFor="update-salary">Salary</label>
                    <input
                        id = "update-salary"
                        type="number"
                        value={job.salary}
                        onChange={(e) => setJob.salary(e.target.value)}
                        placeholder="Enter job salary"
                    />
                </div>
                <div className="form-field">
                    <label htmlFor="update-description">Description</label>
                    <input
                        id = "update-description"
                        type="text"
                        value={job.description}
                        onChange={(e) => setJob.description(e.target.value)}
                        placeholder="Enter job description"
                    />
                </div>
                <div className="form-field">
                    <label htmlFor="update-closing-date">Closing Date</label>
                    <input
                        id = "update-closing-date"
                        type="date"
                        value={job.closing}
                        onChange={(e) => setJob.closing(e.target.value)}
                        placeholder="Enter closing date"
                    />
                </div>
                <button type="submit">
                    Update Job
                </button> 

                <p className="error">
                    {error}
                </p>

            </form>
        </div>
    )
}


export default AddFields;