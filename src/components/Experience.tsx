import { useState } from 'react';
import type { Job } from '../data/resume';

const VISIBLE = 2;

function JobEntry({ job, index }: { job: Job; index: number }) {
  const [open, setOpen] = useState(false);
  const extra = job.bullets.length - VISIBLE;
  const listId = `job-${index}-bullets`;
  const label = open ? 'Show less' : `Show ${extra} more`;
  return (
    <article className="job">
      <p className="dates">{job.dates}</p>
      <div className="job-body">
        <h3>{job.role}</h3>
        <p className="org">{job.org}</p>
        <ul id={listId}>
          {(open ? job.bullets : job.bullets.slice(0, VISIBLE)).map((b) => <li key={b}>{b}</li>)}
        </ul>
        {extra > 0 && (
          <button type="button" className="more" aria-expanded={open} aria-controls={listId} aria-label={`${label} at ${job.org.split(' · ')[0]}`} onClick={() => setOpen(!open)}>
            {label}
          </button>
        )}
      </div>
    </article>
  );
}

export function Experience({ jobs }: { jobs: Job[] }) {
  return (
    <section id="experience">
      <h2>Experience</h2>
      <div>{jobs.map((job, i) => <JobEntry key={job.dates} job={job} index={i} />)}</div>
    </section>
  );
}
