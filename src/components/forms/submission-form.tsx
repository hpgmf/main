'use client';

import { useId, useRef, useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';

type Kind = 'enquiry' | 'careers' | 'faculty' | 'nursing';
const inputClass = 'mt-2 h-11 w-full rounded-xl border border-border bg-light-grey/20 px-4 text-sm text-navy outline-none focus:border-navy/40 focus:bg-white';
const labelClass = 'text-[10px] font-semibold uppercase tracking-[0.12em] text-navy/70';
export function SubmissionForm({ kind }: { kind: Kind }) {
  const uid = useId();
  const [pending, setPending] = useState(false);
  const busy = useRef(false);
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);
  const application = kind !== 'enquiry';
  const location = kind === 'faculty' ? 'Ambassa, Tripura' : kind === 'nursing' ? 'Nimta, Kolkata' : '';
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const files = Array.from(data.values()).filter((value): value is File => typeof value !== 'string' && value.size > 0);
    if (files.reduce((sum, file) => sum + file.size, 0) > 2_500_000 || data.getAll('certificates').filter(value => typeof value !== 'string' && value.size > 0).length > 2) {
      setStatus({ success: false, message: 'Keep all attachments within 2.5 MB total and upload at most two certificate PDFs.' }); return;
    }
    busy.current = true; setPending(true); setStatus(null);
    try {
      const response = await fetch('/api/submissions', { method: 'POST', body: data, signal: AbortSignal.timeout(45000) });
      const result = await response.json() as { message?: string };
      setStatus({ success: response.ok, message: result.message ?? 'Unable to submit. Please try again.' });
      if (response.ok) form.reset();
    } catch { setStatus({ success: false, message: 'Unable to complete the submission. Please check your connection and try again.' }); }
    finally { busy.current = false; setPending(false); }
  }
  function field(name: string, label: string, placeholder: string, type = 'text', maxLength = 120, required = true, defaultValue?: string) {
    return <div><label className={labelClass} htmlFor={`${uid}-${name}`}>{label}{required ? ' *' : ''}</label><input className={inputClass} id={`${uid}-${name}`} name={name} type={type} placeholder={placeholder} maxLength={maxLength} required={required} defaultValue={defaultValue} readOnly={name === 'location' && !!location} /></div>;
  }
  function upload(name: string, label: string, accept: string, required = false, multiple = false) {
    return <div><label className={labelClass} htmlFor={`${uid}-${name}`}>{label}{required ? ' *' : ''}</label><input className='mt-2 block w-full rounded-xl border border-border bg-white p-3 text-xs text-navy file:mr-3 file:rounded-lg file:border-0 file:bg-light-blue file:px-3 file:py-2 file:font-medium file:text-navy' id={`${uid}-${name}`} name={name} type='file' accept={accept} required={required} multiple={multiple} /></div>;
  }
  return <form method='post' action='/api/submissions' onSubmit={submit} className='mt-6' encType='multipart/form-data'>
    <input type='hidden' name='kind' value={kind} />
    <div aria-hidden='true' className='absolute -left-[10000px] top-auto h-px w-px overflow-hidden'><label htmlFor={`${uid}-website`}>Leave blank</label><input id={`${uid}-website`} name='website' tabIndex={-1} autoComplete='off' /></div>
    <fieldset disabled={pending} className='min-w-0 space-y-5 disabled:opacity-70'>
      <div className='grid gap-5 sm:grid-cols-2'>
        {field('name','Full Name','Enter your name')}
        {field('email','Email Address','Enter your email','email',254)}
        {field('phone','Phone Number','Enter phone number','tel',40)}
        {application ? field('position','Position Applied For','Enter the position') : field('subject','Subject','What is this regarding?','text',180)}
        {application && <>{field('specialty','Specialty / Department','Enter your specialty','text',120,false)}{field('location','Preferred Location','Enter preferred location','text',120,true,location)}</>}
      </div>
      <div><label className={labelClass} htmlFor={`${uid}-message`}>{application ? 'Additional Message (optional)' : 'Message *'}</label><textarea className='mt-2 w-full resize-y rounded-xl border border-border bg-light-grey/20 px-4 py-3 text-sm text-navy outline-none focus:border-navy/40 focus:bg-white' id={`${uid}-message`} name='message' rows={application ? 3 : 5} maxLength={4000} required={!application} placeholder='Write your message...' /></div>
      {application && <div className='space-y-4 rounded-xl border border-border bg-light-grey/40 p-4'>
        {upload('cv','Upload CV (PDF or DOCX)','.pdf,.docx',true)}
        {upload('photo','Passport-size Photograph (optional)','.jpg,.jpeg,.png')}
        {upload('certificates','Educational / Experience Certificates (optional, up to 2 PDFs)','.pdf',false,true)}
        <p className='text-xs leading-5 text-muted-foreground'>Maximum combined attachment size: 2.5 MB. Please combine or compress documents before uploading.</p>
      </div>}
      <p className='text-xs leading-5 text-muted-foreground'>{application ? 'By submitting, you agree to share your application and documents with the institution for recruitment purposes.' : 'Your contact details will be used to respond to your enquiry.'}</p>
      <button type='submit' className='group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-red px-5 py-3 text-xs font-semibold text-white hover:opacity-90 disabled:cursor-wait'>{pending ? 'Submitting…' : application ? 'Submit Application' : 'Send Message'}<ArrowRight className='size-4' aria-hidden='true' /></button>
    </fieldset>
    <div aria-live='polite' aria-atomic='true'>{status && <p role={status.success ? 'status' : 'alert'} className={`mt-4 rounded-xl border p-3 text-sm ${status.success ? 'border-green-200 bg-green-50 text-green-800' : 'border-red/30 bg-red/5 text-red'}`}>{status.message}</p>}</div>
  </form>;
}
