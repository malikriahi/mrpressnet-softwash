"use client";

import { useEffect, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

export default function JobsCalendar(){

const [events,setEvents] = useState<any[]>([]);

async function load(){

const res = await fetch("/api/jobs",{
  cache:"no-store"
});

const jobs = await res.json();

const calendarEvents = jobs
  .filter((j:any)=>j.scheduledDate)
  .map((j:any)=>({

    id: j.id, // IMPORTANT

    title: j.client.name + " - " + j.estimate.estimateNumber,

    start: j.scheduledDate.split("T")[0] + "T" + j.startTime,

    end: j.scheduledDate.split("T")[0] + "T" + j.endTime

  }));

setEvents(calendarEvents);

}

useEffect(()=>{
load();
},[]);

async function moveJob(info:any){

const jobId = info.event.id;
const newDate = info.event.start;

await fetch("/api/jobs/move",{

  method:"POST",

  headers:{
    "Content-Type":"application/json"
  },

  body:JSON.stringify({

    jobId,
    scheduledDate:newDate

  })

});

}

return(

<div className="p-10">

  <h1 className="text-3xl font-bold mb-6">
    Planning
  </h1>

  <FullCalendar

    plugins={[
      timeGridPlugin,
      interactionPlugin
    ]}

    initialView="timeGridWeek"

    editable={true}

    eventDrop={moveJob}

    events={events}

    height="auto"

  />

</div>

);

}
