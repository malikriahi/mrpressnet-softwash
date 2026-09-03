"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function JobSchedulePage(){

const params = useParams();
const router = useRouter();

const id = params.id;

const [job,setJob] = useState<any>(null);

const [date,setDate] = useState("");
const [startTime,setStartTime] = useState("");
const [endTime,setEndTime] = useState("");

const [techniciens,setTechniciens] = useState<any[]>([]);
const [technicienId,setTechnicienId] = useState("");

async function load(){

const res = await fetch("/api/jobs/"+id,{
  cache:"no-store"
});

const techRes = await fetch("/api/techniciens");
const techData = await techRes.json();

setTechniciens(techData);

const data = await res.json();

setJob(data);

}

useEffect(()=>{
load();
},[id]);

async function save(){

await fetch("/api/jobs/plan",{

  method:"POST",

  headers:{
    "Content-Type":"application/json"
  },

  body:JSON.stringify({

    jobId:Number(id),
    scheduledDate:date,
    startTime,
    endTime,
    technicienId:technicienId ? Number(technicienId) : null


  })

});

router.push("/admin/jobs");

}

if(!job){
return <div className="p-10">Chargement...</div>;
}

return(

<div className="p-10 space-y-6 max-w-xl">

  <h1 className="text-3xl font-bold">
    Planifier Job
  </h1>

  <div className="space-y-2">

    <div>
      Client : {job.client.name}
    </div>

    <div>
      Estimate : {job.estimate.estimateNumber}
    </div>

  </div>

  <div className="space-y-4">

    <div>

      <label>Date</label>

      <input
        type="date"
        className="border p-2 rounded w-full"
        value={date}
        onChange={(e)=>setDate(e.target.value)}
      />

    </div>

<div>

<label>Technicien</label>

<select
  className="border p-2 rounded w-full"
  value={technicienId}
  onChange={(e)=>setTechnicienId(e.target.value)}
>

<option value="">
Non assigné
</option>

{techniciens.map((t:any)=>(
<option key={t.id} value={t.id}>
{t.name}
</option>
))}

</select>

</div>

    <div>

      <label>Heure début</label>

      <input
        type="time"
        className="border p-2 rounded w-full"
        value={startTime}
        onChange={(e)=>setStartTime(e.target.value)}
      />

    </div>

    <div>

      <label>Heure fin</label>

      <input
        type="time"
        className="border p-2 rounded w-full"
        value={endTime}
        onChange={(e)=>setEndTime(e.target.value)}
      />

    </div>

  </div>

  <button
    onClick={save}
    className="bg-green-600 text-white px-6 py-3 rounded"
  >
    Sauvegarder planning
  </button>

</div>

);

}
