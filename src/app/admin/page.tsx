"use client";

import { useEffect, useState } from "react";

type Job = {
id: number;
status: string;
client: {
name: string;
};
estimate: {
estimateNumber: string;
};
};

export default function JobsPage() {

const [jobs,setJobs] = useState<Job[]>([]);
const [loading,setLoading] = useState(true);

async function load(){

const res = await fetch("/api/jobs",{
  cache:"no-store"
});

const data = await res.json();

setJobs(data);

setLoading(false);

}

async function finishJob(id:number){

await fetch("/api/jobs/finish",{

  method:"POST",

  headers:{
    "Content-Type":"application/json"
  },

  body:JSON.stringify({
    jobId:id
  })

});

load();

}

useEffect(()=>{
load();
},[]);

if(loading){
return <div className="p-10">Chargement...</div>;
}

return(

<div className="p-10 space-y-6">

  <h1 className="text-3xl font-bold">
    Jobs
  </h1>

  {jobs.length === 0 && (
    <p>Aucun job.</p>
  )}

  {jobs.map(job => (

    <div
      key={job.id}
      className="bg-white border shadow p-6 rounded space-y-3"
    >

      <div className="font-semibold">
        {job.estimate.estimateNumber}
      </div>

      <div>
        Client : {job.client.name}
      </div>

      <div>
        Status : {job.status}
      </div>

      {job.status === "planifié" && (

        <button
          onClick={()=>finishJob(job.id)}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Job terminé
        </button>

      )}

    </div>

  ))}

</div>

);

}
