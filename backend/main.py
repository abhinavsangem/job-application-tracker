from contextlib import asynccontextmanager

from typing import Annotated

from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

from sqlmodel import Field, Session, SQLModel, \
select

from db_operations import custom_create_engine, \
create_db, create_table, database_url


from models import JobsInsert, Jobs, JobsUpdate

from config \
import db_name

from sqlalchemy.exc import IntegrityError
from helpers import raise_integrity_error


#engine -> connection
#session -> cursor

#this creates a context manager called 
#create_db_tables() (think open()). it can be run with with() 
#which fastapi does in the background. The stuff after 
# the uield is used after with ends (ie. when the app closes)
#it needs to be async sunce lifespan only accepts async function


#things to check
#salry >0 
#date correct format?

@asynccontextmanager 
async def create_db_tables(app: FastAPI):
    try:
        postgres_engine = custom_create_engine() #this is similar to "conn" in pyscopg2. engine is based off default postgres db
        create_db(postgres_engine, db_name) #create db_name from default postgres db (if it doesnt already exist)

        global new_db_engine
        new_db_engine = custom_create_engine(db_name=db_name) #create a new engine connected to the new database
        create_table(new_db_engine) #create table in new db
    except:
        print("Unable to create db and/or table. Please check the logs for more details.")
        raise

    try:
        yield #before yield = startup, after yeild = when app closes
    finally:
        postgres_engine.dispose()
        new_db_engine.dispose()




app = FastAPI(lifespan=create_db_tables)

# this section allows frontend to talk to fastapi backend
origins = [
    "http://localhost:5173",
    # Add more origins here
]

# * = all
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins, #Which frontend origins are allowed to access your backend
    allow_credentials=True, #Allows credentials such as cookies to be included in cross-origin requests . cookie is a small name=value note 
    #(like session_id=abc123) that your backend hands to the browser, and the browser automatically 
    # #clips it onto future requests so the server remembers who you are. 
    # allow_credentials=True Tells the browser it is allowed to send those 
    # login details with cross-origin requests and lets your frontend JavaScript 
    # actually read the response when credentials are included.

    allow_methods=["*"], #Which HTTP methods are allowed (GET, POST, PUT, DELETE, etc.)
    allow_headers=["*"], #Which request headers are allowed. Every HTTP request carries extra 
    #label-value pairs called headers (metadata about the request) eg. 
    # Content-Type = json when sending json in a put request
)



#yield session object to be used in the FastAPI endpoints
#since we are using a context manager it automatically handles cleanup of session
def get_session():
    with Session(new_db_engine) as session:
        yield session


SessionDep = Annotated[Session, Depends(get_session)]


#insert a JobInsert objct 
#raise errors if table contrainsts are not met
#new session per request
@app.post("/jobs/") 
def create_job(job: JobsInsert, session: SessionDep):
    try:
        db_job = Jobs.model_validate(job)
        session.add(db_job)
        session.commit()
        session.refresh(db_job)
        return db_job

    except IntegrityError as error: #raised by db/sql alchemy
        print('this is the error', error.orig.args[0])
        raise_integrity_error(error)

    except Exception as error:
        session.rollback()
        print('this is the error', error.orig.args[0])

        print("Error inserting into Jobs table:", error)
        raise


# j = JobsInsert(role = 'data analyst', 
#                company = 'cde123', 
#                status = 'Applied',
#                salary = 150000,
#                description = 'Develop and deploy',
#                closing = '2026-09-30')


# s = SessionDep


#create_job(j, Session(new_db_engine))


#view jobs in table (up to 50)
@app.get("/jobs/") 
def view_jobs(session: SessionDep, limit: Annotated[int, Query(le=50)] = 50):
    try:
        jobs = session.exec(
            select(Jobs)
            .order_by(Jobs.applied)
            .limit(limit)
        ).all()
        return jobs        
    except Exception as error:
        print(f"Error viewing Jobs table:", error)
        raise


#view_jobs(Session(new_db_engine))



#update jobs in table 
@app.patch("/jobs/{job_id}") 
def update_job(job_id: int, job: JobsUpdate, session: SessionDep) -> dict:
    try:
        db_job = session.get(Jobs, job_id) #get job in db to update
        if not db_job:
            raise HTTPException(status_code=404, detail="Job not found")
        job_data = job.model_dump(exclude_unset=True) #False = it will resort to th efault values in jobsUpdate if NO value is provided (if None is explicitly provided, that still counts as something being provided and wont resort to the default). True = exactly what the user specified   -> this returns a dict
        db_job.sqlmodel_update(job_data) #update db value with new value
        session.add(db_job)
        session.commit()
        session.refresh(db_job)

        return job_data    
    
    except IntegrityError as error: #raised by db/sql alchemy
        raise_integrity_error(error)

    except Exception as error:
        print("Error updating Jobs table:", error)
        raise

#update_job(1, JobsUpdate(role="Senior Data Analyst"), Session(new_db_engine))


@app.delete("/jobs/{job_id}")
def delete_job(job_id: int, session: SessionDep) -> dict:
    try:
        job = session.get(Jobs, job_id)
        if not job:
            raise HTTPException(status_code=404, detail="Job not found")
        session.delete(job)
        session.commit()
        return {"ok": True}
    except Exception as error:
        print("Error deleting from Jobs table:", error)
        raise

#delete_job(1, Session(new_db_engine))
